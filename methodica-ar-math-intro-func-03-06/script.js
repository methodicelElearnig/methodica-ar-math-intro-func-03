'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-06 - רכיב 6 מתוך 7 · הערכה א (שאלת שיא) · שקופיות 74-81

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
window.PART_CONFIG = { start: 55, end: 62, next: "../methodica-ar-math-intro-func-03-07/", prev: "../methodica-ar-math-intro-func-03-05/" };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-06';
var COMPONENT_ID = 6;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-06';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-06.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-06.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  55: ['001', 1],         // peak question A opens
  56: ['001', 2],         // the drone competition
  57: ['001', 3],         // h(x) = 4x + 2: the point
  58: ['001', 4],         // 50 metres
  59: ['001', 5],         // competition day
  60: ['001', 6],         // d(x) = 5x²: Nir
  61: ['001', 7],         // the ground robot
  62: ['001', 8]          // the ending - סיימתי
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {
  57: ['001', 'q1'],      // performance - 3 boxes
  58: ['001', 'q2'],      // choice
  60: ['001', 'q3'],      // choice
  61: ['001', 'q4']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {'001': 1};

/* success = right / 4 >= 60 % (the ministry's 08.10.26 rule), scaled = right / 4: 3 of 4 passes, 2 of 4 fails.
   The opening (s55) promises 3 of 4, the same line as 07 and what this ratio enforces. */
var PART_PASS = { ratio: 0.6 };
