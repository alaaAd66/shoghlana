/* ============================================================
   شغلانة · حذف المنشورات
   - صاحب المنشور بيشوف «حذف» على منشوره هو بس.
   - الأدمن بيشوف «حذف» على أي منشور.
   - القفل الحقيقي في الداتابيز (posts_delete)، والزرار ده مجرد واجهة.
   ============================================================ */
(function () {
  function me() {
    if (typeof canPost === 'function' && canPost()) return postMe();
    return (window.state && state.user && state.user.profile) || null;
  }
  function isAdmin() { var p = me(); return !!(p && p.role === 'admin'); }

  function allowed(el) {
    var p = me();
    if (!p) return false;
    if (isAdmin()) return true;
    return !!el.dataset.author && el.dataset.author === p.id;
  }

  function decorate() {
    var cards = document.querySelectorAll('.post[data-post]');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      if (el.querySelector('[data-post-del]')) continue;
      if (!el.dataset.post || !allowed(el)) continue;
      var foot = el.querySelector('.pf');
      if (!foot) continue;
      var b = document.createElement('button');
      b.className = 'reply';
      b.setAttribute('data-post-del', el.dataset.post);
      b.style.cssText = 'color:#C4320A;margin-inline-start:6px';
      b.textContent = 'حذف';
      foot.appendChild(b);
    }
  }

  function confirmDelete(id) {
    if (typeof showSheet !== 'function') return;
    showSheet(
      '<div class="sheeth"><b>حذف المنشور</b></div>' +
      '<p class="sheetp">هيتحذف خالص ومش هيرجع. متأكد؟</p>' +
      '<button class="btn" data-post-del-ok="' + id + '">أيوه، احذفه</button>' +
      '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
    );
  }

  async function doDelete(id) {
    try {
      var r = await API.sb().from('posts').delete().eq('id', id);
      if (r.error) throw new Error(r.error.message);
      if (typeof closeSheet === 'function') closeSheet();
      if (typeof loadAll === 'function') { await loadAll({ force: true }); }
      if (typeof render === 'function') render();
      if (typeof toast === 'function') toast('المنشور اتحذف');
    } catch (e) {
      if (typeof toast === 'function') toast(e.message);
    }
  }

  document.addEventListener('click', function (e) {
    var del = e.target.closest && e.target.closest('[data-post-del]');
    if (del) { e.preventDefault(); e.stopPropagation(); confirmDelete(del.getAttribute('data-post-del')); return; }
    var ok = e.target.closest && e.target.closest('[data-post-del-ok]');
    if (ok) { e.preventDefault(); e.stopPropagation(); doDelete(ok.getAttribute('data-post-del-ok')); return; }
  }, true);

  // بعد كل رسم للشاشة، ضيف الزراير
  function watch() {
    var view = document.getElementById('view');
    if (!view) return;
    new MutationObserver(function () { decorate(); }).observe(view, { childList: true, subtree: true });
    decorate();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
})();
