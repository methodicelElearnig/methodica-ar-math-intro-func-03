'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-05 - רכיב 5 מתוך 7 · מתקדם · שקופיות 66-72

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
window.PART_CONFIG = { start: 48, end: 54, next: "../methodica-ar-math-intro-func-03-06/", prev: "../methodica-ar-math-intro-func-03-04/" };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-05';
var COMPONENT_ID = 5;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-05';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-05.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-05.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  48: ['001', 1],         // opening: 5 advanced questions
  49: ['001', 2],         // the water tank
  50: ['002', 1],         // the missing number in p
  51: ['003', 1],         // m(x) = 48 : x at x = 0
  52: ['004', 1],         // g(x) = x³ + 8: both coordinates negative
  53: ['005', 1],         // the bus companies: dropdowns
  54: ['005', 2]          // the whole grade
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {
  49: ['001', 'q1'],      // numeric
  50: ['002', 'q1'],      // numeric
  51: ['003', 'q1'],      // choice
  52: ['004', 'q1'],      // choice, several correct
  53: ['005', 'q1'],      // performance - 2 dropdowns, step order
  54: ['005', 'q2']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {'001': 1, '002': 1, '003': 1, '004': 1, '005': 1};

/* No bar on s48 ("זמן ל-5 שאלות מתקדמות"): the ministry's rule for a component with no on-screen bar
   (08.10.26, as func-algebric-01-05) - success = right / 6 >= 60 %, scaled = right / 6. */
var PART_PASS = { ratio: 0.6 };
