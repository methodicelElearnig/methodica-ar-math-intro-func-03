'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-03 - רכיב 3 מתוך 7 · בסיסי וסטנדרטי ב · שקופיות 51-61

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
window.PART_CONFIG = { start: 36, end: 45, next: "../methodica-ar-math-intro-func-03-04/", prev: "../methodica-ar-math-intro-func-03-02/" };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-03';
var COMPONENT_ID = 3;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-03';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-03.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-03.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  36: ['001', 1],         // opening: 3 questions, 2 right
  37: ['001', 2],         // f(x) = 2x: the points
  38: ['002', 1],         // f(x) = x³: the pair for x = 2
  39: ['002', 2],         // which point
  40: ['003', 1],         // which graph is f(x) = 3x + 1
  41: ['003', 2],         // which point - explainer popup (YouTube)
  42: ['004', 1],         // two harder questions
  43: ['004', 2],         // Roy's data plan: the point
  44: ['004', 3],         // Roy: x = -2?
  45: ['005', 1]          // k(x) = x² + 3x: same y
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {
  37: ['001', 'q1'],      // performance - 9 boxes
  38: ['002', 'q1'],      // performance - 2 boxes
  39: ['002', 'q2'],      // choice
  40: ['003', 'q1'],      // choice
  41: ['003', 'q2'],      // choice
  43: ['004', 'q1'],      // choice
  44: ['004', 'q2'],      // choice
  45: ['005', 'q1']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {'001': 1, '002': 1, '003': 1, '004': 1, '005': 1};

/* s36: "3 שאלות ... ענו נכון על 2 שאלות ומעלה כדי להתקדם" - items 001-003. s42 then offers 2 harder
   questions (004-005): they report their own answers and never enter the component result. */
var PART_PASS = { need: 2, sets: [['001/q1'], ['002/q1', '002/q2'], ['003/q1', '003/q2']] };

/* Below 2 right, the forward click off the last basic question (41) ends the component there with
   success:false, and the harder pair is not shown (70-platform.js stopBlocks; guide §6.4, rule of
   23.09.26). Kata then recommends 02 (recommendedAfterFail). */
var XAPI_STOP = { at: 41, need: PART_PASS.need, sets: PART_PASS.sets };

/* The explainer popup opened from s41's feedback: YouTube, reported as played / paused on 003. */
var XAPI_POPUP_VIDEO_ITEM = '003';
