'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-04 - רכיב 4 מתוך 7 · העשרה (גלילאו) · שקופיות 63-64

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
window.PART_CONFIG = { start: 46, end: 47, next: "../methodica-ar-math-intro-func-03-05/", prev: "../methodica-ar-math-intro-func-03-03/" };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-04';
var COMPONENT_ID = 4;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-04';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-04.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-04.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  46: ['001', 1],         // Galileo
  47: ['001', 2]          // Galileo applet
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {};

/* No question (the applet posts completion only): success true, no score. */
