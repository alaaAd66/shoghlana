/* ============================================================
   شغلانة · السيرة الذاتية (ملف)
   التطبيق بيضغط الملف قبل ما يرفعه — المستخدم مش محتاج يضغط حاجة.
   الصور: تصغير + JPEG بجودة متدرجة لحد ما الحجم ينزل.
   PDF: المتصفح مبيقدرش يعيد ضغط PDF، فبنحدد أقصى حجم وبنقولها بصراحة.
   ============================================================ */
(function () {
  var MAX_SIDE = 1400;
  var IMG_TARGET = 350 * 1024;
  var PDF_LIMIT = 2 * 1024 * 1024;

  function loadImg(file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file);
      var i = new Image();
      i.onload = function () { URL.revokeObjectURL(u); res(i); };
      i.onerror = function (e) { URL.revokeObjectURL(u); rej(e); };
      i.src = u;
    });
  }

  async function compressImage(file) {
    var img = await loadImg(file);
    var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    var scale = Math.min(1, MAX_SIDE / Math.max(w, h));
    w = Math.max(1, Math.round(w * scale)); h = Math.max(1, Math.round(h * scale));
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    var q = 0.82, blob = null;
    for (var i = 0; i < 6; i++) {
      blob = await new Promise(function (r) { c.toBlob(r, 'image/jpeg', q); });
      if (blob && blob.size <= IMG_TARGET) break;
      q = Math.max(0.45, q - 0.1);
    }
    var name = String(file.name || 'cv').replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], name, { type: 'image/jpeg' });
  }

  async function prepare(file) {
    if (/^image\//.test(file.type)) {
      try { return { file: await compressImage(file), kind: 'image' }; }
      catch (e) { return { file: file, kind: 'image-raw' }; }
    }
    if (/pdf/i.test(file.type) || /\.pdf$/i.test(file.name || '')) {
      if (file.size > PDF_LIMIT) return { error: 'ملف PDF أكبر من ٢ ميجا — اضغطه أو ارفعه صورة، والتطبيق هيضغطها لوحده.' };
      return { file: file, kind: 'pdf' };
    }
    return { error: 'الملف لازم يكون PDF أو صورة.' };
  }

  window.SH_CV = { compress: prepare, compressImage: compressImage, PDF_LIMIT: PDF_LIMIT };

  document.addEventListener('change', async function (e) {
    var inp = e.target;
    if (!inp || inp.id !== 'cv-file') return;
    var f = inp.files && inp.files[0];
    inp.value = '';
    if (!f) return;
    var btn = document.querySelector('[data-cvup]');
    var old = btn ? btn.textContent : '';
    try {
      if (typeof toast === 'function') toast('بنجهّز السيرة…');
      var res = await prepare(f);
      if (res.error) { toast(res.error); return; }
      if (btn) { btn.disabled = true; btn.textContent = 'بيرفع…'; }
      await API.uploadCV(res.file);
      if (typeof loadAll === 'function') await loadAll({ force: true });
      if (typeof render === 'function') render();
      var saved = Math.max(0, Math.round((f.size - res.file.size) / 1024));
      toast(res.kind === 'image' && saved > 0
        ? 'السيرة اترفعت · ضغطناها ووفّرنا ' + saved + ' كيلو'
        : 'السيرة اترفعت');
    } catch (err) {
      toast('الرفع فشل: ' + (err && err.message || err));
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = old || 'ارفع السيرة'; }
    }
  }, true);
})();
