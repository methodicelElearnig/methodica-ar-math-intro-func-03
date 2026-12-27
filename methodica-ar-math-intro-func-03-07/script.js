'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-07 - רכיב 7 מתוך 7 · הערכה ב (שאלת שיא) · שקופיות 83-90

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* the last component of the unit - nothing after it */
window.PART_CONFIG = { start: 63, end: 70, next: null, prev: "../methodica-ar-math-intro-func-03-06/" };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-07';
var COMPONENT_ID = 7;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-07';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-07.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-07.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  63: ['001', 1],         // peak question B opens
  64: ['001', 2],         // the sport day
  65: ['001', 3],         // c(x) = 25x + 60: the point
  66: ['001', 4],         // 30 shirts, 900 shekels
  67: ['001', 5],         // the flag
  68: ['001', 6],         // p(x) = 10x²: the point
  69: ['001', 7],         // side 3
  70: ['001', 8]          // the ending - סיימתי
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {
  65: ['001', 'q1'],      // performance - 2 boxes
  66: ['001', 'q2'],      // choice
  68: ['001', 'q3'],      // performance - 2 boxes
  69: ['001', 'q4']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {'001': 1};

/* No bar on screen: the ministry's 08.10.26 rule - success = right / 4 >= 60 %, scaled = right / 4. */
var PART_PASS = { ratio: 0.6 };
