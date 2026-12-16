/* ============================================================
   شغلانة · تثبيت التطبيق على الشاشة الرئيسية (PWA)
   - أندرويد/كروم: زرار التثبيت الحقيقي (beforeinstallprompt).
   - آيفون سفاري: تعليمات قصيرة لأن مفيش زرار تثبيت.
   - بيتخفي لو التطبيق متثبت أصلًا أو المستخدم قافله.
   ============================================================ */
(function () {
  var DISMISS = 'shoghlana-install-dismissed';
  var deferred = null;
  var installed = false;

  function standalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
           window.navigator.standalone === true;
  }
  function dismissed() { try { return localStorage.getItem(DISMISS) === '1'; } catch (e) { return false; } }
  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
           (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (reg) {
        if (reg.waiting) reg.waiting.postMessage('skip-waiting');
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) nw.postMessage('skip-waiting');
          });
        });
      }).catch(function () {});
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (reloaded) return;
        reloaded = true;
        if (!window.__firstLoad) location.reload();
      });
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    render();
  });
  window.addEventListener('appinstalled', function () {
    installed = true;
    deferred = null;
    remove();
    if (typeof toast === 'function') toast('شغلانة اتحفظت على شاشتك');
  });

  function remove() {
    var el = document.getElementById('installrow');
    if (el) el.remove();
  }

  function render() {
    if (installed || standalone() || dismissed()) { remove(); return; }
    var sc = document.querySelector('#view .scroll');
    if (!sc) { remove(); return; }
    if (document.getElementById('installrow')) return;
    if (!deferred && !isIOS()) { remove(); return; }   // مش مدعوم هنا

    var row = document.createElement('div');
    row.id = 'installrow';
    row.className = 'card installrow';
    row.style.cssText = 'padding:12px 13px;margin:10px 0 4px;display:flex;align-items:center;gap:10px';
    row.innerHTML =
      '<div class="tile" style="width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center">' +
        '<img src="assets/icon-192.png" alt="" style="width:24px;height:24px;border-radius:7px">' +
      '</div>' +
      '<div style="flex:1;min-width:0">' +
        '<b style="font-size:12.5px;display:block">ثبّت شغلانة على شاشتك</b>' +
        '<span style="font-size:11px;color:var(--ink2);display:block;margin-top:3px">بتفتح زي أي تطبيق، وأسرع من المتصفح.</span>' +
      '</div>' +
      '<button class="btn" data-install-go style="width:auto;height:36px;padding:0 14px;font-size:12px;border-radius:12px">تثبيت</button>' +
      '<button data-install-x aria-label="بعدين" style="width:28px;height:28px;color:var(--ink3);font-size:17px;line-height:1">×</button>';

    row.addEventListener('click', function (e) {
      var go = e.target.closest('[data-install-go]');
      var x = e.target.closest('[data-install-x]');
      if (x) {
        try { localStorage.setItem(DISMISS, '1'); } catch (err) {}
        remove();
        return;
      }
      if (!go) return;
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function (res) {
          if (res && res.outcome === 'accepted') { installed = true; remove(); }
          deferred = null;
        });
      } else if (isIOS()) {
        iosSheet();
      }
    });

    sc.insertBefore(row, sc.firstChild ? sc.firstChild.nextSibling : null);
  }

  function iosSheet() {
    if (typeof showSheet === 'function') {
      showSheet(
        '<div class="sheeth"><b>ثبّت شغلانة على الآيفون</b></div>' +
        '<p class="sheetp">سفاري مش بيدّي زرار تثبيت، بس الخطوات سهلة:</p>' +
        '<div class="sheetlist">' +
          '<div class="req"><i>1</i>دوس على زرار المشاركة (المربع اللي فيه سهم لفوق) تحت في سفاري</div>' +
          '<div class="req"><i>2</i>اختار «إضافة إلى الشاشة الرئيسية»</div>' +
          '<div class="req"><i>3</i>دوس «إضافة» — وهتلاقي شغلانة مع تطبيقاتك</div>' +
        '</div>' +
        '<button class="btn" data-close style="margin-top:12px">تمام</button>'
      );
    }
  }

  // بعد كل رسم للشاشة بنحاول نحط الشريط
  var view = null;
  function watch() {
    view = document.getElementById('view');
    if (!view) return;
    new MutationObserver(function () { setTimeout(render, 60); }).observe(view, { childList: true });
    setTimeout(render, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();

  window.SHOGHLANA_PWA = { render: render, isStandalone: standalone };
})();
