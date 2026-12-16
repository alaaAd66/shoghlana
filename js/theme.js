/* ============================================================
   شغلانة · الوضع الليلي
   - بيتبع إعداد الموبايل من الأول.
   - لو المستخدم دوس الزرار، اختياره بيتحفظ على الجهاز وبيغلب الإعداد.
   - الزرار بيتحط في الهيدر في كل الشاشات.
   ============================================================ */
(function () {
  var KEY = 'shoghlana-theme';          // light | dark | (فاضي = زي الموبايل)
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function saved() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function systemDark() { return mq.matches; }
  function isDark() {
    var s = saved();
    return s ? s === 'dark' : systemDark();
  }
  function apply() {
    var d = isDark();
    document.documentElement.classList.toggle('dark', d);
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute('content', d ? '#101014' : '#F4F4F2');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', d ? 'الوضع النهاري' : 'الوضع الليلي');
      b.setAttribute('title', d ? 'الوضع النهاري' : 'الوضع الليلي');
      b.innerHTML = d ? SUN : MOON;
    });
  }

  var MOON = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.3A8.6 8.6 0 1 1 9.7 3.5a6.9 6.9 0 0 0 10.8 10.8z"/></svg>';
  var SUN = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';

  function toggle() {
    var next = isDark() ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply();
    if (typeof window.__afterTheme === 'function') window.__afterTheme();
  }

  function makeBtn() {
    var b = document.createElement('button');
    b.className = 'iconbtn themebtn';
    b.type = 'button';
    b.setAttribute('data-theme-toggle', '');
    b.style.cssText = 'width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center';
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    return b;
  }

  // الزرار بيتحط جوه الهيدر في كل شاشة، ولو مفيش هيدر بيتحط عايم
  function place() {
    var tb = document.querySelector('#view .topbar');
    if (tb) {
      if (!tb.querySelector('[data-theme-toggle]')) {
        var b = makeBtn();
        var apex = tb.querySelector('.apexmark');
        if (apex && apex.parentNode === tb) tb.insertBefore(b, apex);
        else {
          var act = tb.querySelector('.iconbtn:last-of-type');
          if (act && act.parentNode === tb) tb.insertBefore(b, act);
          else tb.appendChild(b);
        }
      }
      var fl = document.getElementById('themefloat');
      if (fl) fl.remove();
    } else {
      if (!document.getElementById('themefloat')) {
        var f = makeBtn();
        f.id = 'themefloat';
        f.style.cssText += ';position:fixed;top:14px;left:14px;z-index:70;background:rgba(255,255,255,.85);backdrop-filter:blur(12px)';
        document.body.appendChild(f);
      }
    }
    apply();
  }

  // نراقب تغيير الشاشات ونحط الزرار
  function watch() {
    var view = document.getElementById('view');
    if (!view) return;
    new MutationObserver(function () { place(); }).observe(view, { childList: true, subtree: false });
    place();
  }

  mq.addEventListener('change', function () { if (!saved()) apply(); });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();

  window.SHOGHLANA_THEME = { toggle: toggle, isDark: isDark, apply: apply, place: place };
})();
