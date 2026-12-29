// Tells the site's owner when a page breaks on someone's phone.
// It sends the error, the page, and the browser and screen size. No names, game codes or answers.
// Written in very old JavaScript, with no other files needed, so it works even when the page itself doesn't.
(function () {
  var sent = 0, local = /^(localhost|127\.|\[::1\])/.test(location.hostname) || !location.hostname;
  function text(v, n) { return { stringValue: String(v == null ? '' : v).slice(0, n) } }
  window.reportProblem = function (error, where) {
    try {
      var cfg = window.FIREBASE_CONFIG, msg = String(error && (error.message || error.code) || error || 'Unknown error');
      if (error && error.code && msg.indexOf(error.code) < 0) msg = error.code + ': ' + msg;
      // "Script error." comes from other sites' code and says nothing useful. Being offline isn't a fault in the page.
      if (!cfg || !cfg.projectId || /^Script error\.?$/.test(msg) || navigator.onLine === false || sent >= 3) return;
      if (local && !window.REPORT_TO) return;
      var page = location.pathname, key = 'reported ' + page + msg.slice(0, 120), today = new Date().toDateString();
      try { if (localStorage.getItem(key) === today) return; localStorage.setItem(key, today) } catch (e) {}
      sent++;
      var x = new XMLHttpRequest();
      x.open('POST', (window.REPORT_TO || 'https://firestore.googleapis.com') + '/v1/projects/' + cfg.projectId + '/databases/(default)/documents/problems?key=' + cfg.apiKey);
      x.setRequestHeader('Content-Type', 'application/json');
      x.send(JSON.stringify({ fields: { page: text(page, 100), error: text(msg, 500), where: text(where, 200), browser: text(navigator.userAgent, 400), screen: text(window.innerWidth + 'x' + window.innerHeight, 20) } }));
    } catch (e) {}
  };
  function place(file, line, col) { return String(file || '').replace(/^.*\//, '').replace(/[?#].*$/, '') + (line ? ' line ' + line + (col ? ':' + col : '') : '') }
  window.addEventListener('error', function (e) { if (e.message) window.reportProblem(e.message, place(e.filename, e.lineno, e.colno)) });
  window.addEventListener('unhandledrejection', function (e) { window.reportProblem(e.reason, 'background task') });
})();
