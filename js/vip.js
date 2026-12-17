/* ============================================================
   شغلانة ليك · دعوة أصحابك + VIP
   - كودك ولينكك، وتقدّمك للجاية (3 = أسبوع، 10 = شهر).
   - VIP بيفتح الفرص المقفولة، والقفل في الداتابيز نفسها (RLS).
   ============================================================ */
(function () {
  var fmtDate = function (iso) {
    if (!iso) return '';
    var d = new Date(iso);
    var M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return d.getDate() + ' ' + M[d.getMonth()] + ' ' + d.getFullYear();
  };

  function topbar(t) {
    return '<header class="topbar compact"><button class="iconbtn" data-back>' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>' +
      '</button><div style="flex:1;min-width:0"><h2 class="h2c">' + t + '</h2></div></header>';
  }

  function bar(done, total) {
    var pct = Math.min(100, Math.round((done / total) * 100));
    return '<div style="height:7px;border-radius:6px;background:rgba(16,16,20,.08);overflow:hidden;margin-top:7px">' +
      '<div style="height:100%;width:' + pct + '%;background:var(--accent);border-radius:6px"></div></div>';
  }

  async function render() {
    var view = document.getElementById('view');
    view.innerHTML = topbar('ادعو أصحابك') +
      '<div class="scroll"><div class="card" style="padding:22px;text-align:center;margin-top:12px">بجيب بياناتك…</div></div>';
    var d = null;
    try {
      var r = await API.sb().rpc('my_referral_stats', {});
      d = (r && r.data) || null;
      if (Array.isArray(d)) d = d[0];
    } catch (e) { d = null; }

    if (!d || !d.found) {
      view.innerHTML = topbar('ادعو أصحابك') +
        '<div class="scroll"><div class="card" style="padding:22px;text-align:center;margin-top:12px">' +
        '<div style="font-weight:700">سجّل دخول الأول</div></div></div>';
      return;
    }

    var link = location.origin + location.pathname + '?ref=' + encodeURIComponent(d.code || '');
    var toWeek = d.count < 3 ? (3 - d.count) : 0;
    var toMonth = d.count < 10 ? (10 - d.count) : 0;

    view.innerHTML = topbar('ادعو أصحابك') +
      '<div class="scroll">' +
        (d.vip
          ? '<div class="card" style="padding:14px;margin-top:10px;background:rgba(255,75,18,.09);border-color:rgba(255,75,18,.25)">' +
            '<b style="font-size:13px;color:#C4320A">إنت VIP</b>' +
            '<p style="font-size:12px;color:var(--ink2);margin:5px 0 0;line-height:1.9">بتشوف الفرص المقفولة قبل الكل، وبروفايلك بيظهر للشركات الأول' +
            (d.vip_until ? '، لحد ' + fmtDate(d.vip_until) : '') + '.</p></div>'
          : '<div class="card" style="padding:14px;margin-top:10px">' +
            '<b style="font-size:13px">لسه مش VIP</b>' +
            '<p style="font-size:12px;color:var(--ink2);margin:5px 0 0;line-height:1.9">3 أصحاب يسجلوا بكودك = أسبوع VIP · 10 = شهر كامل.</p></div>') +

        '<div class="card" style="padding:14px;margin-top:10px">' +
          '<div style="font-size:11px;color:var(--ink3)">كودك</div>' +
          '<div style="font-size:22px;font-weight:800;letter-spacing:1.5px;margin:2px 0 10px">' + (d.code || '—') + '</div>' +
          '<div style="font-size:11px;color:var(--ink3)">لينك الدعوة</div>' +
          '<div style="font-size:11.5px;word-break:break-all;direction:ltr;text-align:left;background:rgba(16,16,20,.05);border-radius:10px;padding:8px;margin-top:4px">' + link + '</div>' +
          '<button class="btn" id="vip-copy" style="margin-top:10px">انسخ اللينك</button>' +
          '<button class="btn ghost" id="vip-share" style="margin-top:8px">شارك على واتساب</button>' +
        '</div>' +

        '<div class="card" style="padding:14px;margin-top:10px">' +
          '<div style="display:flex;align-items:baseline;gap:6px"><b style="font-size:13px">' + d.count + ' صاحب سجلوا بكودك</b></div>' +
          '<div style="font-size:11.5px;color:var(--ink2);margin-top:9px">لأسبوع VIP: ' +
            (toWeek > 0 ? 'فاضل ' + toWeek + ' من 3' : 'وصلت') + '</div>' + bar(Math.min(d.count, 3), 3) +
          '<div style="font-size:11.5px;color:var(--ink2);margin-top:11px">لشهر VIP: ' +
            (toMonth > 0 ? 'فاضل ' + toMonth + ' من 10' : 'وصلت') + '</div>' + bar(Math.min(d.count, 10), 10) +
        '</div>' +
        '<p class="hint">الحساب بيتحسب من التسجيلات نفسها مش من الموبايل، والـVIP بيتراكم: لو عندك VIP شغال، المكافأة الجديدة بتتضاف على آخره.</p>' +
      '</div>';

    var c = document.getElementById('vip-copy');
    if (c) c.addEventListener('click', function () {
      try { navigator.clipboard.writeText(link); if (window.toast) toast('اللينك اتنسخ'); } catch (e) {}
    });
    var sh = document.getElementById('vip-share');
    if (sh) sh.addEventListener('click', function () {
      var text = 'شغلانة ليك: فرص شغل في مصر من غير وسيط. سجّل من اللينك ده: ' + link;
      if (navigator.share) { navigator.share({ title: 'شغلانة ليك', text: text, url: link }).catch(function () {}); }
      else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    });
  }

  /* ---------- كارت في حسابي ---------- */
  var busy = false;
  async function injectCard() {
    if (busy) return;
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (h.split('/')[0] !== 'me') return;
    var sc = document.querySelector('#view .scroll');
    if (!sc || document.getElementById('vipcard')) return;
    busy = true;
    var d = null;
    try { var r = await API.sb().rpc('my_referral_stats', {}); d = (r && r.data) || null; if (Array.isArray(d)) d = d[0]; } catch (e) { busy = false; return; }
    if (!d || !d.found) { busy = false; return; }
    if (document.getElementById('vipcard')) { busy = false; return; }
    var el = document.createElement('a');
    el.id = 'vipcard';
    el.className = 'card';
    el.href = '#/vip';
    el.style.cssText = 'display:flex;align-items:center;gap:10px;padding:13px;margin:10px 0 4px;text-decoration:none';
    el.innerHTML =
      '<div class="tile" style="width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;color:var(--accent)">VIP</div>' +
      '<div style="flex:1;min-width:0">' +
        '<b style="font-size:12.5px;display:block">' + (d.vip ? 'إنت VIP' : 'ادعو أصحابك وخد VIP') + '</b>' +
        '<span style="font-size:11px;color:var(--ink2);display:block;margin-top:3px">' +
          (d.vip ? 'لحد ' + fmtDate(d.vip_until) + ' · ' + d.count + ' دعوة' : d.count + '/3 لأسبوع VIP · ' + d.count + '/10 لشهر') +
        '</span>' +
      '</div>' +
      '<span style="color:var(--ink3)">›</span>';
    sc.insertBefore(el, sc.firstChild);
    document.querySelectorAll('#vipcard').forEach(function (n, i) { if (i) n.remove(); });
    busy = false;
  }

  /* ---------- الراوتر ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    /* صفحة الدعوات للحسابات بس — الزائر بيتحوّل لشاشة الترحيب */
    if (h.split('/')[0] === 'vip') {
      var signed = !!(window.state && state.user && state.user.signed);
      if (!signed) return false;
      render(); return true;
    }
    return false;
  }
  var prev = window.__routeOverride;
  window.__routeOverride = function () {
    if (route()) return true;
    return prev ? prev() : false;
  };

  var view = document.getElementById('view');
  if (view) new MutationObserver(function () { setTimeout(injectCard, 60); }).observe(view, { childList: true });
  window.addEventListener('hashchange', function () { setTimeout(injectCard, 120); });
  window.SHOGHLANA_VIP = { render: render };
})();
