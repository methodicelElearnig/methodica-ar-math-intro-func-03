'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03 - question configs (יעד 21.3)
   ONE array for the whole unit; each component builds only its own range (window.PART_CONFIG).
   Copy, keys and feedback come from docs/forensics/slides-*.md (read from the deck XML + render,
   never inferred). Popup line breaks = docs/forensics/popup-lines-all.md (PowerPoint render).
   Deck contradictions are built to the agreed reading and listed in docs/OPEN-QUESTIONS-comp0N.md.
   ═══════════════════════════════════════════════════════════════════ */

/* the house final title on every non-choice question (producer 04.11, גורף) */
const FB_FINAL_NONCHOICE = 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.';
const FB_RETRY = 'هذا خطأ، حاولوا مرة أخرى!';

/* an equation / ordered pair is always its own LTR run inside the Hebrew line */
const eq = (s) => `<span class="eq-ltr">${s}</span>`;

/* ═══ component 01 · guided practice, deck 28-35 (screens 15-22) ═══════════════ */
const G_TITLE = 'لنحلّ تمرينًا واحدًا معًا';
const G_INTRO = 'تأمّلوا التمرين التالي.<br>لا تحلّوه، فقط انظروا إلى المعطيات وفكّروا.';

/* exercise א: the frame of deck 28-31. From 29 on the deck highlights the x of f(x) and "x = 3" in
   pink (FF47BD); on 30 alone the x of "4 · x" is bold RED (the one being replaced) - built as drawn. */
const ifPink = (s) => `<span class="if3-pink">${s}</span>`;
const GA_FRAME = (st, left, right) => `
  <p class="if3-g-line">الدالة المعطاة هي ${eq(`f(${st > 1 ? ifPink('x') : 'x'}) = 4 · ${st === 3 ? '<strong>x</strong>' : 'x'}`)}.</p>
  <p class="if3-g-line"><strong>أ. ما الزوج المرتب الناتج عن التعويض بالقيمة ${st > 1 ? ifPink(eq('x = 3')) : eq('x = 3')}?</strong></p>
  <div class="if3-pair" dir="ltr" aria-label="الزوج المرتب">
    <span class="if3-paren">(</span><span class="if3-pbox">${left || ''}</span><span class="if3-comma">,</span><span class="if3-pbox">${right || ''}</span><span class="if3-paren">)</span>
  </div>`;
/* exercise ב: deck 32-35, the כן / לא pills on the question line and the graph picture
   (guided.jpg, swapped in place for guided-1-4.jpg - the point (1, 4) - on 35) */
const GB_FRAME = (answered) => `
  <p class="if3-g-line">الدالة المعطاة هي ${eq('f(x) = 4 · x')}.</p>
  <div class="if3-g-qrow">
    <p class="if3-g-line"><strong>ب. هل النقطة ${eq('(1,4)')} تقع على الرسم البياني للدالة؟</strong></p>
    <div class="if3-yn" aria-hidden="${answered ? 'false' : 'true'}">
      <span class="if3-yn-pill${answered ? ' is-correct' : ''}">نعم</span><span class="if3-yn-pill">لا</span>
    </div>
  </div>
  <div class="if3-g-graph" data-persist>${gGraph(answered)}</div>`;
/* Elad 17.11 (dslide 19, the whole section): the guided.jpg axes printed their numbers at ~11px on screen - a
   picture that big does not fit the frame. Drawn live instead, same look (navy axes, blue line, orange points):
   every number is real text at 18px+, the answered state adds the point (1, 4). */
function gGraph(answered) {
  const W = 600, H = 300, L = 46, R = 560, T = 26, B = 270;
  const x0 = -1.3, x1 = 5.3, y0 = -2.6, y1 = 17.2;
  const mx = (x) => L + (x - x0) / (x1 - x0) * (R - L), my = (y) => B - (y - y0) / (y1 - y0) * (B - T);
  const f = (n) => n.toFixed(1);
  let grid = '';
  for (let x = -1; x <= 5; x += 0.5) grid += `<line x1="${f(mx(x))}" y1="${f(my(-2.4))}" x2="${f(mx(x))}" y2="${f(my(17))}"/>`;
  for (let y = -2; y <= 16; y += 1) grid += `<line x1="${f(mx(-1.2))}" y1="${f(my(y))}" x2="${f(mx(5.2))}" y2="${f(my(y))}"/>`;
  let ax = `<line x1="${f(mx(-1.25))}" y1="${f(my(0))}" x2="${f(mx(5.15))}" y2="${f(my(0))}"/><line x1="${f(mx(0))}" y1="${f(my(-2.5))}" x2="${f(mx(0))}" y2="${f(my(16.9))}"/>`;
  ax += `<path d="M${f(mx(5.15) + 12)},${f(my(0))} l-12,-5.5 v11 z"/><path d="M${f(mx(0))},${f(my(16.9) - 12)} l-5.5,12 h11 z"/>`;
  let num = '';
  [-1, 1, 2, 3, 4, 5].forEach(x => { num += `<line x1="${f(mx(x))}" y1="${f(my(0) - 4)}" x2="${f(mx(x))}" y2="${f(my(0) + 4)}"/><text x="${f(mx(x))}" y="${f(my(0) + 22)}" text-anchor="middle">${x < 0 ? '\u2212' + (-x) : x}</text>`; });
  [-2, 2, 4, 6, 8, 10, 12, 14, 16].forEach(y => { num += `<line x1="${f(mx(0) - 4)}" y1="${f(my(y))}" x2="${f(mx(0) + 4)}" y2="${f(my(y))}"/><text x="${f(mx(0) - 9)}" y="${f(my(y) + 6)}" text-anchor="end">${y < 0 ? '\u2212' + (-y) : y}</text>`; });
  const pt = (x, y, lbl, dx, dy, anchor) => `<circle class="if3-gg-pt" cx="${f(mx(x))}" cy="${f(my(y))}" r="7"/>` +
    `<text class="if3-gg-lbl" x="${f(mx(x) + dx)}" y="${f(my(y) + dy)}" text-anchor="${anchor}" direction="ltr">${lbl}</text>`;
  return `<svg class="if3-gg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${answered
    ? 'الرسم البياني للدالة f(x) = 4x: مستقيم يمر بالنقطتين (0, 0) و(3, 12)، ومعلَّمة عليه أيضًا النقطة (1, 4).'
    : 'الرسم البياني للدالة f(x) = 4x: مستقيم يمر بالنقطتين (0, 0) و(3, 12).'}">
    <g class="if3-gg-grid">${grid}</g><g class="if3-gg-axis">${ax}</g>
    <line class="if3-gg-line" x1="${f(mx(-0.3))}" y1="${f(my(-1.2))}" x2="${f(mx(4.25))}" y2="${f(my(17))}"/>
    <g class="if3-gg-num">${num}</g>
    <text class="if3-gg-axt" x="${f(mx(5.15) + 16)}" y="${f(my(0) + 7)}">x</text><text class="if3-gg-axt" x="${f(mx(0) + 12)}" y="${f(my(16.9) - 2)}">y</text>
    <text class="if3-gg-fn" x="${f(mx(3.2))}" y="${f(my(7.6))}" direction="ltr">f(x) = 4x</text>
    ${pt(0, 0, '(0, 0)', 10, 24, 'start')}${pt(3, 12, '(3, 12)', 14, 6, 'start')}${answered ? pt(1, 4, '(1, 4)', 14, 6, 'start') : ''}
  </svg>`;
}
const gChip = (s) => `<p class="if3-chip">${eq(s)}</p>`;

const GUIDED = [
  /* deck 28 - the exercise alone, no callout; המשך open */
  { screen: 15, frame: GA_FRAME(1) },
  /* deck 29 - KEY: the deck ticks "גם וגם" (green ellipse + selected fill). Slide 30 then writes 3 in
     the LEFT box only, so the self-consistent key would be שמאל - built to the deck's tick as agreed with
     Elad 12.11 (OPEN-QUESTIONS-comp01 #1). Pills right -> left: ימין, שמאל, גם וגם. */
  { screen: 16, frame: GA_FRAME(2),
    card: `<p><strong>نحن نعرف ما الذي يجب أن نضعه في المكان الأول!</strong></p>
           <p>${eq('x = 3')} هو العنصر في المجال.<br>في أيّ جهة من الصحيح أن نكتبه؟</p>`,
    q: { opts: ['يمين', 'يسار', 'كلاهما'], correct: 1 } },   /* QA 30.11.26 (ds 16): the key is שמאל (was the deck's tick, גם וגם) */
  /* deck 30 */
  { screen: 17, frame: GA_FRAME(3, '3'),
    card: `<p><strong>نُعوّض.</strong></p>
           <p>لحساب ${eq('f(3)')} نعوّض 3 مكان x<br>ونعمل وفق عملية الدالة:</p>
           ${gChip('f(3) = 4 · 3')}` },
  /* deck 31 */
  { screen: 18, frame: GA_FRAME(4, '3', '12'),
    card: `<p><strong>بعد أن حسبنا...</strong></p>
           <p>حسبنا ووجدنا أن:</p>
           ${gChip('f(3) = 12')}
           <p>الآن يمكننا أن نكتب العنصر المقابل له في المدى.</p>` },
  /* deck 32 - exercise ב, no callout */
  { screen: 19, frame: GB_FRAME(false) },
  /* deck 33 - KEY 1 (green ellipse on "1"). Pills right -> left: 1, 4, x, 5. The deck's capital "X"
     in the last line is kept as written (OPEN-QUESTIONS #6). */
  { screen: 20, frame: GB_FRAME(false),
    card: `<p><strong>ما قيمة x؟</strong></p>
           <p>للفحص، نعوّض في الدالة قيمة x الخاصة<br>بالنقطة.<br>ما قيمة x وفق السؤال؟</p>`,
    q: { opts: ['1', '4', 'x', '5'], correct: 0 } },
  /* deck 34 */
  { screen: 21, frame: GB_FRAME(false),
    card: `<p><strong>نُعوّض.</strong></p>
           <p>لحساب ${eq('f(1)')} نعوّض 1 مكان x<br>ونعمل وفق عملية الدالة:</p>
           ${gChip('f(1) = 4 · 1 = 4')}` },
  /* deck 35 - כן marked ✓, the graph gains the point (1, 4) */
  { screen: 22, frame: GB_FRAME(true),
    card: `<p><strong>وجدنا أن النقطة تقع على الرسم البياني!</strong></p>
           <p>حصلنا على ${eq('f(1) = 4')}<br>تمامًا مثل قيمة y في النقطة ${eq('(1, 4)')}.<br>لذلك، النقطة ${eq('(1, 4)')} تقع على الرسم البياني للدالة.</p>` },
];

/* ═══ component 01 · warm-up questions, deck 37-38 ═══════════════ */
const S24_FB = `<p>نعوّض ${eq('x = 3')} فنحصل على:</p>
  <p>${eq('f(3) = 3 + 5 = 8')}</p>
  <p class="fb-gap">نكتب أولًا العنصر في المجال<br>ثم العنصر في المدى.<br>لذلك النقطة هي ${eq('(3, 8)')}.</p>`;
/* deck 38 - every equation and its verdict are one paragraph (XML <a:br>); breaks from the render */
const k3 = (calc, pt, on) => `<p class="fb-gap">${eq(calc)}<br>${eq(pt)} ${on ? 'تقع على الرسم البياني.' : 'لا تقع على الرسم البياني.'}</p>`;
const S25_FB = `<p>نفحص جميع النقاط بواسطة التعويض ونرى أيّها<br>تحقّق الدالة:</p>
  ${k3('k(1) = 1 · 1 · 1 = 1³ = 1', '(1, 1)', true)}
  ${k3('k(-3) = (-3) · (-3) · (-3) = (-3)³ = -27 ≠ 27', '(-3, 27)', false)}
  ${k3('k(-3) = (-3) · (-3) · (-3) = (-3)³ = -27', '(-3, -27)', true)}
  ${k3('k(5) = 5 · 5 · 5 = 125 ≠ 15', '(5, 15)', false)}
  ${k3('k(4) = 4 · 4 · 4 = 64', '(4, 64)', true)}
  ${k3('k(-2) = (-2) · (-2) · (-2) = -8 ≠ 8', '(-2, 8)', false)}`;
const pair = (a, b) => eq(`(${a}, ${b})`);

/* ═══ component 02 · סטנדרטי · deck 41-49 (screens 27-35) ═══════════════════════════
   Four stepper questions over nine slides (notes "שאלה X מתוך 4"): Q1 = 41-42, Q2 = 43-44,
   Q3 = 45-48, Q4 = 49. Keys off the rendered pages (docs/forensics/slides-39-49.md). Non-choice
   finals use the house title (producer 04.11). Hint: the notes give no timing on 41-44 / 46-48, so
   the house default (after the first wrong answer); 45 and 49 say "ללא רמז". Deck typos built to the
   consistent reading ("ששאר" -> "שנשאר", "כשמציביםx" -> "כשמציבים x", "מ 1,000" -> "מ-1,000", the
   phantom point B on 42 -> the point (2, 4)); listed in docs/OPEN-QUESTIONS-comp02.md. */
const C02 = (i) => ({ group: 'c02', index: i, total: 4 });
const gap = (h) => `<p class="fb-gap">${h}</p>`;
const G_STEM = `<p>الدالة المعطاة هي ${eq('g(x) = x·x + 1 = x² + 1')}.</p>
  <p>عملية الدالة: ضرب كل عنصر في المجال في نفسه، ثم إضافة 1.</p>
  <p>الرسم البياني للدالة يظهر أمامكم.</p>`;
const G_GRAPH = `<img loading="lazy" class="if3-q-graph" src="../unit-assets/img/standard-a-q1-trim.png" alt="الرسم البياني للدالة g(x) = x·x + 1: قطع مكافئ مفتوح إلى أعلى، أدنى نقطة فيه هي (0, 1) على محور y.">`;
/* deck 41: each row is  g(1) = □  היא הנקודה  ( □ , □ )  - the equation and the pair are LTR groups */
const viRow = (fx) => [`<div class="if3-vi-line"><span class="if3-vi-eq" dir="ltr">${fx} = `, `</span><span class="if3-vi-word">هي النقطة</span><span class="if3-vi-pair" dir="ltr">( `, ` , `, ` )</span></div>`];
const S27_ROWS = ['g(1)', 'g(3)', 'g(0)'].map(viRow);
const S27_SENTENCE = S27_ROWS.reduce((acc, r, i) => {
  if (i === 0) return r.slice();
  acc[acc.length - 1] += r[0];
  return acc.concat(r.slice(1));
}, []);
const S27_FB = `<p>نفحص القيم بواسطة التعويض ونرى أيّ<br>نقاط نحصل عليها:</p>
  ${gap(`${eq('g(1) = 1 · 1 + 1 = 1² + 1 = 2')}<br>نحصل على النقطة ${eq('(1, 2)')}.`)}
  ${gap(`${eq('g(3) = 3 · 3 + 1 = 3² + 1 = 10')}<br>نحصل على النقطة ${eq('(3, 10)')}.`)}
  ${gap(`${eq('g(0) = 0 · 0 + 1 = 0² + 1 = 1')}<br>نحصل على النقطة ${eq('(0, 1)')}.`)}`;
const S28_FB = `<p>نفحص القيمة بواسطة التعويض ونرى<br>أيّ نقطة نحصل عليها:</p>
  ${gap(`${eq('g(2) = 2 · 2 + 1 = 2² + 1 = 5')}<br>نحصل على:<br>${eq('g(2) = 5')}، وليس 4.`)}
  ${gap(`ولذلك النقطة لا تقع على الرسم البياني.`)}`;   /* QA 30.11.26 (ds 28): producer's wording (was the deck's "לכן B אינה על הגרף.") */
const F_STEM_43 = `<p>الدالة المعطاة هي ${eq('f(x) = 10 - x')}.</p>
  <p>عملية الدالة: الفرق بين 10 وعدد ما في المجال.</p>
  <p>أمامكم ثلاث نقاط على الرسم البياني، كلٌّ منها ممثَّلة بزوج مرتب.</p>
  <p>انتبهوا: لكل عنصر في المجال تظهر نقطتان ممكنتان، واحدة منهما فقط<br>تقع على الرسم البياني.</p>`;
/* deck 43: the empty grid (standard-a-q2, 1295x1214) + the line f(x) = 10 - x and the three point slots,
   drawn in the picture's OWN pixel geometry, calibrated on its axes: x = 175 + 105.6·x, y = 979 - 83.6·y
   (the grid lines confirm it: x=9 at 1126, y=10 at 140). Each slot sits right of its point, as drawn.
   QA 29.11.26 (producer, ds 29): the axis numbers, tick marks and grid are OFF (standard-a-q2-clean.jpg = the picture
   Elad supplied, same axis geometry) so the points are found by substitution, not read off the picture. */
const S29_LAYOUT = `<div class="if3-q29-fig" dir="ltr">
    <img loading="lazy" src="../unit-assets/img/standard-a-q2-clean.jpg" alt="هيئة محاور بدون شبكة مربعات وبدون أعداد على المحورين، وعليها مستقيم الدالة f(x) = 10 - x." data-no-zoom>
    <svg class="if3-q29-svg" viewBox="0 0 1295 1214" preserveAspectRatio="none" aria-hidden="true"><line class="if3-q29-line" x1="69.4" y1="59.4" x2="1294.4" y2="1029.2"/></svg>
    <span class="if3-q29-pt" style="left:21.67%;top:18.67%"><span class="if3-q29-dot"></span>{{0}}</span>
    <span class="if3-q29-pt" style="left:46.13%;top:39.32%"><span class="if3-q29-dot"></span>{{1}}</span>
    <span class="if3-q29-pt" style="left:70.59%;top:59.98%"><span class="if3-q29-dot"></span>{{2}}</span>
  </div>`;
const fChk = (calc, pt, on) => gap(`${eq(calc)}<br>النقطة ${eq(pt)} ${on ? 'تقع على الرسم البياني.' : 'لا تقع على الرسم البياني.'}`);
const S29_FB = `<p>نفحص جميع النقاط بواسطة التعويض ونرى أيّها<br>تحقّق الدالة:</p>
  ${fChk('f(4) = 10 - 4 = 6', '(4, 6)', true)}
  ${fChk('f(4) = 10 - 4 = 6 ≠ 9', '(4, 9)', false)}
  ${fChk('f(1) = 10 - 1 = 9 ≠ 3', '(1, 3)', false)}
  ${fChk('f(1) = 10 - 1 = 9', '(1, 9)', true)}
  ${fChk('f(7) = 10 - 7 = 3', '(7, 3)', true)}
  ${fChk('f(7) = 10 - 7 = 3 ≠ 5', '(7, 5)', false)}`;
const S30_FB = `<p>لإيجاد النقطة الملائمة، نعوّض في الدالة<br>${eq('x = -10')}</p>
  ${gap(`نحسب ونلاحظ أن طرح عدد سالب يُعدّ<br>إضافة لعدد موجب، ولذلك:<br>${eq('f(-10) = 10 - (-10) = 20')}<br>حصلنا على ${eq('f(-10) = 20')}`)}
  ${gap(`لذلك النقطة الملائمة هي ${eq('(-10, 20)')}.`)}`;
/* QA 29.11.26 (producer, ds 31): the garden function is f, not r, in every part of question 3 (31-34). */
const R_EQ = eq('f(x) = 1000 - x²');
const GARDEN = `<img loading="lazy" class="if3-q-photo" src="../unit-assets/img/garden-courtyard.jpg" alt="فناء مدرسة بتربة مكشوفة، وأشجار وأحواض زراعية حوله. تظهر في وسط الفناء مساحة معلَّمة بخط متقطع عليها اللافتة 1,000 م²." data-persist>`;
const R_STEM_B = `<p>طول ضلع القطعة المربعة بالأمتار يُرمز إليه بـx.</p>
  <p>الدالة f تلائم له المساحة المتبقية في الفناء بالأمتار المربعة.</p>
  <p>معطى أن التعبير الجبري للمساحة المتبقية في الفناء هو: ${R_EQ}</p>`;
const S31_FB = `<p>كلما ازداد طول ضلع القطعة المربعة،<br>تزداد مساحة الحديقة.</p>
  <p>بما أن مساحة الفناء الكلية ثابتة (1,000 م²)، فبعد<br>إنشاء الحديقة تقلّ المساحة الفارغة المتبقية في الفناء.</p>`;
const S32_FB = `<p>لإيجاد النقطة الملائمة، نعوّض في الدالة<br>${eq('x = 10')} ونحسب المساحة المتبقية في الفناء:<br>${eq('f(10) = 1000 - 10² = 900')}<br>${eq('f(10) = 900')}</p>
  ${gap(`لذلك النقطة الملائمة على الرسم البياني للدالة هي:<br>${eq('(10, 900)')}.`)}`;
const S33_FB = `<p>فقط في الرسم البياني ب النقطة المشار إليها هي ${eq('(10, 900)')}.</p>`;
const imgOpt = (file, letter, pt) => `<span class="if3-imgopt"><img loading="lazy" src="../unit-assets/img/${file}" alt="الرسم البياني ${letter}: النقطة المشار إليها هي ${pt}" data-no-zoom><span class="if3-imgopt-label">الرسم البياني ${letter}</span></span>`;
const S34_FB = `<p>نفحص بواسطة التعويض في الدالة ما إذا كان يمكن إنشاء<br>قطعة طول ضلعها 40 مترًا:<br>${eq('f(40) = 1000 - 40² = 1000 - 1600 = -600')}</p>
  ${gap(`حصلنا على مساحة سالبة، وهذا غير ممكن في الواقع.<br>مساحة القطعة المخطَّطة هي 1,600 م²، لكن مساحة<br>الفناء كله هي 1,000 م² فقط.`)}
  ${gap('لذلك لا يمكن إنشاء قطعة مربعة طول ضلعها 40 مترًا في الفناء.')}`;
const S35_FB = `<p>نعوّض ${eq('x = -1')} في الدالة:<br>${eq('f(-1) = 3 · (-1) + 2 = -1')}</p>
  ${gap(`النتيجة تساوي قيمة y للنقطة المعطاة.<br>لذلك النقطة ${eq('(-1, -1)')} تقع على الرسم البياني للدالة.`)}`;

/* ═══ component 03 · בסיסי וסטנדרטי ב · deck 52-61 (screens 37-41, 43-45) ═══════════════
   Basic practice = 3 questions (notes "X מתוך 3": Q1 = 52, Q2 = 53 + 54, Q3 = 55 + 56) and standard ב =
   2 questions ("X מתוך 2": Q1 = 59 + 60, Q2 = 61). Keys off the rendered pages (slides-50-64.md). Hint from
   the start where the notes say so; 53 promises a hint but the deck carries no hint text and no button, so
   it has none; 56 "ללא רמז". Deck slips built to the consistent reading (OPEN-QUESTIONS-comp03.md). */
const C03B = (i) => ({ group: 'c03b', index: i, total: 3 });
const C03S = (i) => ({ group: 'c03s', index: i, total: 2 });
const vRow = (fx) => [`<div class="if3-vi-line"><span class="if3-vi-eq" dir="ltr">${fx} = `, `</span><span class="if3-vi-word">هي النقطة</span><span class="if3-vi-pair" dir="ltr">( `, ` , `, ` )</span></div>`];
const joinRows = (rows) => rows.reduce((acc, r, i) => { if (i === 0) return r.slice(); acc[acc.length - 1] += r[0]; return acc.concat(r.slice(1)); }, []);
const S37_FB = `<p>نفحص القيم بواسطة التعويض ونرى أيّ<br>نقاط نحصل عليها:</p>
  ${gap(`${eq('f(1) = 2 · 1 = 2')}<br>نحصل على النقطة ${eq('(1, 2)')}.`)}
  ${gap(`${eq('f(2) = 2 · 2 = 4')}<br>نحصل على النقطة ${eq('(2, 4)')}.`)}
  ${gap(`${eq('f(3) = 2 · 3 = 6')}<br>نحصل على النقطة ${eq('(3, 6)')}.`)}`;
/* QA 29.11.26 (producer, ds 38): the function stays f, not k, in question 2 (38 + 39) */
const K_STEM = `<p>الدالة المعطاة هي ${eq('f(x) = x³')}</p>
  <p>عملية الدالة: تضرب كل عدد في المجال في نفسه، ثم تضرب الناتج مرة أخرى في العدد نفسه.</p>`;
const S38_FB = `<p>لإيجاد الزوج المرتب الملائم، نعوّض في الدالة f<br>القيمة ${eq('x = 2')} ونحسب ${eq('f(2)')}.</p>
  ${gap(`الدالة هي ${eq('f(x) = x³')}<br>بعد التعويض:<br>${eq('f(2) = 2 · 2 · 2 = 8')}<br>حصلنا على ${eq('f(2) = 8')}.`)}
  ${gap(`لذلك النقطة الملائمة على الرسم البياني للدالة هي ${eq('(2, 8)')}.`)}`;
const S39_FB = `<p>لفحص أيّ نقطة تقع على الرسم البياني للدالة،<br>نعوّض إحداثي x لكل نقطة ونفحص ما إذا كانت النتيجة<br>تلائم إحداثي y لها.</p>
  ${gap(`عند النقطتين الأوليين ${eq('x = 5')}، ولذلك:<br>${eq('f(5) = 5³ = 125')}<br>النقطة ${eq('(5, 125)')} تقع على الرسم البياني،<br>أما النقطة ${eq('(5, 15)')} فلا تقع عليه.`)}
  ${gap(`عند النقطة الثالثة ${eq('x = 125')}، ولذلك:<br>${eq('f(125) = 125 · 125 · 125 = 1,953,125')}<br>النقطة ${eq('(125, 5)')} لا تقع على الرسم البياني.`)}
  ${gap(`أي أن النقطة الوحيدة الواقعة على الرسم البياني للدالة هي ${eq('(5, 125)')}.`)}`;
/* deck 55: the orange dots + labels are deck shapes over the pictures - placed on each picture's own curve
   (the curve's pixel row read in the column of x = 1 and x = 2), positions in % of the picture */
const dotOpt = (file, letter, alt, dots) => `<span class="if3-imgopt"><span class="if3-imgbox"><span class="if3-imgfig"><img loading="lazy" src="../unit-assets/img/${file}" alt="${alt}" data-no-zoom>${dots.map(d =>
  `<span class="if3-gdot" style="left:${d[0]}%;top:${d[1]}%"><span class="if3-gdot-lbl" dir="ltr">${d[2]}</span></span>`).join('')}</span></span><span class="if3-imgopt-label">الرسم البياني ${letter}</span></span>`;
const S40_FB = `<p>لتحديد الرسم البياني الملائم، نعوّض في الدالة عدة<br>قيم لـx ونفحص في أيّ رسم بياني تقع النقاط التي نحصل عليها.</p>
  ${gap(`نعوّض ${eq('x = 1')}.<br>${eq('f(1) = 3 · 1 + 1 = 4')}<br>لذلك الرسم البياني الملائم يمر بالنقطة ${eq('(1, 4)')}.`)}
  ${gap(`نعوّض ${eq('x = 2')}.<br>${eq('f(2) = 3 · 2 + 1 = 7')}<br>لذلك الرسم البياني الملائم يمر أيضًا بالنقطة ${eq('(2, 7)')}.`)}
  ${gap('الرسم البياني الملائم هو الرسم البياني ب (الأوسط)، الذي يمر بالنقطتين.')}`;
const S41_FB = `<p>هيا نفحص معًا أيّ النقاط تقع على الرسم البياني<br>للدالة وكيف يمكن اكتشاف ذلك بواسطة التعويض.</p>
  ${gap(`<button type="button" class="if3-video-link" onclick="if3VideoOpen()">اضغطوا هنا</button> لمشاهدة فيديو الشرح.`)}`;
const ROY_STEM = `<p>اشترى رامي باقة تصفّح للخارج من 10 جيجا بـ30 شيكلًا.<br> مقابل كل جيجا فوق الباقة يدفع 5 شواكل إضافية.<br> المبلغ الكلي بالشيكل معطى بالتمثيل الجبري ${eq('f(x) = 5x + 30')}،<br> حيث x هو عدد الجيجات التي تصفّحها رامي فوق الباقة.</p>`;
/* Elad 15.11 ("dslide 43-44 also remake"): the payment graph is live SVG - f(x) = 5x + 30 from (0, 30) to
   (14, 100), the same ticks and axis titles as standard-b-q1.png, sharp at any size */
const ROY_FIG = `<div class="if3-roy-fig" data-persist>
  <div class="if3-roy-graph"><button type="button" class="applet-zoom-btn img-zoom-btn if3-graph-zoom" aria-label="تكبير الرسم البياني" onclick="quizNodeZoomOpen(this.parentElement)">${ZOOM_GLYPH}</button><svg class="if3-pay-graph" viewBox="0 0 400 338" role="img" aria-label="الرسم البياني للمبلغ الذي يدفعه رامي: مستقيم صاعد يبدأ من 30 شيكلًا عندما لا يوجد تصفّح فوق الباقة، ويصل إلى 100 شيكل عندما يتصفّح رامي 14 جيجا فوق الباقة."><g class="if3-pay-grid"><line x1="69.8" y1="296.0" x2="69.8" y2="44.1"/><line x1="93.5" y1="296.0" x2="93.5" y2="44.1"/><line x1="117.2" y1="296.0" x2="117.2" y2="44.1"/><line x1="141.0" y1="296.0" x2="141.0" y2="44.1"/><line x1="164.8" y1="296.0" x2="164.8" y2="44.1"/><line x1="188.5" y1="296.0" x2="188.5" y2="44.1"/><line x1="212.2" y1="296.0" x2="212.2" y2="44.1"/><line x1="236.0" y1="296.0" x2="236.0" y2="44.1"/><line x1="259.8" y1="296.0" x2="259.8" y2="44.1"/><line x1="283.5" y1="296.0" x2="283.5" y2="44.1"/><line x1="307.2" y1="296.0" x2="307.2" y2="44.1"/><line x1="331.0" y1="296.0" x2="331.0" y2="44.1"/><line x1="354.8" y1="296.0" x2="354.8" y2="44.1"/><line x1="378.5" y1="296.0" x2="378.5" y2="44.1"/><line x1="46.0" y1="283.4" x2="378.5" y2="283.4"/><line x1="46.0" y1="270.8" x2="378.5" y2="270.8"/><line x1="46.0" y1="258.2" x2="378.5" y2="258.2"/><line x1="46.0" y1="245.6" x2="378.5" y2="245.6"/><line x1="46.0" y1="233.0" x2="378.5" y2="233.0"/><line x1="46.0" y1="220.4" x2="378.5" y2="220.4"/><line x1="46.0" y1="207.8" x2="378.5" y2="207.8"/><line x1="46.0" y1="195.2" x2="378.5" y2="195.2"/><line x1="46.0" y1="182.6" x2="378.5" y2="182.6"/><line x1="46.0" y1="170.0" x2="378.5" y2="170.0"/><line x1="46.0" y1="157.4" x2="378.5" y2="157.4"/><line x1="46.0" y1="144.8" x2="378.5" y2="144.8"/><line x1="46.0" y1="132.2" x2="378.5" y2="132.2"/><line x1="46.0" y1="119.7" x2="378.5" y2="119.7"/><line x1="46.0" y1="107.1" x2="378.5" y2="107.1"/><line x1="46.0" y1="94.5" x2="378.5" y2="94.5"/><line x1="46.0" y1="81.9" x2="378.5" y2="81.9"/><line x1="46.0" y1="69.3" x2="378.5" y2="69.3"/><line x1="46.0" y1="56.7" x2="378.5" y2="56.7"/><line x1="46.0" y1="44.1" x2="378.5" y2="44.1"/></g><g class="if3-pay-axis"><line x1="46.0" y1="296.0" x2="385.6" y2="296.0"/><line x1="46.0" y1="296.0" x2="46.0" y2="36.5"/><line x1="93.5" y1="296.0" x2="93.5" y2="301.0"/><line x1="141.0" y1="296.0" x2="141.0" y2="301.0"/><line x1="188.5" y1="296.0" x2="188.5" y2="301.0"/><line x1="236.0" y1="296.0" x2="236.0" y2="301.0"/><line x1="283.5" y1="296.0" x2="283.5" y2="301.0"/><line x1="331.0" y1="296.0" x2="331.0" y2="301.0"/><line x1="378.5" y1="296.0" x2="378.5" y2="301.0"/><line x1="41.0" y1="270.8" x2="46.0" y2="270.8"/><line x1="41.0" y1="245.6" x2="46.0" y2="245.6"/><line x1="41.0" y1="220.4" x2="46.0" y2="220.4"/><line x1="41.0" y1="195.2" x2="46.0" y2="195.2"/><line x1="41.0" y1="170.0" x2="46.0" y2="170.0"/><line x1="41.0" y1="144.8" x2="46.0" y2="144.8"/><line x1="41.0" y1="119.7" x2="46.0" y2="119.7"/><line x1="41.0" y1="94.5" x2="46.0" y2="94.5"/><line x1="41.0" y1="69.3" x2="46.0" y2="69.3"/><line x1="41.0" y1="44.1" x2="46.0" y2="44.1"/><path d="M389.2,296.0 l-9,-4 v8 z"/><path d="M46.0,32.7 l-4,9 h8 z"/></g><line class="if3-pay-line" x1="46.0" y1="220.4" x2="378.5" y2="44.1"/><g class="if3-pay-num"><text x="93.5" y="316.0" text-anchor="middle">2</text><text x="141.0" y="316.0" text-anchor="middle">4</text><text x="188.5" y="316.0" text-anchor="middle">6</text><text x="236.0" y="316.0" text-anchor="middle">8</text><text x="283.5" y="316.0" text-anchor="middle">10</text><text x="331.0" y="316.0" text-anchor="middle">12</text><text x="378.5" y="316.0" text-anchor="middle">14</text><text x="37.0" y="275.8" text-anchor="end">10</text><text x="37.0" y="250.6" text-anchor="end">20</text><text x="37.0" y="225.4" text-anchor="end">30</text><text x="37.0" y="200.2" text-anchor="end">40</text><text x="37.0" y="175.0" text-anchor="end">50</text><text x="37.0" y="149.8" text-anchor="end">60</text><text x="37.0" y="124.7" text-anchor="end">70</text><text x="37.0" y="99.5" text-anchor="end">80</text><text x="37.0" y="74.3" text-anchor="end">90</text><text x="37.0" y="49.1" text-anchor="end">100</text></g><text class="if3-pay-title" x="32" y="20.0" text-anchor="end">المبلغ (شيكل)</text><text class="if3-pay-title" x="388" y="334.0" text-anchor="start">جيجات فوق الباقة</text></svg></div>
  <img loading="lazy" class="if3-roy" src="../unit-assets/img/roy.png" alt="رامي، فتى يرتدي قبعة ويحمل حقيبة ظهر، يتحدث في الهاتف." data-no-zoom>
</div>`;
const sol2 = (h) => `<span class="if3-solve" dir="ltr">${h}</span>`;
const S43_FB = `<p>لإيجاد النقطة الملائمة، نفحص ما هو<br>التجاوز في كمية الجيجا لدى رامي الذي يلائم مبلغ<br>65 شيكلًا.</p>
  ${gap(`نعوّض في الصيغة:<br>${eq('f(x) = 5x + 30 = 65')}`)}
  ${gap(`نحل المعادلة ونجد قيمة x:<br>${sol2('5x = 65 - 30<br>5x = 35 &nbsp;/:5<br>x = 7')}`)}
  ${gap(`لذلك النقطة الملائمة على الرسم البياني هي ${eq('(7, 65)')}.`)}`;
const S44_FB = `<p>لا يوجد تصفّح بمقدار ناقص 2 جيجا، ولذلك ليس للنقطة<br>معنى في القصة، حتى لو كانت تحقّق<br>التمثيل الجبري.</p>
  ${gap(`الحد الأدنى الذي سيدفعه رامي هو مبلغ الباقة 30 ₪<br>ولذلك يبدأ الرسم البياني من ${eq('f(x) = 30')}.`)}`;
const kChk = (pt, calc) => gap(`${eq(pt)}:<br>${eq(calc)}`);
const S45_FB = `<p>نفحص بواسطة التعويض أيّ النقاط تقع على<br>الرسم البياني.</p>
  ${kChk('(5, 10)', 'k(5) = 5 · 5 + 3 · 5 = 5² + 3 · 5 = 40 ≠ 10')}
  ${kChk('(-2, 10)', 'k(-2) = (-2) · (-2) + 3 · (-2) = -2 ≠ 10')}
  ${kChk('(-3, 10)', 'k(-3) = (-3) · (-3) + 3 · (-3) = 0 ≠ 10')}
  ${kChk('(-5, 10)', 'k(-5) = (-5) · (-5) + 3 · (-5) = 10')}
  ${gap(`لذلك النقطة ${eq('(-5, 10)')} تقع على الرسم البياني، ولها إحداثي y نفسه<br>كالنقطة ${eq('(2, 10)')}.`)}`;

/* ═══ component 05 · מתקדם · deck 67-72 (screens 49-54) ═══════════════════════════════════
   5 questions on 6 screens (notes "X מתוך 5"; 71 + 72 are parts א/ב of Q5). Keys off the rendered pages
   (slides-65-81.md). 67 promises a hint but the deck has none - built without; 69, 71, 72 "אין רמז".
   Deck slips built to the consistent reading (OPEN-QUESTIONS-comp05.md); 70's check of g(1) is g(-1). */
const C05 = (i) => ({ group: 'c05', index: i, total: 5 });
const frx = (t, b) => `<span class="fraction fr-inline"><span class="frac-top">${t}</span><span class="frac-bottom">${b}</span></span>`;
const S49_FB = `<p>لحساب كمية الماء في الخزان بعد 15 دقيقة،<br>نعوّض ${eq('x = 15')} في الدالة:</p>
  ${gap(`${eq('f(15) = 3 · 15 + 20')}<br>${eq('f(15) = 45 + 20 = 65')}`)}
  ${gap('أي أنه خلال 15 دقيقة دخل إلى الخزان 45 لترًا من<br>الماء. مع الـ20 لترًا التي كانت فيه، سيكون في الخزان<br>65 لترًا من الماء.')}`;
const S50_FB = `<p>كي يمرّ الرسم البياني بالنقطة ${eq('(6, 8)')}، نعوّض ${eq('x = 6')}،<br>ونشترط أن تكون النتيجة 8.</p>
  ${gap(`يمكننا أن نرمز إلى العدد الناقص بـa:<br>${sol2('8 = -2 · 6 + a<br>8 = -12 + a<br>a = 20')}`)}
  ${gap('لذلك فالعدد الناقص هو 20.')}`;
const S51_FB = `<p>أولًا، يمكن أن نرى أنه لا توجد في الرسم البياني نقطة إحداثي x<br>فيها يساوي 0.</p>
  ${gap(`بالإضافة إلى ذلك، إذا حاولنا تعويض ${eq('x = 0')} في التمثيل الجبري، نحصل على<br>قسمة على 0، وهذا غير ممكن.`)}
  ${gap('لذلك لا ينتمي العدد 0 إلى مجال تعريف الدالة.')}`;
const S52_FB = `<p>لإيجاد نقاط إحداثياها كلاهما سالب، نختار<br>قيمًا سالبة لـx ونفحص أن ناتج<br>الدالة سالب أيضًا.</p>
  ${gap(`نعوّض القيم الممكنة في الدالة:<br>${eq('g(-5) = (-5)³ + 8 = -125 + 8 = -117')}<br>${eq('g(-3) = (-3)³ + 8 = -27 + 8 = -19')}<br>الإحداثيان x وy سالبان في الحالتين.`)}
  ${gap(`نفحص أيضًا الإمكانيات الأخرى:<br>${eq('g(-2) = (-2)³ + 8 = -8 + 8 = 0')}<br>${eq('g(-1) = (-1)³ + 8 = -1 + 8 = 7')}<br>وجدنا أن كليهما غير سالب.`)}
  ${gap(`لذلك فإن الإجابات الصحيحة هي ${eq('-5')} و${eq('-3')}.`)}`;
const BUS_STEM = `<p>تعرض شركتا نقل عرضين للأسعار موصوفين بالدالتين التاليتين،<br>حيث يمثّل x عدد الطلاب الذين يجب نقلهم:</p>
  <p>شركة «المسافرون»: ${eq('a(x) = 12x + 700')}<br>شركة «الطرق»: ${eq('b(x) = 22x + 250')}</p>`;
const S53_FB = `<p>كي نوصي أعضاء لجنة الرحلات بالشركة الأوفر،<br>نحسب سعر النقل في كل شركة لـ30 طالبًا.</p>
  ${gap(`نعوّض ${eq('x = 30')} في الدالتين:<br>شركة «المسافرون»:<br>${eq('a(30) = 12 · 30 + 700 = 1,060')}<br>شركة «الطرق»:<br>${eq('b(30) = 22 · 30 + 250 = 910')}`)}
  ${gap('من الأفضل لأعضاء اللجنة اختيار شركة «الطرق»، التي تعرض سعرًا<br>أقل من سعر شركة «المسافرون».')}`;
const S54_FB = `<p>لفحص أيّ شركة أوفر، يجب مقارنة<br>الأسعار لأعداد مختلفة من الطلاب.</p>
  ${gap('بالنسبة إلى 30 طالبًا وجدنا أن شركة «الطرق» أرخص،<br>لكن ماذا يحدث عندما يزداد عدد الطلاب؟')}
  ${gap(`نفحص ما هو السعر لـ50 طالبًا.<br>شركة «المسافرون»:<br>${eq('a(50) = 12 · 50 + 700 = 1,300')}<br>شركة «الطرق»:<br>${eq('b(50) = 22 · 50 + 250 = 1,350')}`)}
  ${gap('بالنسبة إلى 50 طالبًا، شركة «المسافرون» هي الأرخص بالذات!<br>لذلك لا توجد شركة أرخص دائمًا. الاختيار الأوفر<br>يعتمد على عدد الطلاب المشاركين في الرحلة.')}`;

/* ═══ component 06 · הערכה א (שאלת שיא) · deck 76-80 (screens 57-58, 60-61) ═══════════════════
   A peak question: NO stepper (notes + 720 rule), hint after the first mistake on every section. Graphs are drawn
   as live SVG (sharp; 77 needs the h graph WITHOUT the red dot and 79's d graph was never supplied). */
const zoomBtn = `<button type="button" class="applet-zoom-btn img-zoom-btn if3-graph-zoom" aria-label="تكبير الرسم البياني" onclick="quizNodeZoomOpen(this.parentElement)">${ZOOM_GLYPH}</button>`;
/* one small builder for every drawn graph: axes with ticks, a grid, the function, optional dot + label, Hebrew titles */
function svgGraph(o) {
  const { W, H, L, R, T, B } = o;
  const mx = (x) => L + (x - o.x0) / (o.x1 - o.x0) * (R - L);
  const my = (y) => B - (y - o.y0) / (o.y1 - o.y0) * (B - T);
  const f = (n) => n.toFixed(1);
  let g = '';
  o.gx.forEach(x => { g += `<line x1="${f(mx(x))}" y1="${f(my(o.y0))}" x2="${f(mx(x))}" y2="${f(my(o.ymax))}"/>`; });
  o.gy.forEach(y => { g += `<line x1="${f(mx(o.x0))}" y1="${f(my(y))}" x2="${f(mx(o.xmax))}" y2="${f(my(y))}"/>`; });
  let ax = `<line x1="${f(mx(o.x0))}" y1="${f(my(o.y0))}" x2="${f(mx(o.xmax) + 14)}" y2="${f(my(o.y0))}"/><line x1="${f(mx(o.x0))}" y1="${f(my(o.y0))}" x2="${f(mx(o.x0))}" y2="${f(my(o.ymax) - 14)}"/>`;
  ax += o.xt.map(x => `<line x1="${f(mx(x))}" y1="${f(my(o.y0))}" x2="${f(mx(x))}" y2="${f(my(o.y0) + 5)}"/>`).join('');
  ax += o.yt.map(y => `<line x1="${f(mx(o.x0) - 5)}" y1="${f(my(y))}" x2="${f(mx(o.x0))}" y2="${f(my(y))}"/>`).join('');
  ax += `<path d="M${f(mx(o.xmax) + 22)},${f(my(o.y0))} l-9,-4 v8 z"/><path d="M${f(mx(o.x0))},${f(my(o.ymax) - 22)} l-4,9 h8 z"/>`;
  const num = o.xt.map(x => `<text x="${f(mx(x))}" y="${f(my(o.y0) + 20)}" text-anchor="middle">${x}</text>`).join('') +
              o.yt.map(y => `<text x="${f(mx(o.x0) - 9)}" y="${f(my(y) + 5)}" text-anchor="end">${y}</text>`).join('') +
              `<text x="${f(mx(o.x0) - 9)}" y="${f(my(o.y0) + 20)}" text-anchor="end">0</text>`;
  const pts = []; for (let x = o.d0; x <= o.d1 + 1e-9; x += (o.d1 - o.d0) / 80) pts.push(`${f(mx(x))},${f(my(o.fn(x)))}`);
  /* `discrete`: a dot per whole x (numbers of shirts), no line */
  const dots = o.discrete ? o.discrete.map(x => `<circle class="if3-g-pt" cx="${f(mx(x))}" cy="${f(my(o.fn(x)))}" r="3.6"/>`).join('') : '';
  const dot = o.dot ? `<circle class="if3-g-dot" cx="${f(mx(o.dot[0]))}" cy="${f(my(o.dot[1]))}" r="7"/>` +
    (o.dotLabel ? `<text class="if3-g-dotlbl" x="${f(mx(o.dot[0]) - 12)}" y="${f(my(o.dot[1]) - 14)}" text-anchor="end">${o.dotLabel}</text>` : '') : '';
  return `<svg class="if3-pay-graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria}"><g class="if3-pay-grid">${g}</g><g class="if3-pay-axis">${ax}</g>` +
    (o.discrete ? dots : `<polyline class="if3-pay-line" fill="none" points="${pts.join(' ')}"/>`) + `${dot}<g class="if3-pay-num">${num}</g>` +
    `<text class="if3-pay-title" x="${f(mx(o.x0) - 14)}" y="${f(T - 14)}" text-anchor="end">${o.yTitle}</text>` +
    `<text class="if3-pay-title" x="${f(R + 20)}" y="${f(H - 4)}" text-anchor="start">${o.xTitle}</text></svg>`;
}
/* Elad 23.11 (dslide 51, "remake the image" + green on green is not accessible): advanced-q3.jpg redrawn as live SVG
   in the picture's own frame (1381x1139 viewBox, same origin, scale and look); m(x) = 48 : x plotted exactly from
   y = 52 (x ≈ 0.92) to x = 14; the label text is BLACK on its light green box. Numbers ≥ 18px rendered. */
const M_GRAPH = (() => {
  const X = (x) => 167 + x * 78.93, Y = (y) => 1023 - y * 17.29, f = (n) => n.toFixed(1);
  let grid = '';
  for (let x = 1; x <= 14; x++) grid += `<line x1="${f(X(x))}" y1="${f(Y(0))}" x2="${f(X(x))}" y2="${f(Y(52))}"/>`;
  for (let y = 4; y <= 52; y += 4) grid += `<line x1="${f(X(0))}" y1="${f(Y(y))}" x2="${f(X(14))}" y2="${f(Y(y))}"/>`;
  let ax = `<line x1="86" y1="${f(Y(0))}" x2="1300" y2="${f(Y(0))}"/><line x1="${f(X(0))}" y1="1098" x2="${f(X(0))}" y2="96"/>`;
  [2,4,6,8,10,12,14].forEach(x => { ax += `<line x1="${f(X(x))}" y1="${f(Y(0) - 10)}" x2="${f(X(x))}" y2="${f(Y(0) + 10)}"/>`; });
  [8,16,24,32,40,48].forEach(y => { ax += `<line x1="${f(X(0) - 12)}" y1="${f(Y(y))}" x2="${f(X(0) + 12)}" y2="${f(Y(y))}"/>`; });
  const heads = `<path d="M1334,${f(Y(0))} l-48,-20 v40 z"/><path d="M${f(X(0))},58 l-20,48 h40 z"/>`;
  const pts = []; for (let i = 0; i <= 160; i++) { const x = 48 / 52 + (14 - 48 / 52) * Math.pow(i / 160, 1.6); pts.push(`${f(X(x))},${f(Y(48 / x))}`); }
  const num = [2,4,6,8,10,12,14].map(x => `<text x="${f(X(x))}" y="1098" text-anchor="middle">${x}</text>`).join('') +
              [8,16,24,32,40,48].map(y => `<text x="${f(X(0) - 24)}" y="${f(Y(y) + 18)}" text-anchor="end">${y}</text>`).join('');
  return `<div class="if3-m-fig">${zoomBtn}<svg class="if3-m-graph" viewBox="0 0 1381 1139" role="img" aria-label="الرسم البياني للدالة m(x) = 48 : x لقيم x الموجبة: منحنى هابط يبدأ مرتفعًا قرب محور y ويقترب من محور x كلما زادت قيمة x، دون أن يلمس أيًّا من المحورين."><g class="if3-m-grid">${grid}</g><g class="if3-m-axis">${ax}</g><g class="if3-m-head">${heads}</g><polyline class="if3-m-curve" fill="none" points="${pts.join(' ')}"/><g class="if3-m-num">${num}</g><text class="if3-m-ax" x="206" y="58" text-anchor="middle">y</text><text class="if3-m-ax" x="1338" y="1118" text-anchor="middle">x</text><rect class="if3-m-box" x="693" y="571" width="376" height="91" rx="18"/><text class="if3-m-lbl" x="881" y="637" text-anchor="middle" direction="ltr">m(x) = 48 : x</text></svg></div>`;
})();
const H_GRAPH = (dot) => `<div class="if3-svg-fig">${zoomBtn}${svgGraph({ W: 453, H: 363, L: 52, R: 420, T: 40, B: 316,
  x0: 0, x1: 14.6, y0: 0, y1: 57, xmax: 14.3, ymax: 56, d0: 0, d1: 13, fn: (x) => 4 * x + 2,
  gx: [1,2,3,4,5,6,7,8,9,10,11,12,13,14], gy: [5,10,15,20,25,30,35,40,45,50,55], xt: [1,2,3,4,5,6,7,8,9,10,11,12,13,14], yt: [10,20,30,40,50],
  dot: dot ? [5, 22] : null, yTitle: 'ارتفاع الطائرة المسيّرة (بالأمتار)', xTitle: 'الزمن (بالثواني)',
  aria: 'الرسم البياني للدالة h: مستقيم صاعد يبدأ من ارتفاع مترين' + (dot ? '، ومعلَّمة عليه نقطة إحداثي x فيها يساوي 5.' : '.') })}</div>`;
const D_GRAPH = `<div class="if3-svg-fig">${zoomBtn}${svgGraph({ W: 453, H: 362, L: 52, R: 420, T: 40, B: 316,
  x0: 0, x1: 3.65, y0: 0, y1: 56, xmax: 3.6, ymax: 55, d0: 0, d1: Math.sqrt(52 / 5), fn: (x) => 5 * x * x,
  gx: [0.5,1,1.5,2,2.5,3,3.5], gy: [5,10,15,20,25,30,35,40,45,50,55], xt: [0.5,1,1.5,2,2.5,3,3.5], yt: [10,20,30,40,50],
  dot: [1, 5], dotLabel: '(1, 5)', yTitle: 'المسافة (بالأمتار)', xTitle: 'الزمن (بالثواني)',
  aria: 'الرسم البياني للدالة d: منحنى صاعد يزداد انحداره، ومعلَّمة عليه النقطة (1, 5).' })}</div>
  <p class="if3-g-note">*حساب تقريبي، دون أخذ مقاومة الهواء في الحسبان</p>`;
const H_STEM = `<p>الطائرة المسيّرة تُقلع من منصة على ارتفاع مترين وتصعد بوتيرة ثابتة.<br>الدالة h تلائم لكل زمن بالثواني منذ لحظة الإقلاع ارتفاع الطائرة المسيّرة بالأمتار:<br>${eq('h(x) = 4x + 2')}</p>
  <p class="if3-gap-before">أمامكم الرسم البياني للدالة h الذي يصف ارتفاع الطائرة المسيّرة مع مرور الزمن.</p>`;
const S57_FB = `<p>لإيجاد إحداثيات النقطة، علينا أن نعوّض إحداثي x<br>في الدالة: ${eq('h(5) = 4 · 5 + 2 = 22')}</p>${gap(`ولذلك فإن النقطة هي ${eq('(5, 22)')}.`)}`;
const S58_FB = `<p>نعوّض ارتفاع الطائرة المسيّرة المطلوب في الدالة:<br>${eq('4x + 2 = 50')}</p>${gap(`ومن هنا: ${eq('4x = 48')} ولذلك ${eq('x = 12')}.<br>تقع النقطة ${eq('(12, 50)')}.`)}`;
const S60_FB = `<p>نعوّض في التمثيل الجبري:<br>${eq('d(2) = 5 · 2² = 5 · 4 = 20')}،<br>ولذلك النقطة هي ${eq('(2, 20)')}.</p>${gap('الرسم البياني ليس مستقيمًا، لذلك لا تقطع الكرة المسافة نفسها في كل ثانية.')}`;
const S61_FB = `<p>نعوّض في الدالة:<br>${eq('d(3) = 5 · 3² = 45')}.</p>${gap('هذا أقل من 50 مترًا، ولذلك بعد 3 ثوانٍ ستبقى الكرة<br>في الهواء، على ارتفاع 5 أمتار فوق الأرض.')}`;

/* ═══ component 07 · הערכה ב (שאלת שיא) · deck 85-89 (screens 65-66, 68-69) ═══════════════════
   Peak question: no stepper, hint after the first mistake. The deck graphs were never supplied - drawn live:
   c = discrete dots (whole shirts) with the marked point (4, 160); p = the curve 10x² with (2, 40). */
const C_GRAPH = `<div class="if3-svg-fig">${zoomBtn}${svgGraph({ W: 527, H: 422, L: 60, R: 488, T: 40, B: 370,
  x0: 0, x1: 31.5, y0: 0, y1: 950, xmax: 31, ymax: 940, d0: 1, d1: 30, fn: (x) => 25 * x + 60,
  discrete: Array.from({ length: 30 }, (_, i) => i + 1),
  gx: [5,10,15,20,25,30], gy: [100,200,300,400,500,600,700,800,900], xt: [5,10,15,20,25,30], yt: [100,200,300,400,500,600,700,800,900],
  dot: [4, 160], yTitle: 'السعر الإجمالي (بالشيكل)', xTitle: 'عدد القمصان',
  aria: 'الرسم البياني للدالة c: نقاط منفصلة تصعد على خط مستقيم، نقطة لكل عدد من القمصان، ومعلَّمة النقطة التي إحداثي x فيها يساوي 4.' })}</div>`;
const P_GRAPH = `<div class="if3-svg-fig">${zoomBtn}${svgGraph({ W: 524, H: 419, L: 60, R: 470, T: 40, B: 370,
  x0: 0, x1: 3.65, y0: 0, y1: 105, xmax: 3.6, ymax: 104, d0: 0, d1: 3, fn: (x) => 10 * x * x,
  gx: [0.5,1,1.5,2,2.5,3,3.5], gy: [25,50,75,100], xt: [0.5,1,1.5,2,2.5,3,3.5], yt: [25,50,75,100],
  dot: [2, 40], yTitle: 'سعر القماش (بالشيكل)', xTitle: 'طول ضلع العلم (بالأمتار)',
  aria: 'الرسم البياني للدالة p: منحنى صاعد يزداد انحداره، ومعلَّمة عليه نقطة إحداثي x فيها يساوي 2.' })}</div>`;
const S65_FB = `<p>${eq('c(4) = 25 · 4 + 60 = 160')}<br>أي أن أربعة قمصان تكلّف 160 شيكلًا،<br>وإحداثيات النقطة هي ${eq('(4, 160)')}.</p>`;
const S66_FB = `<p>نعوّض في التمثيل الجبري:<br>${eq('c(30) = 25 · 30 + 60 = 810')}<br>ولذلك بعد الطلب يبقى في الصندوق 90 شيكلًا.</p>`;
const S68_FB = `<p>${eq('p(2) = 10 · 2² = 10 · 4 = 40')}،<br>ولذلك إحداثيات النقطة هي ${eq('(2, 40)')}.</p>`;
const S69_FB = `<p>نعوّض في التمثيل الجبري:<br>${eq('p(3) = 10 · 3² = 90')}</p>${gap('هذا هو المبلغ الدقيق المتبقي في صندوق المجموعة، لذلك<br>سيكفينا لشراء العلم.')}`;

const QUESTIONS = [
  /* ═══ screen 24 · deck slide 37 · SingleChoiceQuestion (שאלה 1 מתוך 2) ═══
     KEY (3, 8) - the green tick on the second pill. Notes: hint active from the start; attempts not
     stated (house default 2). The graph is the producer's learning-q1 (it adds the "f(x) = x + 5" title
     the deck picture lacks - OPEN-QUESTIONS #9). */
  {
    screen: 24,
    step: { group: 'c01', index: 1, total: 2 },
    type: 'single',
    stem: `<p>الدالة المعطاة هي ${eq('f(x) = x + 5')}.</p>
           <p>عملية الدالة: إضافة 5 إلى كل عنصر في المجال.</p>
           <p class="q-part"><strong>ما هي إحداثيات النقطة عند ${eq('f(3)')}?</strong></p>`,
    content: `<img loading="lazy" class="if3-q-graph" src="../unit-assets/img/learning-q1.png" alt="الرسم البياني للدالة f(x) = x + 5: مستقيم صاعد. من نقطة على محور x قيمتها 3 تقريبًا يصعد خط متقطع برتقالي إلى نقطة على المستقيم معلَّمة بعلامة استفهام.">`,
    options: [
      { id: 'a', html: pair(3, 3) },
      { id: 'b', html: pair(3, 8) },
      { id: 'c', html: pair(8, 3) },
      { id: 'd', html: pair(8, 8) },
    ],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'always',
    hint: { body: `<p>عوّضوا 3 مكان x في الدالة المعطاة.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'صحيح!', body: S24_FB },
      wrong:   { title: 'هذا خطأ. لا بأس، هيا نشرح:', body: S24_FB },
    },
  },
  /* ═══ screen 25 · deck slide 38 · Multiplechoice question (שאלה 2 מתוך 2) ═══
     KEY (1, 1), (-3, -27), (4, 64) - the three green ticks; checked against k(x) = x³. Notes: a point
     appears on the axes only when its option is picked; with the feedback the graph is drawn through
     the right points (unit.js if3Q25*); long feedback scrolls. Hint from the start. */
  {
    screen: 25,
    step: { group: 'c01', index: 2, total: 2 },
    type: 'multi',
    stem: `<p>الدالة المعطاة هي ${eq('k(x) = x · x · x = x³')}.</p>
           <p>عملية الدالة: تضرب كل عدد في المجال في نفسه، ثم تضرب الناتج مرة أخرى في العدد نفسه.</p>
           <p><strong>اختاروا جميع النقاط الواقعة على الرسم البياني للدالة.</strong></p>`,
    content: `<div class="if3-q25-fig"><img loading="lazy" src="../unit-assets/img/learning-q2.jpg" alt="هيئة محاور: محور x من 3- إلى 5، ومحور y من 30- إلى 70 بقفزات من 10. النقطة المختارة تظهر عليه مع إحداثياتها." data-no-zoom></div>
              <button type="button" class="applet-zoom-btn img-zoom-btn if3-q25-zoom" aria-label="تكبير الرسم البياني" onclick="if3Q25Zoom()"><svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6.5" stroke="currentColor" stroke-width="2"/><line x1="13.5" y1="13.5" x2="19" y2="19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>`,
    options: [
      { id: 'a', html: pair(1, 1) },
      { id: 'b', html: pair(-3, 27) },
      { id: 'c', html: pair(-3, -27) },
      { id: 'd', html: pair(5, 15) },
      { id: 'e', html: pair(4, 64) },
      { id: 'f', html: pair(-2, 8) },
    ],
    correctSet: ['a', 'c', 'e'],
    maxAttempts: 2,
    answerToggle: true,   /* Elad 25.11 (ds 25): 'מעבר לתשובה שלי' in the final feedback */
    hintPolicy: 'always',
    hint: { body: `<p>افحصوا بالتعويض كل نقطة على حدة.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'أحسنت!', body: S25_FB },
      wrong:   { title: 'هذا خطأ. لا بأس، هكذا نتعلم!', body: S25_FB },
    },
  },
  /* ═══ screen 27 · deck slide 41 · ValueInputQuestion (שאלה 1 סעיף א) ═══
     KEY g(1) = 2 (1, 2) · g(3) = 10 (3, 10) · g(0) = 1 (0, 1). The deck stores the pairs y-first; built x-first. */
  {
    screen: 27, step: C02(1), type: 'value-input', secClass: 'if3-q27',
    stem: G_STEM + `<p class="q-part"><strong>أ. أكملوا الحسابات والأزواج المرتبة للنقاط الواقعة على الرسم البياني للدالة:</strong></p>`,
    content: G_GRAPH,
    sentence: S27_SENTENCE,
    inputLabels: ['g(1)', 'إحداثي x للنقطة الأولى', 'إحداثي y للنقطة الأولى', 'g(3)', 'إحداثي x للنقطة الثانية', 'إحداثي y للنقطة الثانية', 'g(0)', 'إحداثي x للنقطة الثالثة', 'إحداثي y للنقطة الثالثة'],
    correctInputs: ['2', '1', '2', '10', '3', '10', '1', '0', '1'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>عوّضوا كل عدد في التمثيل الجبري.<br>تذكّروا: الضرب أولًا، ثم الجمع.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'ممتاز!', body: S27_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S27_FB },
    },
  },
  /* ═══ screen 28 · deck slide 42 · SingleChoiceQuestion (שאלה 1 סעיף ב) · KEY the first option ═══ */
  {
    screen: 28, step: C02(1), type: 'single', secClass: 'if3-q28',
    stem: G_STEM + `<p class="q-part"><strong>ب. ماذا يحدث إذا عوّضنا إحداثيات النقطة ${eq('(2, 4)')} في التمثيل الجبري؟</strong></p>`,
    content: G_GRAPH,
    options: [
      { id: 'a', html: `عندما نعوّض ${eq('x = 2')} في الدالة، لا نحصل على 4. لذلك النقطة لا تقع على الرسم البياني` },
      { id: 'b', html: `عندما نعوّض ${eq('x = 2')} في الدالة، لا نحصل على 4. لذلك النقطة تقع على الرسم البياني` },
      { id: 'c', html: 'لا يمكن تعويض نقطة في تمثيل جبري' },
    ],
    correct: 'a',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>افحصوا ما هي النتيجة عندما نعوّض ${eq('x = 2')} في التمثيل الجبري.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'ممتاز!!', body: S28_FB },
      wrong:   { title: 'هذا خطأ، لا بأس. المهم أن تحاولوا ولا<br>تستسلموا.', body: S28_FB },
    },
  },
  /* ═══ screen 29 · deck slide 43 · DragAndDropMatchingQuestion (שאלה 2 סעיף א) ═══
     KEY x=1 <- (1, 9) · x=4 <- (4, 6) · x=7 <- (7, 3); (4, 9), (1, 3), (7, 5) stay in the bank.
     The bank reads as the deck draws it: rows pair the same x, (4, 9) | (4, 6) first. */
  {
    screen: 29, step: C02(2), type: 'dnd', secClass: 'if3-q29',
    reusable: false, bankFirst: false,
    stem: F_STEM_43 + `<p class="q-part"><strong>أ. اختاروا من بين النقاط في الأسفل النقاط الواقعة على الرسم البياني للدالة،<br>وجرّوا كل واحدة منها إلى موقعها الدقيق على الرسم البياني.</strong></p>`,
    layout: S29_LAYOUT,
    tokens: [eq('(4, 9)'), eq('(4, 6)'), eq('(1, 9)'), eq('(1, 3)'), eq('(7, 5)'), eq('(7, 3)')],
    zones: [{ correct: 2 }, { correct: 1 }, { correct: 5 }],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>عوّضوا إحداثي x في كل زوج وافحصوا أيّ نقطة نحصل عليها.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'صحيح!', body: S29_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S29_FB },
    },
  },
  /* ═══ screen 30 · deck slide 44 · SingleChoiceQuestion (שאלה 2 סעיף ב) · KEY the third option. Text only. ═══ */
  {
    screen: 30, step: C02(2), type: 'single', secClass: 'if3-q30',
    stem: `<p>الدالة المعطاة هي ${eq('f(x) = 10 - x')}.</p>
      <p>عملية الدالة: طرح كل عنصر في المجال من 10.</p>
      <p class="q-part"><strong>ب. ادّعى فادي أن النقطة ${eq('(-10, 0)')} تقع على الرسم البياني للدالة، لأن ${eq('f(10) = 10 - 10 = 0')}.<br>هل فادي محقّ؟</strong></p>`,
    options: [
      { id: 'a', html: `نعم، التعويض ${eq('10 - 10 = 0')} صحيح، ولذلك النقطة تقع على الرسم البياني` },
      { id: 'b', html: 'نعم، كل نقطة يظهر فيها عدد من التمثيل الجبري تقع على الرسم البياني' },
      { id: 'c', html: `لا، يجب تعويض القيمة ${eq('-10')} في الدالة ${eq('f(-10) = 10 - (-10) = 20')}<br>ولذلك النقطة الملائمة هي ${eq('(-10, 20)')}` },
      { id: 'd', html: `لا، النقطة الموجودة على الرسم البياني هي ${eq('(0, -10)')}` },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>ماذا يحدث عندما نطرح عددًا سالبًا؟</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'صحيح جدًا!', body: S30_FB },
      wrong:   { title: 'هذا خطأ. هيا نفهم المبدأ معًا:', body: S30_FB },
    },
  },
  /* ═══ screen 31 · deck slide 45 · DropdownQuestion (שאלה 3 סעיף א) · KEY קטן · ללא רמז ═══ */
  {
    screen: 31, step: C02(3), type: 'dropdown', secClass: 'if3-q31',
    stem: `<p>يخطط أعضاء اللجنة الخضراء لقطعة مربعة لزراعة الخضروات في فناء المدرسة الذي مساحته 1,000 م².<br> يريد الطلاب أن يفحصوا كم من المساحة سيبقى في فناء المدرسة بعد إنشاء الحديقة.</p>
      <p>طول ضلع القطعة المربعة بالأمتار يُرمز إليه بـx.<br> الدالة f تلائم طول ضلع القطعة المربعة مع المساحة الفارغة المتبقية في الفناء (بالمتر المربع).<br> معطى أن التعبير الجبري للمساحة المتبقية في الفناء هو: ${R_EQ}</p>
      <p class="q-part"><strong>أ. أكملوا الجملة:</strong></p>`,
    content: GARDEN,
    sentence: ['عندما يزداد طول ضلع القطعة، المساحة المتبقية في الفناء ', '.'],   /* QA 30.11.26 (ds 31): producer's wording */
    blanks: [{ pool: ['تزداد', 'تصغر', 'تبقى كما هي'], correct: 'تصغر', placeholder: 'اختاروا إجابة' }],
    maxAttempts: 2,
    hintPolicy: 'none',
    fb: {
      retry: FB_RETRY,
      correct: { title: 'صحيح!', body: S31_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S31_FB },
    },
  },
  /* ═══ screen 32 · deck slide 46 · ValueInputQuestion (שאלה 3 סעיף ב) · KEY (10, 900) ═══ */
  {
    screen: 32, step: C02(3), type: 'value-input', secClass: 'if3-q32',
    stem: R_STEM_B + `<p class="q-part"><strong>ب. ما هو الزوج المرتب للنقطة الواقعة على الرسم البياني للدالة،<br>عندما يكون طول ضلع القطعة 10 أمتار؟</strong></p>`,
    content: GARDEN,
    sentence: [`<span class="if3-vi-pair" dir="ltr">( `, ` , `, ` )</span>`],
    inputLabels: ['إحداثي x للنقطة', 'إحداثي y للنقطة'],
    correctInputs: ['10', '900'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>عوّضوا في التعبير الجبري ${eq('x = 10')} واحسبوا النتيجة.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'صحيح جدًا!', body: S32_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S32_FB },
    },
  },
  /* ═══ screen 33 · deck slide 47 · SingleChoiceQuestion - ImageOptions (שאלה 3 סעיף ג) ═══
     KEY the middle graph (10, 900). The feedback names "גרף ב׳" while the deck's graphs are unlettered, so
     they carry א׳ / ב׳ / ג׳ from the right (OPEN-QUESTIONS-comp02 #6). */
  {
    screen: 33, step: C02(3), type: 'single', secClass: 'if3-q33',
    stem: `<p class="q-part"><strong>ج. أيّ رسم بياني يمكن أن يلائم الدالة ${R_EQ}?</strong></p>`,
    options: [
      { id: 'a', html: imgOpt('standard-a-q3-g1.png', 'أ', '(10, 100)') },
      { id: 'b', html: imgOpt('standard-a-q3-g2.png', 'ب', '(10, 900)') },
      { id: 'c', html: imgOpt('standard-a-q3-g3.png', 'ج', '(10, 670)') },
    ],
    correct: 'b',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>قارنوا النقطة التي وجدتموها في الفقرة السابقة<br>${eq('(10, 900)')} بالنقطة المشار إليها في كل رسم بياني.</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'صحيح!', body: S33_FB },
      wrong:   { title: 'هذا خطأ. نتعلّم ونتحسّن ونمضي قدمًا.', body: S33_FB },
    },
  },
  /* ═══ screen 34 · deck slide 48 · SingleChoiceQuestion (שאלה 3 סעיף ד) · KEY the fourth option ═══ */
  {
    screen: 34, step: C02(3), type: 'single', secClass: 'if3-q34',
    stem: `<p>تبلغ مساحة فناء المدرسة 1,000 م². يُرمز إلى طول ضلع القطعة المربعة بالأمتار بـx.<br> الدالة f تلائم له المساحة المتبقية في الفناء بالأمتار المربعة.<br> معطى أن التعبير الجبري للمساحة المتبقية في الفناء هو: ${R_EQ}</p>
      <p class="q-part"><strong>د. اقترحت هالة قطعة طول ضلعها 40 مترًا.<br>هل يمكن إنشاء قطعة كهذه في الفناء؟</strong></p>`,
    content: GARDEN,
    options: [
      { id: 'a', html: 'نعم، سيبقى في الفناء 600 م²' },
      { id: 'b', html: 'نعم، الفناء كبير بما يكفي لأي حجم من القطع' },
      { id: 'c', html: 'لا، ستكون مساحة القطعة 1,000 م² بالضبط، ولن يبقى مكان في الفناء' },
      { id: 'd', html: 'لا، في الحساب نحصل على مساحة سالبة، أي أن مساحة الحديقة أكبر من 1,000 م²' },
    ],
    correct: 'd',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>احسبوا مساحة الحديقة عندما يكون طول ضلعها 40 مترًا، وقارنوها بالمساحة الكلية لفناء المدرسة.<br>ماذا يمكنكم أن تستنتجوا من ذلك؟</p>` },
    fb: {
      retry: FB_RETRY,
      correct: { title: 'ممتاز!!', body: S34_FB },
      wrong:   { title: 'هذا خطأ. لا بأس. المهم أن تحاولوا ولا<br>تستسلموا.', body: S34_FB },
    },
  },
  /* ═══ screen 35 · deck slide 49 · DropdownQuestion (שאלה 4) · KEY נמצאת · ללא רמז · last screen of comp 02 ═══ */
  {
    screen: 35, step: C02(4), type: 'dropdown', secClass: 'if3-q35',
    stem: `<p>أمامكم الرسم البياني للدالة ${eq('f(x) = 3x + 2')}.</p>
      <p class="q-part"><strong>عوّضوا في الدالة إحداثيات النقطة ${eq('(-1, -1)')} وأكملوا الجملة:</strong></p>`,
    content: `<img loading="lazy" class="if3-q-graph if3-q35-graph" src="../unit-assets/img/standard-a-q4.jpg" alt="الرسم البياني للدالة f(x) = 3x + 2: مستقيم صاعد يقطع محور y في النقطة 2.">`,
    sentence: [`النقطة ${eq('(-1, -1)')} `, ' على الرسم البياني للدالة.'],
    blanks: [{ pool: ['تقع', 'لا تقع', 'تقع على محور x'], correct: 'تقع', placeholder: 'اختاروا إجابة' }],
    maxAttempts: 2,
    hintPolicy: 'none',
    fb: {
      retry: FB_RETRY,
      correct: { title: 'إجابة صحيحة!', body: S35_FB },
      wrong:   { title: FB_FINAL_NONCHOICE, body: S35_FB },
    },
  },
  /* ═══ screen 37 · deck slide 52 · ValueInputQuestion (שאלה 1 מתוך 3) · hint from the start ═══
     KEY f(1) = 2 (1, 2) · f(2) = 4 (2, 4) · f(3) = 6 (3, 6). Row 3's doubled "הנקודה הנקודה" fixed. */
  {
    screen: 37, step: C03B(1), type: 'value-input', secClass: 'if3-q37',
    stem: `<p>الدالة المعطاة هي ${eq('f(x) = 2x')}.</p><p>الرسم البياني للدالة يظهر أمامكم.</p><p class="q-part"><strong>أكملوا:</strong></p>`,
    content: `<img loading="lazy" class="if3-q-graph if3-q37-graph" src="../unit-assets/img/basic-q1-clean.jpg" alt="الرسم البياني للدالة f(x) = 2x: مستقيم صاعد يمر بنقطة الأصل، بدون شبكة مربعات وبدون أعداد على المحورين.">`,
    sentence: joinRows(['f(1)', 'f(2)', 'f(3)'].map(vRow)),
    inputLabels: ['f(1)', 'إحداثي x للنقطة الأولى', 'إحداثي y للنقطة الأولى', 'f(2)', 'إحداثي x للنقطة الثانية', 'إحداثي y للنقطة الثانية', 'f(3)', 'إحداثي x للنقطة الثالثة', 'إحداثي y للنقطة الثالثة'],
    correctInputs: ['2', '1', '2', '4', '2', '4', '6', '3', '6'],
    maxAttempts: 2,
    hintPolicy: 'none',   /* QA 29.11.26 (producer, ds 37): numbers, ticks and grid off (basic-q1-clean.jpg, supplied by Elad) and NO hint - it pointed at the graph */
    fb: { retry: FB_RETRY, correct: { title: 'ممتاز!', body: S37_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S37_FB } },
  },
  /* ═══ screen 38 · deck slide 53 · ValueInputQuestion (שאלה 2 סעיף א) · KEY (2, 8) · no hint text in the deck ═══ */
  {
    screen: 38, step: C03B(2), type: 'value-input', secClass: 'if3-q38',
    stem: K_STEM + `<p class="q-part"><strong>أ. ما هو الزوج المرتب للنقطة المقابلة لـ${eq('x = 2')} على الرسم البياني للدالة f؟</strong></p>`,
    sentence: [`<span class="if3-vi-pair" dir="ltr">( `, ` , `, ` )</span>`],
    inputLabels: ['إحداثي x للنقطة', 'إحداثي y للنقطة'],
    correctInputs: ['2', '8'],
    maxAttempts: 2,
    hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S38_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S38_FB } },
  },
  /* ═══ screen 39 · deck slide 54 · SingleChoiceQuestion (שאלה 2 סעיף ב) · KEY (5, 125) · hint from the start ═══
     The deck's third check reads "(5, 125) אינה נמצאת" - the point checked is (125, 5). */
  {
    screen: 39, step: C03B(2), type: 'single', secClass: 'if3-q39',
    stem: K_STEM + `<p class="q-part"><strong>ب. أيّ النقاط التالية تقع على الرسم البياني للدالة؟</strong></p>`,
    options: [{ id: 'a', html: pair(5, 15) }, { id: 'b', html: pair(5, 125) }, { id: 'c', html: pair(125, 5) }],
    correct: 'b',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>اضربوا إحداثي x في نفسه، ثم اضربوا الناتج في العدد نفسه. افحصوا كل نقطة على حدة.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'إجابة صحيحة!', body: S39_FB }, wrong: { title: 'هذا خطأ. لا بأس! هذه هي الطريقة لتنمية التفكير الرياضي.', body: S39_FB } },
  },
  /* ═══ screen 40 · deck slide 55 · SingleChoiceQuestion - ImageOptions (שאלה 3 סעיף א) · KEY the middle graph ═══ */
  {
    screen: 40, step: C03B(3), type: 'single', secClass: 'if3-q40 if3-imgq',
    stem: `<p>التمثيل الجبري المعطى هو ${eq('f(x) = 3x + 1')}.</p><p>أمامكم 3 رسوم بيانية، كل واحد في هيئة محاور خاصة به.</p><p class="q-part"><strong>أ. أيّ رسم بياني يلائم التمثيل الجبري؟</strong></p>`,
    options: [
      { id: 'a', html: dotOpt('basic-q3-g1.jpg', 'أ', 'الرسم البياني للمستقيم أ (الأيمن): هيئة محاور فيها خط مستقيم يصعد من اليسار إلى اليمين. يقطع المستقيم محور y عند 1 تقريبًا ويمر بالنقطتين (1, 3) و(2, 4.5).', [[52.24, 57.65, '(1, 3)'], [71.0, 44.76, '(2, 4.5)']]) },
      { id: 'b', html: dotOpt('basic-q3-g2.jpg', 'ب', 'الرسم البياني للمستقيم ب (الأوسط): هيئة محاور فيها خط مستقيم يصعد من اليسار إلى اليمين. يقطع المستقيم محور y عند 1 تقريبًا ويمر بالنقطتين (1, 4) و(2, 7).', [[58.22, 49.17, '(1, 4)'], [89.99, 25.85, '(2, 7)']]) },
      { id: 'c', html: dotOpt('basic-q3-g3.jpg', 'ج', 'الرسم البياني المنحني ج (الأيسر): هيئة محاور فيها رسم بياني على شكل قطع مكافئ مفتوح إلى أعلى، يمر بالنقطتين (1, 0.5) و(2, 4.5).', [[54.16, 72.54, '(1, 0.5)'], [76.39, 43.25, '(2, 4.5)']]) },
    ],
    correct: 'b',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>لا يكفي فحص نقطة مشتركة واحدة.<br>افحصوا نقطة أخرى.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح!', body: S40_FB }, wrong: { title: 'هذا خطأ. نتعلّم ونتحسّن ونمضي قدمًا.', body: S40_FB } },
  },
  /* ═══ screen 41 · deck slide 56 · SingleChoiceQuestion (שאלה 3 סעיף ב) · KEY (30, 91) · ללא רמז ═══
     The feedback's "לחצו כאן" opens the explainer-video popup (deck 57). */
  {
    screen: 41, step: C03B(3), type: 'single', secClass: 'if3-q41',
    stem: `<p>التمثيل الجبري المعطى هو ${eq('f(x) = 3x + 1')}.</p><p class="q-part"><strong>ب. أيّ النقاط التالية تقع على الرسم البياني للدالة؟</strong></p>`,
    options: [{ id: 'a', html: pair(30, 91) }, { id: 'b', html: pair(30, 90) }, { id: 'c', html: pair(91, 30) }],
    correct: 'a',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S41_FB }, wrong: { title: 'هذا خطأ. لا بأس!', body: S41_FB } },
  },
  /* ═══ screen 43 · deck slide 59 · SingleChoiceQuestion (שאלה 1 סעיף א מתוך 2) · KEY (7, 65) · hint from the start ═══ */
  {
    screen: 43, step: C03S(1), type: 'single', secClass: 'if3-q43 if3-roy-q',
    stem: ROY_STEM + `<p class="q-part"><strong>أ. وصلت إلى رامي في نهاية الرحلة فاتورة بقيمة 65 شيكلًا.<br>ساعدوا رامي على إيجاد النقطة التي تلائم الفاتورة التي حصل عليها في نهاية الرحلة:</strong></p>`,
    content: ROY_FIG,
    options: [{ id: 'a', html: pair(7, 65) }, { id: 'b', html: pair(65, 7) }, { id: 'c', html: pair(13, 65) }],
    correct: 'a',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>استعينوا بالتعويض لتكتشفوا كم جيجا تصفّح رامي فوق الباقة.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح!', body: S43_FB }, wrong: { title: 'هذا خطأ. لا بأس، هكذا نتعلّم.', body: S43_FB } },
  },
  /* ═══ screen 44 · deck slide 60 · SingleChoiceQuestion (שאלה 1 סעיף ב) · KEY the third option ═══ */
  {
    screen: 44, step: C03S(1), type: 'single', secClass: 'if3-q44 if3-roy-q',
    stem: ROY_STEM + `<p class="q-part"><strong>ب. يمكن أن نعيّن أيضًا على الرسم البياني النقطة ${eq('(-2, 20)')}، لأن ${eq('f(-2) = 20')}.<br>لكن هل يمكنها أن تصف وضعًا حقيقيًا في باقة التصفّح الخاصة برامي؟</strong></p>`,
    content: ROY_FIG,
    options: [
      { id: 'a', html: 'نعم، هي تعني أن رامي دفع 20 شيكلًا' },
      { id: 'b', html: 'نعم، هي تعني أن رامي وفّر 2 جيجا' },
      { id: 'c', html: 'لا، لا يمكن التصفّح ناقص 2 جيجا فوق الباقة' },
    ],
    correct: 'c',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>فكّروا في باقة التصفّح نفسها، لا في الحساب الرياضي.</p>` },   /* QA 29.11.26 (ds 44): the surfing package, not the trip */
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S44_FB }, wrong: { title: 'هذا خطأ. هيا نفهم المبدأ.', body: S44_FB } },
  },
  /* ═══ screen 45 · deck slide 61 · SingleChoiceQuestion (שאלה 2 מתוך 2) · KEY (-5, 10) · last screen of comp 03 ═══ */
  {
    screen: 45, step: C03S(2), type: 'single', secClass: 'if3-q45',
    fbScroll: false,   /* Elad 15.11: no scroll - the panel shows the whole feedback */
    stem: `<p>الدالة المعطاة هي ${eq('k(x) = x · x + 3x = x² + 3x')}</p><p>أمامكم الرسم البياني للدالة.</p>
      <p class="q-part"><strong>النقطة ${eq('(2, 10)')} تقع على الرسم البياني.<br>أيّ نقطة أخرى تقع على الرسم البياني ولها إحداثي y نفسه؟</strong></p>`,
    /* Elad 15.11 ("recreate the graph, too blurry"): the 453px picture is redrawn as live SVG - k(x) = x² + 3x,
       same ranges, ticks and labels as standard-b-q2 */
    content: `<div class="if3-q45-graph"><button type="button" class="applet-zoom-btn img-zoom-btn if3-graph-zoom" aria-label="تكبير الرسم البياني" onclick="quizNodeZoomOpen(this.parentElement)">${ZOOM_GLYPH}</button><svg class="if3-k-graph" viewBox="0 0 512 407" role="img" aria-label="الرسم البياني للدالة k: قطع مكافئ مفتوح إلى أعلى، يقطع محور x في النقطتين 3- و0، وتقع عليه النقطة (2, 10)."><g class="if3-k-grid"><line x1="53.6" y1="399.6" x2="53.6" y2="7.4"/><line x1="113.1" y1="399.6" x2="113.1" y2="7.4"/><line x1="172.7" y1="399.6" x2="172.7" y2="7.4"/><line x1="232.2" y1="399.6" x2="232.2" y2="7.4"/><line x1="291.7" y1="399.6" x2="291.7" y2="7.4"/><line x1="410.8" y1="399.6" x2="410.8" y2="7.4"/><line x1="470.3" y1="399.6" x2="470.3" y2="7.4"/><line x1="17.9" y1="399.6" x2="494.1" y2="399.6"/><line x1="17.9" y1="375.1" x2="494.1" y2="375.1"/><line x1="17.9" y1="350.6" x2="494.1" y2="350.6"/><line x1="17.9" y1="326.1" x2="494.1" y2="326.1"/><line x1="17.9" y1="277.1" x2="494.1" y2="277.1"/><line x1="17.9" y1="252.5" x2="494.1" y2="252.5"/><line x1="17.9" y1="228.0" x2="494.1" y2="228.0"/><line x1="17.9" y1="203.5" x2="494.1" y2="203.5"/><line x1="17.9" y1="179.0" x2="494.1" y2="179.0"/><line x1="17.9" y1="154.5" x2="494.1" y2="154.5"/><line x1="17.9" y1="129.9" x2="494.1" y2="129.9"/><line x1="17.9" y1="105.4" x2="494.1" y2="105.4"/><line x1="17.9" y1="80.9" x2="494.1" y2="80.9"/><line x1="17.9" y1="56.4" x2="494.1" y2="56.4"/><line x1="17.9" y1="31.9" x2="494.1" y2="31.9"/><line x1="17.9" y1="7.4" x2="494.1" y2="7.4"/></g><g class="if3-k-axis"><line x1="11.9" y1="301.6" x2="503.1" y2="301.6"/><line x1="351.3" y1="404.5" x2="351.3" y2="3.7"/><line x1="53.6" y1="296.6" x2="53.6" y2="306.6"/><line x1="113.1" y1="296.6" x2="113.1" y2="306.6"/><line x1="172.7" y1="296.6" x2="172.7" y2="306.6"/><line x1="232.2" y1="296.6" x2="232.2" y2="306.6"/><line x1="291.7" y1="296.6" x2="291.7" y2="306.6"/><line x1="410.8" y1="296.6" x2="410.8" y2="306.6"/><line x1="470.3" y1="296.6" x2="470.3" y2="306.6"/><line x1="346.3" y1="399.6" x2="356.3" y2="399.6"/><line x1="346.3" y1="375.1" x2="356.3" y2="375.1"/><line x1="346.3" y1="350.6" x2="356.3" y2="350.6"/><line x1="346.3" y1="326.1" x2="356.3" y2="326.1"/><line x1="346.3" y1="277.1" x2="356.3" y2="277.1"/><line x1="346.3" y1="252.5" x2="356.3" y2="252.5"/><line x1="346.3" y1="228.0" x2="356.3" y2="228.0"/><line x1="346.3" y1="203.5" x2="356.3" y2="203.5"/><line x1="346.3" y1="179.0" x2="356.3" y2="179.0"/><line x1="346.3" y1="154.5" x2="356.3" y2="154.5"/><line x1="346.3" y1="129.9" x2="356.3" y2="129.9"/><line x1="346.3" y1="105.4" x2="356.3" y2="105.4"/><line x1="346.3" y1="80.9" x2="356.3" y2="80.9"/><line x1="346.3" y1="56.4" x2="356.3" y2="56.4"/><line x1="346.3" y1="31.9" x2="356.3" y2="31.9"/><line x1="346.3" y1="7.4" x2="356.3" y2="7.4"/><path d="M507.2,301.6 l-11,-5 v10 z"/><path d="M351.3,1.2 l-5,11 h10 z"/></g><path class="if3-k-curve" d="M26.8,-25.8 L29.8,-16.2 L32.7,-6.7 L35.7,2.7 L38.7,12.0 L41.7,21.1 L44.7,30.1 L47.6,39.0 L50.6,47.7 L53.6,56.4 L56.6,64.9 L59.5,73.3 L62.5,81.6 L65.5,89.7 L68.5,97.8 L71.4,105.7 L74.4,113.5 L77.4,121.1 L80.4,128.7 L83.3,136.1 L86.3,143.4 L89.3,150.5 L92.3,157.6 L95.3,164.5 L98.2,171.3 L101.2,178.0 L104.2,184.6 L107.2,191.0 L110.1,197.3 L113.1,203.5 L116.1,209.6 L119.1,215.5 L122.0,221.3 L125.0,227.0 L128.0,232.6 L131.0,238.1 L134.0,243.4 L136.9,248.6 L139.9,253.7 L142.9,258.7 L145.9,263.5 L148.8,268.2 L151.8,272.8 L154.8,277.3 L157.8,281.7 L160.7,285.9 L163.7,290.0 L166.7,294.0 L169.7,297.8 L172.7,301.6 L175.6,305.2 L178.6,308.7 L181.6,312.1 L184.6,315.3 L187.5,318.4 L190.5,321.4 L193.5,324.3 L196.5,327.1 L199.4,329.7 L202.4,332.2 L205.4,334.6 L208.4,336.9 L211.3,339.0 L214.3,341.0 L217.3,342.9 L220.3,344.7 L223.3,346.4 L226.2,347.9 L229.2,349.3 L232.2,350.6 L235.2,351.8 L238.1,352.8 L241.1,353.7 L244.1,354.5 L247.1,355.2 L250.0,355.8 L253.0,356.2 L256.0,356.5 L259.0,356.7 L262.0,356.7 L264.9,356.7 L267.9,356.5 L270.9,356.2 L273.9,355.8 L276.8,355.2 L279.8,354.5 L282.8,353.7 L285.8,352.8 L288.7,351.8 L291.7,350.6 L294.7,349.3 L297.7,347.9 L300.7,346.4 L303.6,344.7 L306.6,342.9 L309.6,341.0 L312.6,339.0 L315.5,336.9 L318.5,334.6 L321.5,332.2 L324.5,329.7 L327.4,327.1 L330.4,324.3 L333.4,321.4 L336.4,318.4 L339.3,315.3 L342.3,312.1 L345.3,308.7 L348.3,305.2 L351.3,301.6 L354.2,297.8 L357.2,294.0 L360.2,290.0 L363.2,285.9 L366.1,281.7 L369.1,277.3 L372.1,272.8 L375.1,268.2 L378.0,263.5 L381.0,258.7 L384.0,253.7 L387.0,248.6 L390.0,243.4 L392.9,238.1 L395.9,232.6 L398.9,227.0 L401.9,221.3 L404.8,215.5 L407.8,209.6 L410.8,203.5 L413.8,197.3 L416.7,191.0 L419.7,184.6 L422.7,178.0 L425.7,171.3 L428.7,164.5 L431.6,157.6 L434.6,150.5 L437.6,143.4 L440.6,136.1 L443.5,128.7 L446.5,121.1 L449.5,113.5 L452.5,105.7 L455.4,97.8 L458.4,89.7 L461.4,81.6 L464.4,73.3 L467.3,64.9 L470.3,56.4 L473.3,47.7 L476.3,39.0 L479.3,30.1 L482.2,21.1"/><g class="if3-k-num"><text x="53.6" y="323.6" text-anchor="middle">-5</text><text x="113.1" y="323.6" text-anchor="middle">-4</text><text x="172.7" y="323.6" text-anchor="middle">-3</text><text x="232.2" y="323.6" text-anchor="middle">-2</text><text x="291.7" y="323.6" text-anchor="middle">-1</text><text x="410.8" y="323.6" text-anchor="middle">1</text><text x="470.3" y="323.6" text-anchor="middle">2</text><text x="342.3" y="381.1" text-anchor="end">-3</text><text x="342.3" y="332.1" text-anchor="end">-1</text><text x="342.3" y="283.1" text-anchor="end">1</text><text x="342.3" y="234.0" text-anchor="end">3</text><text x="342.3" y="185.0" text-anchor="end">5</text><text x="342.3" y="135.9" text-anchor="end">7</text><text x="342.3" y="86.9" text-anchor="end">9</text><text x="342.3" y="37.9" text-anchor="end">11</text></g><text class="if3-k-axlbl" x="503.1" y="327.6">x</text><text class="if3-k-axlbl" x="363.3" y="11.4">y</text><text class="if3-k-name" x="416.7" y="105.4">k</text></svg></div>`,
    options: [{ id: 'a', html: pair(-2, 10) }, { id: 'b', html: pair(-3, 10) }, { id: 'c', html: pair(-5, 10) }, { id: 'd', html: pair(5, 10) }],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'always',
    hint: { body: `<p>عوّضوا قيمة x لكل نقطة من النقاط وافحصوا.</p>` },   /* QA 29.11.26: producer's wording */
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S45_FB }, wrong: { title: 'هذا خطأ. لا بأس، نشرح خطوة بخطوة.', body: S45_FB } },
  },
  /* ═══ screen 49 · deck slide 67 · ValueInputQuestion (שאלה 1 מתוך 5) · KEY 65 · the companion with the hose ═══ */
  {
    screen: 49, step: C05(1), type: 'value-input', secClass: 'if3-q49',
    companion: { pose: 'sprinkler' },
    stem: `<p>أُقيمت حديقة خضار جديدة في المدرسة، ولضمان ريّها رُكّب فيها خزان مياه خاص.</p>
      <p>يحتوي خزان الماء على 20 لترًا من الماء، وعند فتح الحنفية يدخل إلى الخزان 3 لترات من الماء في كل دقيقة.<br> التمثيل الجبري الملائم لكمية الماء في كل دقيقة منذ لحظة فتح الحنفية هو ${eq('f(x) = 3x + 20')}<br> (x يمثّل عدد الدقائق التي تكون فيها الحنفية مفتوحة).<br>يظهر الرسم البياني على لوحة المراقبة.</p>
      <p class="q-part"><strong>أكملوا:</strong></p>`,
    content: `<img loading="lazy" class="if3-q-graph if3-q49-graph" src="../unit-assets/img/advanced-q1.png" alt="رسم بياني لكمية الماء في الخزان: خط مستقيم صاعد يبدأ من 20 لترًا ويرتفع كلما زاد عدد الدقائق.">`,
    sentence: ['بعد 15 دقيقة سيكون في الخزان ', ' لتر.'],
    inputLabels: ['كمية الماء في الخزان بعد 15 دقيقة'],
    correctInputs: ['65'],
    maxAttempts: 2,
    hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'صحيح!', body: S49_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S49_FB } },
  },
  /* ═══ screen 50 · deck slide 68 · ValueInputQuestion (שאלה 2 מתוך 5) · KEY 20 · hint after the first mistake ═══ */
  {
    screen: 50, step: C05(2), type: 'value-input', secClass: 'if3-q50',
    companion: { pose: 'sprinkler', clip: 'sprinkler' },   /* Elad 15.11: the sprinkler clips */
    stem: `<p class="q-part"><strong>أكملوا العدد الناقص بحيث يمر الرسم البياني للدالة p بالنقطة ${eq('(6, 8)')}:</strong></p>`,
    sentence: [`<span class="if3-vi-eq" dir="ltr">p(x) = <span class="if3-negterm"><span class="if3-neg">-</span>2x</span> + `, `</span>`],   /* QA 29.11.26 (producer, ds 50): the minus before the 2 stands out */
    inputLabels: ['العدد الناقص'],
    correctInputs: ['20'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>حاولوا كتابة معادلة ملائمة لإيجاد العدد الناقص.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح!', body: S50_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S50_FB } },
  },
  /* ═══ screen 51 · deck slide 69 · SingleChoiceQuestion (שאלה 3 מתוך 5) · KEY the third option · אין רמז ═══ */
  {
    screen: 51, step: C05(3), type: 'single', secClass: 'if3-q51',
    stem: `<p>الدالة <span class="eq-ltr">m(x) = ${frx('48', 'x')}</span> ليست مستقيمًا.</p><p>أمامكم رسمها البياني.</p>
      <p class="q-part"><strong>ماذا يحدث عند محاولة تعويض ${eq('x = 0')} في m؟</strong></p>`,
    content: M_GRAPH,
    options: [{ id: 'a', html: 'نحصل على 0' }, { id: 'b', html: 'نحصل على 48' }, { id: 'c', html: 'لا توجد نتيجة لعملية كهذه' }],
    correct: 'c',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'إجابة صحيحة!', body: S51_FB }, wrong: { title: 'هذا خطأ، والأخطاء جزء من تطوير التفكير الرياضي.', body: S51_FB } },
  },
  /* ═══ screen 52 · deck slide 70 · MultipleChoiceQuestion (שאלה 4 מתוך 5) · KEY -5 and -3 · hint from the start ═══ */
  {
    screen: 52, step: C05(4), type: 'multi', secClass: 'if3-q52',
    fbScroll: false,   /* Elad 23.11: no scroll - the panel hides nothing the screen needs */
    stem: `<p>الدالة المعطاة هي ${eq('g(x) = x · x · x + 8 = x³ + 8')}.</p>
      <p>رُسم جزء صغير فقط من رسمها البياني في المخطط الذي أمامكم: الجزء الذي بين ${eq('x = 1')} و${eq('x = 3')}.<br>الرسم البياني نفسه يستمر في الاتجاهين، لكنه لم يُرسم.</p>
      <p class="q-part"><strong>حدّدوا جميع العناصر في المجال التي إذا عوّضناها في التمثيل الجبري للدالة،<br>نحصل على نقطة إحداثياها كلاهما سالبان:</strong></p>`,
    content: `<img loading="lazy" class="if3-q-graph if3-q52-graph" src="../unit-assets/img/advanced-q4.jpg" alt="جزء من الرسم البياني للدالة g، بين x = 1 وx = 3 فقط.">`,
    options: [{ id: 'a', html: eq('-5') }, { id: 'b', html: eq('-3') }, { id: 'c', html: eq('-2') }, { id: 'd', html: eq('-1') }],
    correctSet: ['a', 'b'],
    maxAttempts: 2,
    hintPolicy: 'always',
    hint: { body: `<p>افحصوا إحداثيي كل نقطة بالتعويض في الصيغة.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'أحسنت!', body: S52_FB }, wrong: { title: 'ليس تمامًا، هيا نشرح:', body: S52_FB } },
  },
  /* ═══ screen 53 · deck slide 71 · DropdownQuestion - Multiple Blanks (שאלה 5 סעיף א) · KEY דרכים / נמוך יותר ═══
     The companion waves from the bus (notes) with the deck's bubble above it. */
  {
    screen: 53, step: C05(5), type: 'dropdown', secClass: 'if3-q53',
    companion: { pose: 'bus', bubble: 'شقائق النعمان وجدنا،<br>وإلى الدوال تعرّفنا...<br>والآن نحسب ونكتشف أيّ<br>خدمة نقل هي الأوفر!' },
    stem: BUS_STEM + `<p class="q-part"><strong>أ. ساعدوا الطلاب أعضاء لجنة الرحلات على اختيار العرض الأوفر<br>لصف فيه 30 طالبًا!<br>أكملوا توصيتكم:</strong></p>`,
    sentence: ['يُفضَّل اختيار شركة ', '، التي تقدم سعرًا ', '.'],
    blanks: [
      { pool: ['المسافرون', 'الطرق'], correct: 'الطرق', placeholder: 'اختاروا إجابة' },
      { pool: ['أعلى', 'أقل'], correct: 'أقل', placeholder: 'اختاروا إجابة' },
    ],
    maxAttempts: 1,   /* Elad 25.11 (ds 53): ONE attempt (23.11 had asked for two) */
    hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'صحيح!', body: S53_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S53_FB } },
  },
  /* ═══ screen 54 · deck slide 72 · SingleChoiceQuestion (שאלה 5 סעיף ב) · KEY the first option · last screen of comp 05 ═══ */
  {
    screen: 54, step: C05(5), type: 'single', secClass: 'if3-q54',
    fbScroll: false,   /* Elad 15.11: no scroll - the panel shows the whole feedback */
    stem: `<p>عرضا السعر من الشركتين موصوفان بالدالتين التاليتين، حيث يمثّل x عدد الطلاب في الرحلة:</p>
      <p>شركة «المسافرون»: ${eq('a(x) = 12x + 700')}<br>شركة «الطرق»: ${eq('b(x) = 22x + 250')}</p>
      <p class="q-part"><strong>ب. تغيير في التخطيط، تقرّر بدلًا من صف واحد إخراج المستوى الدراسي كله إلى الرحلة، وعدد طلابه 50 طالبًا.<br>يجب أن يفحص أعضاء لجنة الرحلات من جديد أيّ شركة نقل هي الأوفر.<br>ساعدوهم على التوصّل إلى الاستنتاج الصحيح:</strong></p>`,
    options: [
      { id: 'a', html: 'لا توجد شركة رخيصة دائمًا، والقرار يتوقف على عدد الطلاب' },
      { id: 'b', html: 'لا حاجة للحساب، شركة «الطرق» دائمًا أرخص، بغضّ النظر عن عدد الطلاب' },
      { id: 'c', html: 'الشركة التي كانت أرخص بالنسبة إلى 30 طالبًا ستكون بالضرورة أرخص أيضًا بالنسبة للمستوى الدراسي كله' },
    ],
    correct: 'a',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'none',
    fb: { retry: FB_RETRY, correct: { title: 'إجابة صحيحة!', body: S54_FB }, wrong: { title: 'هذا خطأ، والأخطاء جزء من تطوير التفكير الرياضي.', body: S54_FB } },
  },
  /* ═══ screen 57 · deck slide 76 · ValueInputQuestion (שאלת שיא, סעיף א) · KEY (5, 22) · 22 ═══ */
  {
    screen: 57, type: 'value-input', secClass: 'if3-q57 if3-peak',
    stem: H_STEM + `<p class="q-part"><strong>أ. أكملوا الجمل:</strong></p>`,
    content: H_GRAPH(true),
    sentence: ['على الرسم البياني معلَّمة نقطة إحداثي x فيها يساوي 5.<br>إحداثيات النقطة هي <span class="if3-vi-pair" dir="ltr">( ', ' , ', ' )</span>.<span class="if3-vi-gap"></span>معنى النقطة هو أنه بعد 5 ثوانٍ من الإقلاع،<br>تكون الطائرة المسيّرة على ارتفاع ', ' مترًا.'],
    inputLabels: ['إحداثي x للنقطة', 'إحداثي y للنقطة', 'ارتفاع الطائرة المسيّرة بالأمتار'],
    correctInputs: ['5', '22', '22'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>الرسم البياني وحده لا يكفي لمعرفة الارتفاع الدقيق.<br>ما العملية الإضافية التي عليكم تنفيذها؟</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح جدًا!', body: S57_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S57_FB } },
  },
  /* ═══ screen 58 · deck slide 77 · SingleChoiceQuestion (סעיף ב) · KEY 12 · the graph WITHOUT the red dot (notes) ═══ */
  {
    screen: 58, type: 'single', secClass: 'if3-q58 if3-peak',
    stem: `<p>وفقًا لقواعد المسابقة، يجب إسقاط الكرة من ارتفاع 50 مترًا بالضبط.<br>(تذكير: الدالة h تلائم لكل زمن بالثواني منذ لحظة الإقلاع<br>ارتفاع الطائرة المسيّرة بالأمتار: ${eq('h(x) = 4x + 2')})</p>
      <p class="q-part"><strong>ب. بعد كم ثانية من لحظة الإقلاع ستصل الطائرة المسيّرة إلى هذا الارتفاع؟</strong></p>`,
    content: H_GRAPH(false),
    options: [{ id: 'a', html: '12.5 ثانية' }, { id: 'b', html: '12' }, { id: 'c', html: '11.5' }, { id: 'd', html: '14' }],
    correct: 'b',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>هذه المرة معطى لكم الارتفاع، وليس الزمن.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'أجبتم إجابة صحيحة تمامًا!', body: S58_FB }, wrong: { title: 'هذا خطأ. لا بأس، نشرح:', body: S58_FB } },
  },
  /* ═══ screen 60 · deck slide 79 · SingleChoiceQuestion (סעיף ג) · KEY the third option ═══ */
  {
    screen: 60, type: 'single', secClass: 'if3-q60 if3-peak',
    stem: `<p>الطائرة المسيّرة تحلّق على ارتفاع 50 مترًا وتُفلت الكرة.<br>الدالة d تصف المسافة بالأمتار التي قطعتها الكرة في السقوط<br>حسب الزمن الذي مرّ بالثواني:<br>${eq('d(x) = 5 · x · x = 5x²')}</p>
      <p>أمامكم الرسم البياني للدالة d. معلَّمة النقطة ${eq('(1, 5)')}.</p>
      <p>يقول رائد: «في الثانية الأولى سقطت الكرة 5 أمتار،<br>إذن بعد ثانيتين سقطت 10 أمتار».</p>
      <p class="q-part"><strong>ج. هل رائد محقّ؟</strong></p>`,
    content: D_GRAPH,
    options: [
      { id: 'a', html: 'نعم. تسقط الكرة 5 أمتار أخرى في كل ثانية' },
      { id: 'b', html: `نعم. الرسم البياني يمرّ بالنقطة ${eq('(1, 5)')}، ولذلك يمرّ أيضًا بالنقطة ${eq('(2, 10)')}` },
      { id: 'c', html: `لا. ${eq('d(2) = 5 · 2 · 2 = 20')}، ولذلك النقطة هي ${eq('(2, 20)')}` },
      { id: 'd', html: `لا. ${eq('d(2) = (5 · 2) · (5 · 2) = 100')}` },
    ],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>افحصوا في التمثيل الجبري، وليس فقط وفق النقطة المشار إليها.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح.', body: S60_FB }, wrong: { title: 'أخطأتم، من المهم أن تفهموا الشرح:', body: S60_FB } },
  },
  /* ═══ screen 61 · deck slide 80 · SingleChoiceQuestion (סעיף ד) · KEY the first option · text only ═══ */
  {
    screen: 61, type: 'single', secClass: 'if3-q61 if3-peak',
    stem: `<p>الروبوت الأرضي التابع للفريق يقف عند طرف الملعب. ينطلق في اللحظة نفسها التي<br>تُفلَت فيها الكرة، ويستغرق وصوله إلى المكان الذي تحت الطائرة المسيّرة 3 ثوانٍ.</p>
      <p class="if3-gap-before">تذكير: الدالة d هي الدالة التي تصف المسافة بالأمتار التي قطعتها الكرة في السقوط<br>حسب الزمن الذي مرّ بالثواني:<br>${eq('d(x) = 5 · x · x = 5x²')}</p>
      <p class="q-part"><strong>د. هل سيصل إلى هناك قبل أن تصطدم الكرة بالأرض؟</strong></p>`,
    options: [
      { id: 'a', html: 'نعم، بعد 3 ثوانٍ سقطت الكرة 45 مترًا، وبقيت لها 5 أمتار حتى الأرض' },
      { id: 'b', html: 'نعم، بعد 3 ثوانٍ سقطت الكرة 15 مترًا، وبقي لها 35 مترًا حتى الأرض' },
      { id: 'c', html: 'لا، بعد ثانيتين سقطت الكرة 50 مترًا، ولذلك هي على الأرض بالفعل' },
      { id: 'd', html: 'لا، بعد 3 ثوانٍ سقطت الكرة 50 مترًا، ولذلك هي على الأرض بالفعل' },
    ],
    correct: 'a',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>من أيّ ارتفاع أُفلتت الكرة؟</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح.', body: S61_FB }, wrong: { title: 'أخطأتم، من المهم أن تفهموا الشرح:', body: S61_FB } },
  },
  /* ═══ screen 65 · deck slide 85 · ValueInputQuestion (שאלת שיא ב, סעיף א) · KEY 160 / 160 ═══ */
  {
    screen: 65, type: 'value-input', secClass: 'if3-q65 if3-peak',
    stem: `<p>المطبعة التي طلبتم منها عرض سعر للقمصان تتقاضى 60 شيكلًا على تجهيز الطباعة،<br>و25 شيكلًا إضافيًا مقابل كل قميص.<br>الدالة c تلائم لكل عدد من القمصان السعر الكلي بالشيكل:<br>${eq('c(x) = 25x + 60')}</p>
      <p>أمامكم الرسم البياني للدالة c، الذي يصف السعر الكلي حسب عدد القمصان.<br>معلَّمة النقطة التي إحداثي x فيها يساوي 4.</p>
      <p class="q-part"><strong>أ. أكملوا:</strong></p>`,
    content: C_GRAPH,
    sentence: ['إحداثي y في النقطة المشار إليها هو: <span class="if3-vi-pair" dir="ltr">(4, ', ')</span><br>أي: أربعة قمصان تكلّف ', ' شيكل.'],
    inputLabels: ['إحداثي y للنقطة المشار إليها', 'ثمن أربعة قمصان بالشيكل'],
    correctInputs: ['160', '160'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>الرسم البياني وحده لا يكفي لمعرفة السعر الدقيق.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'أحسنتم، الإجابة صحيحة.', body: S65_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S65_FB } },
  },
  /* ═══ screen 66 · deck slide 86 · SingleChoiceQuestion (סעיף ב) · KEY the first option · text only ═══ */
  {
    screen: 66, type: 'single', secClass: 'if3-q66 if3-peak',
    stem: `<p>تضم المجموعة 30 مشاركة ومشاركًا، ويوجد في صندوق المجموعة 900 شيكل.<br>تذكير: ${eq('c(x) = 25x + 60')}</p>
      <p class="q-part"><strong>ب. هل المال كافٍ لقمصان لجميع المشاركات والمشاركين في المجموعة؟</strong></p>`,
    options: [
      { id: 'a', html: 'نعم، 30 قميصًا تكلّف 810 شيكل، ويبقى 90 شيكلًا' },
      { id: 'b', html: 'نعم، 30 قميصًا تكلّف 750 شيكل، ويبقى 150 شيكلًا' },
      { id: 'c', html: 'لا، 30 قميصًا تكلّف 1,250 شيكل، ويجب جمع 350 شيكل إضافية' },
    ],
    correct: 'a',
    maxAttempts: 1,   /* QA 30.11.26 (ds 43, unit-wide): 3 options = ONE attempt, the hint shows with the question */
    hintPolicy: 'always',
    hint: { body: `<p>احسبوا ثمن 30 قميصًا وفق التمثيل الجبري.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح.', body: S66_FB }, wrong: { title: 'الإجابة غير صحيحة. لا بأس.', body: S66_FB } },
  },
  /* ═══ screen 68 · deck slide 88 · ValueInputQuestion (סעיף ג) · KEY 40 / 40 ═══ */
  {
    screen: 68, type: 'value-input', secClass: 'if3-q68 if3-peak',
    stem: `<p>قماش العلم يكلّف 10 شواكل لكل متر مربع.<br>الدالة p تلائم لكل طول ضلع للعلم، بالأمتار، سعر القماش بالشيكل:<br>${eq('p(x) = 10 · x · x = 10x²')}</p>
      <p class="if3-gap-before">أمامكم الرسم البياني للدالة p. الرسم البياني يصف سعر القماش حسب طول الضلع.<br>معلَّمة على الرسم البياني نقطة إحداثي x فيها يساوي 2.</p>
      <p class="q-part"><strong>ج. أكملوا:</strong></p>`,
    content: P_GRAPH,
    sentence: ['إحداثي y في النقطة المشار إليها هو: <span class="if3-vi-pair" dir="ltr">(2, ', ')</span><br>أي: علم طول ضلعه مترين يكلّف ', ' شيكل.'],
    inputLabels: ['إحداثي y للنقطة المشار إليها', 'السعر بالشيكل'],
    correctInputs: ['40', '40'],
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>أي تمثيل للدالة يعطي السعر الدقيق؟</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح.', body: S68_FB }, wrong: { title: FB_FINAL_NONCHOICE, body: S68_FB } },
  },
  /* ═══ screen 69 · deck slide 89 · SingleChoiceQuestion (סעיף ד) · KEY 90 שקלים ═══ */
  {
    screen: 69, type: 'single', secClass: 'if3-q69 if3-peak',
    stem: `<p>تذكير: الدالة p تلائم لكل طول ضلع للعلم، بالأمتار، سعر القماش بالشيكل:<br>${eq('p(x) = 10 · x · x = 10x²')}</p>
      <p class="q-part"><strong>د. كم سيكون سعر علمٍ طول ضلعه 3 أمتار؟</strong></p>`,
    options: [{ id: 'a', html: '30 شيكلًا' }, { id: 'b', html: '60 شيكلًا' }, { id: 'c', html: '90 شيكلًا' }, { id: 'd', html: '100 شيكل' }],
    correct: 'c',
    maxAttempts: 2,
    hintPolicy: 'after-wrong',
    hint: { body: `<p>يظهر طول الضلع مرتين في التمثيل الجبري.</p>` },
    fb: { retry: FB_RETRY, correct: { title: 'صحيح.', body: S69_FB }, wrong: { title: 'هذا خطأ.', body: S69_FB } },
  },
];
