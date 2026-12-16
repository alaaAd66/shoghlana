/* ============================================================
   شغلانة · تحديث التطبيق
   - بار «فيه تحديث جديد · اضغط للتحديث» أول ما ينزل نشر جديد
     والتطبيق مفتوح. الضغط بيطبّق النسخة الجديدة ويعيد التحميل.
   - سحب لتحت في أي قايمة = بنجيب البيانات الجديدة من السيرفر.
   - كل مرة التطبيق يرجع للمقدمة، وكل دقيقة وهو مفتوح، بنسأل
     السيرفر لو فيه نسخة أحدث. وقفل التطبيق وفتحه تاني بياخد
     آخر نشر لوحده من غير أي مسح كاش.
   ============================================================ */
(function () {
  var bar = null, pullPill = null, waiting = null, applying = false;
  var hadController = false, reloading = false, reg = null;

  /* ---------- 1) النسخة الجديدة ---------- */
  function showBar() {
    if (bar || document.getElementById('updbar')) return;
    bar = document.createElement('button');
    bar.id = 'updbar';
    bar.className = 'updbar';
    bar.type = 'button';
    bar.innerHTML = '<span class="dot"></span><span>فيه تحديث جديد</span><b>اضغط للتحديث</b>';
    bar.addEventListener('click', applyUpdate);
    document.body.appendChild(bar);
  }
  function hideBar() { if (bar) { bar.remove(); bar = null; } }

  function applyUpdate() {
    if (applying) return;
    applying = true;
    if (bar) bar.innerHTML = '<span class="dot"></span><span>بنحدّث…</span>';
    if (waiting && waiting.postMessage) {
      waiting.postMessage('skip-waiting');
      setTimeout(function () { if (applying) location.reload(); }, 2500);
    } else {
      location.reload();
    }
  }

  var openedAt = Date.now();
  var silent = false;

  function markWaiting(sw) {
    if (!sw || !navigator.serviceWorker.controller) return;
    // لو الصفحة لسه فاتحة دلوقتي (أول ثواني)، المحتوى اللي على الشاشة أصلاً جديد،
    // فبناخد النسخة الجديدة في السكات من غير ما نزعج المستخدم ببار
    if (Date.now() - openedAt < 20000) {
      silent = true;
      try { sw.postMessage('skip-waiting'); } catch (e) {}
      return;
    }
    waiting = sw;
    showBar();
  }

  function checkUpdate() { if (reg && reg.update) reg.update().catch(function () {}); }

  if ('serviceWorker' in navigator) {
    hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (silent) { silent = false; return; }
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    });

    navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (r) {
      reg = r;
      markWaiting(r.waiting);
      r.addEventListener('updatefound', function () {
        var nw = r.installing;
        if (!nw) return;
        nw.addEventListener('statechange', function () {
          if (nw.state === 'installed') markWaiting(nw);
        });
      });
      setTimeout(checkUpdate, 1200);
    }).catch(function () {});

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') checkUpdate();
    });
    window.addEventListener('online', checkUpdate);
    setInterval(checkUpdate, 60000);
  }

  /* ---------- 2) سحب لتحت للتحديث ---------- */
  var pull = null;

  function scrollHost(node) {
    var el = node;
    while (el && el !== document.body && el !== document.documentElement) {
      var cs = getComputedStyle(el);
      if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && el.scrollHeight - el.clientHeight > 4) return el;
      el = el.parentElement;
    }
    return null;
  }

  function pill(text, spinning) {
    if (!pullPill) {
      pullPill = document.createElement('div');
      pullPill.className = 'pullpill';
      document.body.appendChild(pullPill);
    }
    pullPill.innerHTML = (spinning ? '<span class="sp"></span>' : '') + '<span>' + text + '</span>';
  }
  function hidePill() { if (pullPill) { pullPill.remove(); pullPill = null; } }

  async function refreshNow() {
    pill('بنجيب الجديد…', true);
    var ok = false;
    try {
      if (typeof loadAll === 'function') {
        await loadAll({ force: true });
        if (typeof render === 'function') render();
        if (typeof ensureRouteData === 'function') await ensureRouteData();
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) { location.reload(); return; }
    pill('اتحدّث', false);
    setTimeout(hidePill, 700);
  }

  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    var t = e.target;
    if (!t || !t.closest || !t.closest('#view')) return;
    var host = scrollHost(t);
    if (host && host.scrollTop > 2) return;
    pull = { y: e.clientY, dist: 0, host: host };
  }, { passive: true });

  document.addEventListener('pointermove', function (e) {
    if (!pull) return;
    if (pull.host && pull.host.scrollTop > 2) { pull = null; hidePill(); return; }
    var d = e.clientY - pull.y;
    if (d <= 6) { pull.dist = 0; hidePill(); return; }
    pull.dist = d;
    document.body.classList.add('pulling');
    pill(d >= 62 ? 'سيب عشان نحدّث' : 'اسحب لتحت للتحديث', false);
  }, { passive: true });

  function endPull() {
    document.body.classList.remove('pulling');
    if (!pull) return;
    var d = pull.dist;
    pull = null;
    if (d >= 62) { refreshNow(); return; }
    hidePill();
  }
  document.addEventListener('pointerup', endPull);
  document.addEventListener('pointercancel', function () { document.body.classList.remove('pulling'); pull = null; hidePill(); });

  window.SHOGHLANA_REFRESH = { refresh: refreshNow, checkUpdate: checkUpdate, showBar: showBar, hideBar: hideBar };
})();
