'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-01 - רכיב 1 מתוך 7 · הוק והקניה · שקופיות 3-38

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 39, 50, 62, 65, 73, 82),
   which name both the component and its folder.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html. start/end = KICKOFF.md screen map. */
window.PART_CONFIG = { start: 0, end: 25, next: "../methodica-ar-math-intro-func-03-02/", prev: null };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-01';
var COMPONENT_ID = 1;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-01';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-01.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-01.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  0: ['001', 1],          // choose the companion
  1: ['002', 1],          // scooter test ride (applet)
  2: ['003', 1],          // invitation
  3: ['003', 2],          // lobby
  4: ['003', 3],          // data room (applet)
  5: ['003', 4],          // lobby
  6: ['004', 1],          // system room
  7: ['004', 2],          // graph plot (applet)
  8: ['004', 3],          // f(2.4) value box
  9: ['005', 1],          // lobby
  10: ['005', 2],         // control room (applet)
  11: ['005', 3],         // how a graph is made (YouTube)
  12: ['005', 4],         // tour ends
  13: ['006', 1],         // what we learned (accordion)
  14: ['007', 1],         // guided practice opens
  15: ['007', 2],         // guided a, 1
  16: ['007', 3],         // guided a, 2
  17: ['007', 4],         // guided a, 3
  18: ['007', 5],         // guided a, 4
  19: ['008', 1],         // guided b, 1
  20: ['008', 2],         // guided b, 2
  21: ['008', 3],         // guided b, 3
  22: ['008', 4],         // guided b, 4
  23: ['009', 1],         // warm-up opening
  24: ['009', 2],         // warm-up 1
  25: ['010', 1]          // warm-up 2
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {
  8: ['004', 'q1'],       // numeric - unit.js S8 box (onViAnswered), not an engine question
  24: ['009', 'q1'],      // choice
  25: ['010', 'q1']       // choice, several correct
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {'004': 1, '009': 1, '010': 1};

/* No promise on s23 ("שתי שאלות קלילות לחימום"), so the no-bar rule of 05-07 applies (MOE 08.10.26):
   success = right / 3 >= 60 %, i.e. 2 of 3; scaled = right / 3. Until 21.12.2026 01 sent success:true
   with any score, score 0 included (MOE Monday 13739222037). The guided items
   007 / 008 (solved-exercise) have no Kata question: their picks are saved, never reported. */
var PART_PASS = { ratio: 0.6 };
