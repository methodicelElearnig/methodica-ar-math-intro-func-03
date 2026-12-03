#!/usr/bin/env python3
"""Re-encode the unit's clips to <= 500 kbps (BOOT-AND-RESUME-HARDENING §2.5), downsized to 2 x the box
each one is drawn in (cover rule, never upscaled, a shrink under 10 % skipped). Silent clips stay silent.

The encoder line is methodica-science-air-uses-01's (OPTIMIZATION-REPORT 2026-11-29):
    libx264 -profile:v high -preset slow -crf 24 -maxrate 440k -bufsize 880k -pix_fmt yuv420p
    -movflags +faststart -an
SSIM is measured against the original scaled to the output frame (ffmpeg ssim filter, "All").
The files keep their NAMES: this unit has never been deployed to the MOE CDN. After the first
deployment a changed clip needs a new name (guide §15.2 rule 6).

Boxes: the largest drawn box per clip, design px, from _test/measure-boxes.js (2026-12-01).
Never shipped (docs-and-tools/ is outside the package allowlist). Run from the unit root:

    python -I docs-and-tools/reencode-clips.py --dry-run [--only NAME ...]
    python -I docs-and-tools/reencode-clips.py --apply   [--only NAME ...]
"""
import json, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEO = ROOT / 'unit-assets' / 'video'
ROWS_OUT = ROOT / 'docs-and-tools' / 'reencode-clip-rows.md'
MIN_SHRINK = 0.90
ENC = ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '24', '-maxrate', '440k',
       '-bufsize', '880k', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an']
"""The two sprinkler clips (water spray, the hardest content in the unit) average 519-537 kbps under the 440k
cap and do not shrink by frame size (640x360 gave the same rate). A 380k cap brings them to 452-463 kbps;
SSIM 0.93 at full frame, 0.950 / 0.960 at the drawn 436x245, checked by eye side by side (2026-12-01)."""
MAXRATE = {'green-sprinkler.mp4': 380, 'yellow-sprinkler.mp4': 380}


def enc_for(name):
    mr = MAXRATE.get(name)
    if not mr:
        return ENC
    e = list(ENC)
    e[e.index('-maxrate') + 1] = f'{mr}k'
    e[e.index('-bufsize') + 1] = f'{2 * mr}k'
    return e


BOXES = {   # name: (w, h) drawn, design px; screens in the comment
    'green-climbing.mp4': (500, 299),          # S55, S63
    'green-lift.mp4': (396, 356),              # S42
    'green-point-on-head.mp4': (291, 372),     # S26
    'green-popcorn.mp4': (249, 344),           # S48
    'green-reading.mp4': (324, 372),           # S36
    'green-scratching.mp4': (242, 418),        # S23
    'green-sprinkler.mp4': (436, 245),         # S50
    'green-sunglasses.mp4': (318, 299),        # S0 card
    'monster-duo-green-yellow.mp4': (368, 428),  # S14
    'yellow-asking.mp4': (257, 372),           # S36
    'yellow-cheese-puff.mp4': (187, 356),      # S42
    'yellow-climbing.mp4': (346, 299),         # S55, S63
    'yellow-palette.mp4': (318, 299),          # S0 card
    'yellow-popcorn.mp4': (162, 344),          # S48
    'yellow-smart.mp4': (188, 372),            # S26
    'yellow-sprinkler.mp4': (436, 245),        # S50
    'yellow-warmup.mp4': (366, 418),           # S23
}


def probe(f):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                          'stream=width,height,bit_rate', '-of', 'json', str(f)], capture_output=True, text=True).stdout
    s = json.loads(out)['streams'][0]
    return s['width'], s['height'], int(s.get('bit_rate') or 0)


def ssim(ref, out, w, h):
    r = subprocess.run(['ffmpeg', '-v', 'info', '-i', str(out), '-i', str(ref), '-lavfi',
                        f'[1:v]scale={w}:{h}:flags=lanczos[r];[0:v][r]ssim', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = re.search(r'All:([0-9.]+)', r.stderr)
    return float(m.group(1)) if m else float('nan')


def main(apply, only):
    rows, total_b, total_a = [], 0, 0
    for name, (bw, bh) in BOXES.items():
        if only and name not in only:
            continue
        f = VIDEO / name
        w, h, kbps = probe(f)
        scale = min(1.0, 2.0 * max(bw / w, bh / h))
        if scale < MIN_SHRINK:
            nw, nh = round(w * scale / 2) * 2, round(h * scale / 2) * 2
        else:
            nw, nh = w - w % 2, h - h % 2
        tmp = Path(tempfile.mkdtemp()) / name
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-vf', f'scale={nw}:{nh}:flags=lanczos', *enc_for(name), str(tmp)], check=True)
        before, after = f.stat().st_size, tmp.stat().st_size
        _, _, kbps_a = probe(tmp)
        q = ssim(f, tmp, nw, nh)
        if after >= before:
            verdict, after = 'kept (no gain)', before
        else:
            verdict = 'written'
            if apply:
                shutil.copyfile(tmp, f)
        shutil.rmtree(tmp.parent, ignore_errors=True)
        total_b += before; total_a += after
        frame = f'{w}x{h} kept' if (nw, nh) == (w - w % 2, h - h % 2) else f'{w}x{h} -> {nw}x{nh}'
        rows.append(f'| `{name}` | {bw}x{bh} | {before:,} | {after:,} | {frame} | {kbps // 1000} -> {kbps_a // 1000} | {q:.3f} | {verdict} |')
        print(f'{name:32} {before:>9,} -> {after:>9,}  {frame:22} {kbps // 1000:>5} -> {kbps_a // 1000:>4} kbps  SSIM {q:.3f}  {verdict}')
    if apply:
        hdr = '| clip | box | bytes before | bytes after | frame | kbps | SSIM | verdict |\n|---|---|---|---|---|---|---|---|\n'
        ROWS_OUT.write_text(hdr + '\n'.join(rows) + '\n', 'utf-8', newline='\n')
    print(f'\n{len(rows)} clips, {total_b:,} -> {total_a:,} bytes'
          f'{" (dry run — nothing written)" if not apply else "; rows -> " + ROWS_OUT.relative_to(ROOT).as_posix()}')


if __name__ == '__main__':
    args = sys.argv[1:]
    if '--apply' not in args and '--dry-run' not in args:
        sys.exit(__doc__)
    only = set(args[args.index('--only') + 1:]) if '--only' in args else set()
    only -= {'--apply', '--dry-run'}
    main('--apply' in args, only)
