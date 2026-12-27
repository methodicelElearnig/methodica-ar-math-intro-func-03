'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-intro-func-03-02 - רכיב 2 מתוך 7 · סטנדרטי · שקופיות 40-49

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html. start/end = KICKOFF.md screen map.
*/
window.PART_CONFIG = { start: 26, end: 35, next: "../methodica-ar-math-intro-func-03-03/", prev: "../methodica-ar-math-intro-func-03-01/" };

var COMPONENT_SLUG = 'methodica-ar-math-intro-func-03-02';
var COMPONENT_ID = 2;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-intro-func-03-02';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-intro-func-03-02.json?v=2026122701ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-intro-func-03-02.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/REPORTING-RESUME.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering). A component's opening belongs to its first item. */
var SCREEN_TO_SUBCONTENT = {
  26: ['001', 1],         // opening: 4 questions, 3 right
  27: ['001', 2],         // g(x) = x² + 1: the points
  28: ['001', 3],         // (2, 4) substituted
  29: ['002', 1],         // f(x) = 10 - x: drag the points
  30: ['002', 2],         // Yair's claim
  31: ['003', 1],         // the school garden: dropdown
  32: ['003', 2],         // the point for side 10
  33: ['003', 3],         // which graph
  34: ['003', 4],         // side 40?
  35: ['004', 1]          // (-1, -1) on f(x) = 3x + 2: dropdown
};

/* question screen -> [item, question key]. */
var XAPI_QMAP = {
  27: ['001', 'q1'],      // performance - 9 boxes, step order
  28: ['001', 'q2'],      // choice
  29: ['002', 'q1'],      // matching - XAPI_DND
  30: ['002', 'q2'],      // choice
  31: ['003', 'q1'],      // choice - one-blank dropdown
  32: ['003', 'q2'],      // performance - 2 boxes
  33: ['003', 'q3'],      // choice
  34: ['003', 'q4'],      // choice
  35: ['004', 'q1']       // choice - one-blank dropdown
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = {'001': 1, '002': 1, '003': 1, '004': 1};

/* XAPI_DND: a drag question as the catalogue reads it. Token i is index i of the catalogue pool
   named by `tokens` (the bank order is the catalogue's, asserted by verify-metadata); zone z is
   index zones[z] of the other pool. */
var XAPI_DND = {
  29: { tokens: 'source', zones: [0, 1, 2] }
};

/* s26: "נענה על 4 שאלות - צריך לענות נכון על 3 שאלות לפחות". A set is one promised question (a
   station of the stepper) and passes when every catalogue question in it is right. Below 3 the
   component ends with success:false (unit owner, 01.12.2026); s35 is its last screen, so no stop. */
var PART_PASS = { need: 3, sets: [['001/q1', '001/q2'], ['002/q1', '002/q2'], ['003/q1', '003/q2', '003/q3', '003/q4'], ['004/q1']] };
