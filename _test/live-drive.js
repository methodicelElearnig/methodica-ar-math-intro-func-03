/* NOT DEPLOYED. The live learner of the Kata rounds (kata-rounds/make-rounds.js embeds it after drive.js).
   It answers through drive.js (the page's own handlers) at a human pace, one screen at a time, so the player,
   the reveals and the saves run between the steps. Applet and accordion gates are opened by drive.js, not solved:
   the applets themselves are covered by smoke-run.js.
     await __live.walk(plans, until)   plans[n] = right | retry | wrong (default right); stops ON screen `until`,
                                       before doing it. Returns the screen it ends on.
     __live.arabic(n)                  value boxes typed with Arabic-Indic digits, checked (8 = the S8 box)
     __live.reverse(n)                 a multi-select's right answers clicked in reverse order, checked
     __live.look()                     what the active screen shows (compared across a reload) */
(function () {
  var L = window.__live = {}, D = window.__drive;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var Q = function (n) { return QUESTIONS.find(function (x) { return x.screen === n; }); };
  L.sleep = sleep;
  L.walk = async function (plans, until) {
    plans = plans || {};
    for (var guard = 0; guard < 60; guard++) {
      var n = currentScreen;
      if (n === until) break;
      if (n === 11) await sleep(5000);   /* YouTube's own player throws when it is left while still loading */
      if (Q(n) && document.getElementById('q' + n)) { D.solve(n, plans[n] || 'right'); await sleep(400); }
      if (n === 8) { D.solveVi(plans[8] || 'right'); await sleep(400); }
      if (typeof guidedState !== 'undefined' && guidedState[n] && !guidedState[n].done) { D.guided(n, 0); await sleep(300); }
      D.forward();
      await sleep(500);
      if (currentScreen === n) break;    /* the component's end, or 03's stop */
    }
    return currentScreen;
  };
  var ar = function (s) { return String(s).replace(/[0-9]/g, function (d) { return String.fromCharCode(0x660 + +d); }).replace('.', '\u066b'); };
  L.arabic = function (n) {
    if (n === 8) { D.viAnswer(ar('7.2')); return; }
    document.querySelectorAll('#q' + n + ' .vi-input').forEach(function (i, k) {
      i.value = ar(Q(n).correctInputs[k]); i.dispatchEvent(new Event('input', { bubbles: true }));
    });
    quizInputChange(n); quizCheck(n);
  };
  L.reverse = function (n) {
    Q(n).correctSet.slice().reverse().forEach(function (id) { quizSelect(n, document.querySelector('#q' + n + ' .scq-opt[data-id="' + id + '"]')); });
    quizCheck(n);
  };
  L.look = function () {
    var o = [currentScreen];
    document.querySelectorAll('.screen.active .scq-opt, .screen.active .dd-select, .screen.active .vi-input, .screen.active .quiz-feedbox').forEach(function (e) {
      o.push([e.className.replace(/ ?(anim|enter|reveal|is-in|hint)[\w-]*/g, ''), e.value || '', e.textContent.trim().slice(0, 60), !!e.disabled].join('|'));
    });
    return o.join('\n');
  };
})();
