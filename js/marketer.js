/* ============================================================
   شغلانة · صفحة المسوّق + تتبّع كود الإحالة
   - الرابط ?ref=CODE بيتحفظ على الجهاز، وبيتكتب على الشركة لما صاحبها يسجل.
   - صفحة المسوّق #/m/CODE للقراءة بس، وبتقرا من دالة محمية في الداتابيز.
   ============================================================ */
(function () {
  var KEY = 'shoghlana-ref';

  /* ---------- 1) كود الإحالة من الرابط ---------- */
  function captureRef() {
    try {
      var p = new URLSearchParams(location.search);
      var ref = (p.get('ref') || '').trim().toUpperCase().replace(/\s+/g, '');
      if (ref) { localStorage.setItem(KEY, ref); return ref; }
      return localStorage.getItem(KEY) || '';
    } catch (e) { return ''; }
  }
  function savedRef() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }

  /* ---------- 2) تثبيت الكود على شركة صاحب الحساب ---------- */
  async function stickRef() {
    var ref = savedRef();
    if (!ref || !window.API || !API.sb) return;
    try {
      var me = (window.state && state.user && state.user.profile) || null;
      if (!me || me.role !== 'company') return;
      var r = await API.sb().from('companies').select('id,ref_code').eq('owner_id', me.id).limit(1);
      var row = r && r.data && r.data[0];
      if (!row) return;
      if (row.ref_code) { try { localStorage.removeItem(KEY); } catch (e) {} return; }
      await API.sb().from('companies').update({ ref_code: ref }).eq('id', row.id);
      try { localStorage.removeItem(KEY); } catch (e) {}
    } catch (e) {}
  }

  /* ---------- 3) صفحة المسوّق ---------- */
  var fmt = function (n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var money = function (n) { return fmt(n) + ' ج.م'; };
  var KIND = { first: 'أول اشتراك', renewal: 'أول تجديد' };
  var STAT = { pending: 'مستني', approved: 'معتمد', paid: 'مدفوع' };

  function topbar(t) {
    return '<header class="topbar compact"><div style="flex:1;min-width:0"><h2 class="h2c">' + t + '</h2></div></header>';
  }

  async function renderMarketer(code) {
    var view = document.getElementById('view');
    view.innerHTML = topbar('صفحة المسوّق') +
      '<div class="scroll"><div class="card" style="padding:22px;text-align:center;margin-top:12px">بجيب بياناتك…</div></div>';
    var d = null;
    try {
      var r = await API.sb().rpc('marketer_stats', { p_code: code });
      d = (r && r.data) || null;
      if (Array.isArray(d)) d = d[0];
    } catch (e) { d = null; }

    if (!d || !d.found) {
      view.innerHTML = topbar('صفحة المسوّق') +
        '<div class="scroll"><div class="card" style="padding:24px;text-align:center;margin-top:14px">' +
        '<div style="font-size:14px;font-weight:700">الكود مش موجود</div>' +
        '<p style="font-size:12px;color:var(--ink2);margin-top:6px;line-height:1.9">اتأكد من اللينك اللي وصلك، أو كلّم APEX SYSTEMS.</p></div></div>';
      return;
    }

    var link = location.origin + location.pathname + '?ref=' + encodeURIComponent(d.code);
    var rows = (d.ledger || []).map(function (x) {
      return '<div style="display:flex;align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid var(--hair)">' +
        '<div style="flex:1;min-width:0"><b style="font-size:12.5px;display:block">' + (x.company || 'شركة') + '</b>' +
        '<span style="font-size:11px;color:var(--ink3)">' + (KIND[x.kind] || x.kind) + ' · ' + x.pct + '% من ' + money(x.base) + '</span></div>' +
        '<b style="font-size:13px">' + money(x.amount) + '</b>' +
        '<span class="tag ' + (x.status === 'paid' ? 'ok' : '') + '" style="font-size:10px">' + (STAT[x.status] || x.status) + '</span>' +
        '</div>';
    }).join('') || '<p style="font-size:12px;color:var(--ink2);margin:10px 0">مفيش حركة لسه.</p>';

    view.innerHTML = topbar('صفحة المسوّق') +
      '<div class="scroll">' +
        '<div class="card" style="padding:16px;margin-top:10px">' +
          '<div style="font-size:11px;color:var(--ink3)">المسوّق</div>' +
          '<div style="font-size:17px;font-weight:800;margin-top:2px">' + (d.name || '') + '</div>' +
          (d.status === 'suspended' ? '<div class="tag" style="margin-top:8px;display:inline-block;background:rgba(196,50,10,.12);color:#C4320A;border-color:rgba(196,50,10,.2)">الحساب موقوف — مش بتاخد عمولة على اشتراكات جديدة</div>' : '') +
          '<div style="display:flex;gap:8px;margin-top:12px">' +
            '<div style="flex:1;background:rgba(255,255,255,.6);border:1px solid var(--stroke);border-radius:14px;padding:10px;text-align:center">' +
              '<b style="display:block;font-size:15px">' + (d.brought || 0) + '</b><span style="font-size:10px;color:var(--ink3)">شركة</span></div>' +
            '<div style="flex:1;background:rgba(255,75,18,.09);border:1px solid rgba(255,75,18,.22);border-radius:14px;padding:10px;text-align:center">' +
              '<b style="display:block;font-size:15px;color:#C4320A">' + money(d.owed) + '</b><span style="font-size:10px;color:var(--ink3)">مستحق</span></div>' +
            '<div style="flex:1;background:rgba(31,157,85,.1);border:1px solid rgba(31,157,85,.22);border-radius:14px;padding:10px;text-align:center">' +
              '<b style="display:block;font-size:15px;color:#127A4B">' + money(d.paid) + '</b><span style="font-size:10px;color:var(--ink3)">مدفوع</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="card" style="padding:14px;margin-top:10px">' +
          '<div style="font-size:11px;color:var(--ink3)">كودك</div>' +
          '<div style="font-size:20px;font-weight:800;letter-spacing:1px;margin:2px 0 8px">' + (d.code || '') + '</div>' +
          '<div style="font-size:11px;color:var(--ink3)">لينكك</div>' +
          '<div id="mk-link" style="font-size:11.5px;word-break:break-all;direction:ltr;text-align:left;background:rgba(16,16,20,.05);border-radius:10px;padding:8px;margin-top:4px">' + link + '</div>' +
          '<button class="btn" id="mk-copy" style="margin-top:10px">انسخ اللينك</button>' +
          '<p class="hint" style="margin-top:8px">نسبتك: ' + d.pct_first + '% على أول اشتراك · ' + d.pct_renewal + '% على أول تجديد. الشركة اللي بتشترك بكودك بتتحسب لك لوحدها.</p>' +
        '</div>' +
        '<div class="sec"><h3>حركتك</h3><span class="link">' + (d.ledger || []).length + '</span></div>' +
        '<div class="card" style="padding:4px 14px">' + rows + '</div>' +
        '<p class="hint">الصفحة دي للقراءة بس. الاعتماد والدفع بيتم من APEX SYSTEMS.</p>' +
      '</div>';

    var b = document.getElementById('mk-copy');
    if (b) b.addEventListener('click', function () {
      try { navigator.clipboard.writeText(link); if (window.toast) toast('اللينك اتنسخ'); } catch (e) {}
    });
  }

  /* ---------- 4) الربط بالراوتر ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/');
    if (parts[0] === 'm' && parts[1]) { renderMarketer(decodeURIComponent(parts[1])); return true; }
    return false;
  }
  var prev = window.__routeOverride;
  window.__routeOverride = function () {
    if (route()) return true;
    return prev ? prev() : false;
  };

  captureRef();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(stickRef, 2500); });
  else setTimeout(stickRef, 2500);
  window.SHOGHLANA_MARKETER = { ref: savedRef, route: route };
})();
