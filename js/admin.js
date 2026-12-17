/* ============================================================
   شغلانة ليك · لوحة المطور (APEX)
   كل حاجة هنا بتتكتب في قاعدة البيانات فعلًا.
   والقفل على السيرفر: أي حد مش أدمن بيترفض من قاعدة البيانات نفسها،
   مش من الشاشة.
   ============================================================ */
(function () {
  var ADM = window.ADM = {};
  ADM.d = { profiles: [], companies: [], subs: [], contracts: [], jobs: [], plans: [], settings: {}, marketers: [], commissions: [], marketerEvents: [] };
  ADM.tab = 'users';
  ADM.ready = false;

  /* ---------- ستايل صغير خاص باللوحة ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.adm-nav{display:flex;gap:6px;padding:5px;border-radius:16px;background:rgba(255,255,255,.6);border:1px solid var(--hair);margin:10px 0 2px;overflow-x:auto}',
    '.adm-nav a{flex:0 0 auto;min-width:76px;text-align:center;font-size:11.5px;font-weight:700;padding:9px 12px;border-radius:12px;color:var(--ink2);white-space:nowrap}',
    '.adm-nav a.on{background:var(--accent);color:#14100E}',
    '.adm-row{display:flex;align-items:center;gap:10px;padding:12px 13px;border-bottom:1px solid var(--hair)}',
    '.adm-row:last-child{border-bottom:0}',
    '.adm-row .who{flex:1;min-width:0}',
    '.adm-row .who b{font-size:13px;display:block}',
    '.adm-row .who span{font-size:11px;color:var(--ink3);display:block;margin-top:3px}',
    '.adm-pill{font-size:10px;font-weight:700;padding:4px 8px;border-radius:9px;background:rgba(16,16,20,.06);color:var(--ink2);white-space:nowrap}',
    '.adm-pill.bad{background:rgba(196,50,10,.12);color:#C4320A}',
    '.adm-pill.good{background:rgba(31,157,85,.14);color:#127A4B}',
    '.adm-btn{font-size:11px;font-weight:700;padding:7px 11px;border-radius:11px;background:rgba(16,16,20,.06);color:var(--ink);border:1px solid transparent;white-space:nowrap}',
    '.adm-btn.danger{background:rgba(196,50,10,.1);color:#C4320A;border-color:rgba(196,50,10,.18)}',
    '.adm-btn.go{background:rgba(31,157,85,.12);color:#127A4B;border-color:rgba(31,157,85,.2)}',
    '.adm-kpis{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:12px 0 4px}',
    '.adm-kpi{background:rgba(255,255,255,.75);border:1px solid var(--stroke);border-radius:16px;padding:11px 10px;text-align:center}',
    '.adm-kpi b{font-size:17px;display:block}',
    '.adm-kpi span{font-size:10px;color:var(--ink3)}',
    '.appnotice{display:flex;gap:9px;align-items:flex-start;padding:11px 13px;border-radius:14px;background:rgba(255,75,18,.09);border:1px solid rgba(255,75,18,.22);color:#8A2C0B;font-size:12px;line-height:1.8;margin:10px 0 2px}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------- أدوات ---------- */
  function q(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function num(id) { return Number(String(q(id)).replace(/[^0-9]/g, '')) || 0; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function isAdmin() { return !!(state.user && state.user.role === 'admin'); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function addMonths(n) { var d = new Date(); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10); }
  function arDate(iso) {
    if (!iso) return '—';
    var M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var d = new Date(String(iso).slice(0, 10) + 'T12:00:00');
    return d.getDate() + ' ' + M[d.getMonth()];
  }
  function planName(code) { var p = (PLANS || {})[code]; return p ? p.name : code; }

  /* ---------- تحميل البيانات ---------- */
  /* تحميل واحد مشترك: لو فيه تحميل شغال بنستناه، ولو البيانات لسه طازة (٣٠ ثانية)
     مش بنعيد الـ11 طلب كل مرة يفتح فيها قسم — ده كان بيخلي كل تنقلة تاخد ~٣ ثواني */
  ADM.load = async function (opts) {
    var cachedOk = !!(opts && opts.cached);
    if (ADM._p) return ADM._p;
    if (cachedOk && ADM.ready && (Date.now() - (ADM._at || 0) < 30000)) return;
    ADM._p = ADM._load().then(function (v) { ADM._at = Date.now(); ADM._p = null; return v; },
                              function (e) { ADM._p = null; throw e; });
    return ADM._p;
  };

  ADM._load = async function () {
    var sb = API.sb();
    var r = await Promise.all([
      sb.from('profiles').select('*').order('created_at', { ascending: false }),
      sb.from('companies').select('id,name,sector,district,governorate,about,vip,is_demo,owner_id,approved,suspended,created_at,ref_code').order('created_at', { ascending: false }),
      sb.from('subscriptions').select('*').order('created_at', { ascending: false }),
      sb.from('contracts').select('*').order('created_at', { ascending: false }),
      sb.from('jobs').select('*, company:companies(name,district)').order('created_at', { ascending: false }).limit(300),
      sb.from('plans').select('*').order('months'),
      sb.from('app_settings').select('*'),
      sb.from('marketers').select('*').order('created_at', { ascending: false }),
      sb.from('commissions').select('*').order('created_at', { ascending: false }).limit(500),
      sb.from('marketer_events').select('*').order('at', { ascending: false }).limit(500),
      sb.from('posts').select('id,body,author_name,author_id,created_at,vip').order('created_at', { ascending: false }).limit(60)
    ]);
    ADM.d.profiles = r[0].data || [];
    ADM.d.companies = r[1].data || [];
    ADM.d.subs = r[2].data || [];
    ADM.d.contracts = r[3].data || [];
    ADM.d.jobs = r[4].data || [];
    ADM.d.plans = r[5].data || [];
    ADM.d.marketers = r[7].data || [];
    ADM.d.commissions = r[8].data || [];
    ADM.d.marketerEvents = r[9].data || [];
    ADM.d.posts = r[10].data || [];
    ADM.d.settings = {};
    (r[6].data || []).forEach(function (s) { ADM.d.settings[s.key] = s.value; });
    ADM.ready = true;
    ADM.applyToApp();
  };

  /* ---------- تطبيق الإعدادات على التطبيق ---------- */
  ADM.applyToApp = function () {
    // الأسعار من الداتابيز
    var byCode = {};
    (ADM.d.plans || []).forEach(function (p) { byCode[p.code] = p; });
    if (byCode.m && typeof PLANS !== 'undefined') {
      var monthly = byCode.m.price;
      ['m', 'q', 'y'].forEach(function (c) {
        var row = byCode[c], p = PLANS[c];
        if (!row || !p) return;
        p.name = row.name_ar || p.name;
        p.price = row.price;
        p.months = row.months;
        var full = monthly * row.months;
        var save = Math.max(0, full - row.price);
        p.old = save > 0 ? full : 0;
        p.tag = save > 0 ? 'توفير ' + fmt(save) + ' ج.م' : '';
      });
    }
    // كلام التطبيق
    var s = ADM.d.settings || {};
    if (s.hero_title) {
      var h1 = document.querySelector('#view .wh1');
      if (h1) h1.textContent = s.hero_title;
    }
    if (s.hero_sub) {
      var sub = document.querySelector('#view .wsub');
      if (sub) sub.textContent = s.hero_sub;
    }
    // تنبيه في اللوحة
    var sc = document.querySelector('#view .scroll');
    var route = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
    if (sc && route === 'board' && s.notice) {
      if (!document.querySelector('#view .appnotice')) {
        var n = document.createElement('div');
        n.className = 'appnotice';
        n.innerHTML = '<span>' + esc(s.notice) + '</span>';
        sc.insertBefore(n, sc.firstChild ? sc.firstChild.nextSibling : null);
      }
    }
  };

  /* ---------- الهيكل ---------- */
  var NAV = [
    ['accounts', 'الحسابات'],
    ['jobs', 'الفرص'],
    ['posts', 'المنشورات'],
    ['broadcast', 'تعميم'],
    ['subs', 'الاشتراكات'],
    ['settings', 'الإعدادات'],
    ['marketers', 'المسوّقين']
  ];

  function shell(title, body) {
    var nav = '<div class="adm-nav">' + NAV.map(function (n) {
      return '<a href="#/admin/' + n[0] + '" class="' + (ADM.section === n[0] ? 'on' : '') + '">' + n[1] + '</a>';
    }).join('') + '</div>';
    var html = topbar(title, { back: true }) +
      '<div class="scroll">' + nav + body + '</div>';
    document.getElementById('view').innerHTML = html;
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t.dataset.tab === 'me'); });
    var tb = document.querySelector('#view .topbar');
    if (tb && !tb.querySelector('[data-adm-seeker]')) {
      var b = document.createElement('button');
      b.className = 'adm-btn';
      b.setAttribute('data-adm-seeker', '1');
      b.style.cssText = 'margin-inline-start:6px;font-size:11px;height:34px;border-radius:11px';
      b.textContent = 'واجهة الباحث';
      var back = tb.querySelector('[data-back]');
      if (back && back.parentNode === tb) tb.insertBefore(b, back.nextSibling);
      else tb.appendChild(b);
    }
    var sc = document.getElementById('view').querySelector('.scroll');
    if (sc) sc.scrollTop = 0;
    if (typeof updateScrollCtl === 'function') updateScrollCtl();
    if (window.SHOGHLANA_THEME && window.SHOGHLANA_THEME.place) window.SHOGHLANA_THEME.place();
    document.querySelectorAll('#view .topbar').forEach(function () {});
  }

  function denied() {
    document.getElementById('view').innerHTML =
      topbar('لوحة المطور', { back: true }) +
      '<div class="scroll"><div class="card" style="padding:20px;margin-top:12px">' +
      '<b style="font-size:14px">الحساب ده مش أدمن</b>' +
      '<p style="font-size:12px;color:var(--ink2);margin-top:8px;line-height:1.9">اللوحة بتفتح لحساب دوره admin في قاعدة البيانات. القفل مش على الشاشة — قاعدة البيانات نفسها بترفض أي قراءة أو كتابة من غير الأدمن.</p>' +
      '</div></div>';
  }

  /* ---------- الحسابات ---------- */
  function usersBody() {
    var ps = ADM.d.profiles || [];
    var sus = ps.filter(function (p) { return p.suspended; }).length;
    var list = ps.map(function (p) {
      var roleAr = p.role === 'admin' ? 'مطور' : p.role === 'company' ? 'شركة' : 'باحث';
      return '<div class="adm-row acct">' +
        '<div class="who"><b>' + esc(p.name || 'بدون اسم') + (p.badge ? ' <span class="abadge">شارة</span>' : '') + '</b>' +
        '<span>' + esc(p.email || '') + ' · ' + roleAr + (p.district ? ' · ' + esc(p.district) : '') + '</span></div>' +
        '<div class="adm-acts">' +
          (p.suspended ? '<span class="adm-pill bad">موقوف</span>' : '<span class="adm-pill good">شغال</span>') +
          '<button class="adm-btn ' + (p.badge ? 'go' : '') + '" data-adm-badge="' + p.id + ':' + (p.badge ? '1' : '0') + '">' +
          (p.badge ? 'شيل الشارة' : 'امنح شارة') + '</button>' +
          '<button class="adm-btn" data-adm-user-open="' + p.id + '">ملف الحساب</button>' +
          (p.role === 'admin' ? '' :
            '<button class="adm-btn ' + (p.suspended ? 'go' : 'danger') + '" data-adm-user="' + p.id + ':' + (p.suspended ? '1' : '0') + '">' +
            (p.suspended ? 'تفعيل' : 'إيقاف') + '</button>') +
        '</div></div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش حسابات</span></div></div>';

    return '<div class="adm-kpis">' +
      '<div class="adm-kpi"><b>' + ps.length + '</b><span>حساب</span></div>' +
      '<div class="adm-kpi"><b>' + ps.filter(function (p) { return p.role === 'seeker'; }).length + '</b><span>باحث</span></div>' +
      '<div class="adm-kpi"><b>' + sus + '</b><span>موقوف</span></div>' +
      '</div>' +
      '<div class="sec"><h3>الأفراد</h3><span class="link">' + ps.length + '</span></div>' +
      '<div class="card" style="padding:2px 0">' + list + '</div>' +
      '<p class="adm-hint">«امنح شارة» بتدّي الحساب شارة تظهر جنب اسمه على منشوراته وصفحة شركته وكروت الفرص، وبيوصله إشعار في الجرس. مش بندخل حساب حد — كل حاجة من هنا.</p>';
  }

  function companiesBody() {
    var cs = ADM.d.companies || [];
    var subOf = {};
    (ADM.d.subs || []).forEach(function (s) {
      if (s.status === 'active' && s.ends_at >= today()) subOf[s.company_id] = s;
    });
    var owner = {};
    (ADM.d.profiles || []).forEach(function (p) { owner[p.id] = p; });

    var list = cs.map(function (c) {
      var sub = subOf[c.id];
      var own = c.owner_id ? owner[c.owner_id] : null;
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(c.name) + '</b>' +
        '<span>' + esc(c.district || '') + (own ? ' · ' + esc(own.name) : ' · مفيش حساب مرتبط') +
        ' · ' + esc(c.phone || (own && own.phone) || 'مفيش رقم') +
        (String(c.created_at || '').slice(0, 10) ? ' · اتسجلت ' + arDate(String(c.created_at).slice(0, 10)) : '') +
        (sub ? ' · ' + planName(sub.plan) + ' لحد ' + arDate(sub.ends_at) : ' · مش مشتركة') + '</span></div>' +
        (c.approved === false ? '<span class="adm-pill bad">مستنية موافقتك</span><button class="adm-btn go" data-adm-approve="' + c.id + '">موافقة</button>' : '') +
        (c.suspended ? '<span class="adm-pill bad">موقوفة</span>' : '<span class="adm-pill good">شغالة</span>') +
        '<button class="adm-btn ' + (c.suspended ? 'go' : 'danger') + '" data-adm-co="' + c.id + ':' + (c.suspended ? '1' : '0') + '">' +
        (c.suspended ? 'تفعيل' : 'إيقاف') + '</button>' +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش شركات</span></div></div>';

    var pending = cs.filter(function (c) { return c.approved === false; });
    var pendingBox = pending.length ?
      '<div class="card" style="padding:12px 13px;margin-bottom:10px;border:1px solid rgba(255,75,18,.35)">' +
        '<b style="font-size:13px;display:block;margin-bottom:4px">' + pending.length + ' شركة مستنية موافقتك</b>' +
        '<span style="font-size:11.5px;color:var(--ink2);display:block;line-height:1.7">مش قادرة تنشر فرص لحد ما توافق عليها. دوس «موافقة» جنب الشركة تحت.</span>' +
      '</div>' : '';

    return '<div class="adm-kpis">' +
      '<div class="adm-kpi"><b>' + cs.length + '</b><span>شركة</span></div>' +
      '<div class="adm-kpi"><b>' + pending.length + '</b><span>مستنية</span></div>' +
      '<div class="adm-kpi"><b>' + Object.keys(subOf).length + '</b><span>مشتركة</span></div>' +
      '</div>' + pendingBox +
      '<div class="sec"><h3>الشركات</h3><span class="link">' + cs.length + '</span></div>' +
      '<button class="btn" data-adm-newco="1" style="margin:2px 0 10px">+ أضف شركة</button>' +
      '<div class="card" style="padding:2px 0">' + list + '</div>' +
      '<p class="hint" style="margin-top:10px">إيقاف شركة بيقفل فرصها المفتوحة كمان. ولما ترجّعها، الفرص تفضل مقفولة لحد ما تفتحها من شاشة الفرص.</p>';
  }

  /* موافقة الأدمن على شركة جديدة */
  ADM.approveCo = async function (id) {
    try {
      var r = await API.sb().from('companies').update({ approved: true }).eq('id', id);
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('accounts');
      toast('الشركة اتوافق عليها · بقت تقدر تنشر');
    } catch (e) { toast(e.message); }
  };

  /* شركات مستنية موافقة صاحب التطبيق — باينة فوق شاشة الحسابات على طول */
  function pendingCompanies() {
    var cs = (ADM.d.companies || []).filter(function (c) { return c.approved === false; });
    if (!cs.length) return '';
    var owner = {};
    (ADM.d.profiles || []).forEach(function (p) { owner[p.id] = p; });
    var rows = cs.map(function (c) {
      var own = c.owner_id ? owner[c.owner_id] : null;
      var day = String(c.created_at || '').slice(0, 10);
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(c.name) + '</b>' +
        '<span>' + (own ? esc(own.name) : 'مفيش حساب مرتبط') +
        ' · ' + esc(c.phone || (own && own.phone) || 'مفيش رقم') +
        ' · ' + esc(c.district || 'من غير منطقة') +
        (day ? ' · اتسجلت ' + arDate(day) : '') + '</span></div>' +
        '<button class="adm-btn go" data-adm-approve="' + c.id + '">موافقة</button></div>';
    }).join('');
    return '<div class="sec"><h3>مستنية موافقتك</h3><span class="link">' + cs.length + '</span></div>' +
      '<div class="card" style="padding:2px 0;border:1px solid rgba(255,75,18,.35)">' + rows + '</div>' +
      '<p class="hint" style="margin:6px 2px 12px">دوس «موافقة» عشان الشركة تقدر تنشر فرصها ومنشوراتها. لحد ساعتها مش هتقدر تنشر حاجة.</p>';
  }

  function accounts() {
    var body = pendingCompanies() + '<div class="adm-nav" style="margin-bottom:8px">' +
      '<a href="#/admin/accounts" data-adm-tab="users" class="' + (ADM.tab === 'users' ? 'on' : '') + '">الأفراد</a>' +
      '<a href="#/admin/accounts" data-adm-tab="companies" class="' + (ADM.tab === 'companies' ? 'on' : '') + '">الشركات</a>' +
      '</div>' + (ADM.tab === 'companies' ? companiesBody() : usersBody());
    shell('الحسابات', body);
  }

  /* ---------- إضافة شركة ---------- */
  ADM.newCoSheet = function () {
    var secs = (typeof SECTORS !== 'undefined' ? SECTORS : []).map(function (x) {
      return '<option value="' + esc(x) + '">';
    }).join('');
    showSheet(
      '<div class="sheeth"><b>أضف شركة</b></div>' +
      '<p class="sheetp">بتتكتب في الداتابيز على طول، وبتظهر للباحثين كشركة حقيقية مش تجريبية.</p>' +
      '<div class="field"><label>اسم الشركة</label><input class="input" id="nc-name" placeholder="مثال: APEX SYSTEMS"></div>' +
      '<div class="field"><label>المجال</label><input class="input" id="nc-sector" list="nc-sectors" placeholder="برمجة وتطبيقات">' +
        '<datalist id="nc-sectors">' + secs + '</datalist></div>' +
      '<div class="field"><label>المنطقة</label><input class="input" id="nc-area" placeholder="القاهرة"></div>' +
      '<div class="field"><label>تليفون الشركة</label><input class="input" id="nc-phone" inputmode="numeric" placeholder="01xxxxxxxxx"></div>' +
      '<div class="field"><label>نبذة (اختياري)</label><textarea class="area" id="nc-about" placeholder="سطرين عن الشركة"></textarea></div>' +
      '<button class="btn" data-adm-saveco="1" style="margin-top:12px">أضف الشركة</button>' +
      '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
    );
  };

  ADM.saveCo = async function () {
    try {
      var name = q('nc-name');
      if (!name) throw new Error('اكتب اسم الشركة');
      var r = await API.sb().from('companies').insert({
        name: name,
        sector: q('nc-sector') || null,
        district: q('nc-area') || null,
        phone: q('nc-phone').replace(/[^0-9]/g, '') || null,
        about: q('nc-about') || null,
        approved: true,
        is_demo: false
      });
      if (r.error) throw new Error(r.error.message);
      closeSheet();
      await ADM.load();
      ADM.tab = 'companies';
      ADM.paint('accounts');
      toast('الشركة اتضافت');
    } catch (e) { toast(e.message); }
  };

  /* ---------- الفرص ---------- */
  function jobs() {
    var js = ADM.d.jobs || [];
    var rows = js.map(function (j) {
      var co = (j.company && j.company.name) || 'شركة';
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(j.title) + '</b>' +
        '<span>' + esc(co) + ' · ' + esc(SHOGHLANA_AREAS.label(j.district || '', j.governorate)) + (j.pay ? ' · ' + fmt(j.pay) + ' ج.م' : '') +
        ' · ' + (j.status === 'open' ? 'مفتوحة' : 'مقفولة') + ' · ' + esc(relTime(j.created_at)) + '</span></div>' +
        (j.vip ? '<span class="adm-pill vip">VIP</span>' : '') +
        '<button class="adm-btn ' + (j.vip ? 'go' : '') + '" data-adm-vip-job="' + j.id + ':' + (j.vip ? '1' : '0') + '">' + (j.vip ? 'شيل VIP' : 'خليها VIP') + '</button>' +
        '<button class="adm-btn" data-adm-editjob="' + j.id + '">تعديل</button>' +
        '<button class="adm-btn danger" data-adm-deljob="' + j.id + '">حذف</button>' +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش فرص</span></div></div>';

    shell('الفرص', '<div class="adm-kpis">' +
      '<div class="adm-kpi"><b>' + js.length + '</b><span>فرصة</span></div>' +
      '<div class="adm-kpi"><b>' + js.filter(function (j) { return j.status === 'open'; }).length + '</b><span>مفتوحة</span></div>' +
      '<div class="adm-kpi"><b>' + js.filter(function (j) { return j.status !== 'open'; }).length + '</b><span>مقفولة</span></div>' +
      '</div><div class="sec"><h3>كل الفرص</h3><span class="link">' + js.length + '</span></div>' +
      '<div class="card" style="padding:2px 0">' + rows + '</div>');
  }

  ADM.editJob = function (id) {
    var j = (ADM.d.jobs || []).find(function (x) { return x.id === id; });
    if (!j) return;
    showSheet(
      '<div class="sheeth"><b>تعديل الفرصة</b></div>' +
      '<div class="field"><label>المسمى</label><input class="input" id="ej-title" value="' + esc(j.title) + '"></div>' +
      '<div class="field"><label>الأجر (ج.م)</label><input class="input" id="ej-pay" inputmode="numeric" value="' + (j.pay || '') + '"></div>' +
      '<div class="field"><label>المنطقة</label><input class="input" id="ej-district" value="' + esc(j.district || '') + '"></div>' +
      '<div class="field"><label>الحالة</label><div class="chips">' +
        '<span class="chip ' + (j.status === 'open' ? 'on' : '') + '" data-ej-status="open">مفتوحة</span>' +
        '<span class="chip ' + (j.status !== 'open' ? 'on' : '') + '" data-ej-status="closed">مقفولة</span>' +
      '</div></div>' +
      '<button class="btn" data-adm-savejob="' + id + '" style="margin-top:12px">حفظ التعديل</button>' +
      '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
    );
    window.__ejStatus = j.status;
    document.querySelectorAll('[data-ej-status]').forEach(function (c) {
      c.addEventListener('click', function () {
        document.querySelectorAll('[data-ej-status]').forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on');
        window.__ejStatus = c.dataset.ejStatus;
      });
    });
  };

  ADM.saveJob = async function (id) {
    try {
      var r = await API.sb().from('jobs').update({
        title: q('ej-title'), pay: num('ej-pay') || null,
        district: q('ej-district'), status: window.__ejStatus || 'open'
      }).eq('id', id);
      if (r.error) throw new Error(r.error.message);
      closeSheet();
      await ADM.load(); ADM.paint('jobs');
      toast('الفرصة اتعدّلت');
    } catch (e) { toast(e.message); }
  };

  ADM.delJob = async function (id) {
    var j = (ADM.d.jobs || []).find(function (x) { return x.id === id; });
    showSheet(
      '<div class="sheeth"><b>حذف الفرصة</b></div>' +
      '<p class="sheetp">هتتحذف «' + esc(j ? j.title : '') + '» وكل التقديمات عليها. مش هينفع ترجع.</p>' +
      '<button class="btn" data-adm-deljob-ok="' + id + '">أيوه، احذفها</button>' +
      '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
    );
  };

  ADM.delJobOk = async function (id) {
    try {
      var r = await API.sb().from('jobs').delete().eq('id', id);
      if (r.error) throw new Error(r.error.message);
      closeSheet();
      await ADM.load(); ADM.paint('jobs');
      toast('الفرصة اتحذفت');
    } catch (e) { toast(e.message); }
  };

  /* ---------- الاشتراكات والعقود ---------- */
  function subs() {
    var ss = ADM.d.subs || [];
    var cs = {};
    (ADM.d.companies || []).forEach(function (c) { cs[c.id] = c.name; });

    var subsRows = ss.map(function (s) {
      var live = s.status === 'active' && s.ends_at >= today();
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(cs[s.company_id] || 'شركة') + '</b>' +
        '<span>' + planName(s.plan) + ' · ' + fmt(s.price) + ' ج.م · ' + arDate(s.starts_at) + ' → ' + arDate(s.ends_at) + '</span></div>' +
        '<span class="adm-pill ' + (live ? 'good' : 'bad') + '">' + (live ? 'شغال' : s.status === 'pending' ? 'مستني' : 'موقوف') + '</span>' +
        (live ? '<button class="adm-btn danger" data-adm-stopsub="' + s.id + '">إيقاف</button>' : '') +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش اشتراكات</span></div></div>';

    var ctRows = (ADM.d.contracts || []).map(function (c) {
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(cs[c.company_id] || 'شركة') + '</b>' +
        '<span>' + esc(c.rep_name) + ' · ' + esc(c.rep_title) + ' · ' + planName(c.plan) + ' · ' + fmt(c.price) + ' ج.م · ' + arDate(c.signed_at) + '</span></div>' +
        '<button class="adm-btn" data-adm-printct="' + c.id + '">طباعة</button>' +
        '<button class="adm-btn danger" data-adm-delct="' + c.id + '">حذف</button>' +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش عقود</span></div></div>';

    shell('الاشتراكات والعقود',
      '<div class="adm-kpis">' +
      '<div class="adm-kpi"><b>' + ss.filter(function (s) { return s.status === 'active' && s.ends_at >= today(); }).length + '</b><span>اشتراك شغال</span></div>' +
      '<div class="adm-kpi"><b>' + (ADM.d.contracts || []).length + '</b><span>عقد</span></div>' +
      '<div class="adm-kpi"><b>' + fmt(ss.filter(function (s) { return s.status === 'active'; }).reduce(function (a, s) { return a + (s.price || 0); }, 0)) + '</b><span>ج.م</span></div>' +
      '</div>' +
      '<div class="sec"><h3>الاشتراكات</h3><span class="link">' + ss.length + '</span></div>' +
      '<button class="btn" data-adm-newsub="1" style="margin:2px 0 10px">+ فعّل اشتراك لشركة</button>' +
      '<div class="card" style="padding:2px 0">' + subsRows + '</div>' +
      '<div class="sec"><h3>العقود</h3><span class="link">' + (ADM.d.contracts || []).length + '</span></div>' +
      '<div class="card" style="padding:2px 0">' + ctRows + '</div>');
  }

  ADM.actSheet = function () {
    var cs = (ADM.d.companies || []).slice().sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    var opts = cs.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.name) + ' — ' + esc(c.district || '') + '</option>';
    }).join('');
    var plans = ['m', 'q', 'y'].map(function (code) {
      var p = (PLANS && PLANS[code]) || {};
      return '<option value="' + code + '">' + esc(p.name || code) + ' · ' + fmt(p.price || 0) + ' ج.م · ' + (p.months || 1) + ' شهر</option>';
    }).join('');
    showSheet(
      '<div class="sheeth"><b>تفعيل اشتراك</b></div>' +
      '<p class="sheetp">الاشتراك بيتكتب في الداتابيز على طول، والشركة بتشوف رقم المتقدمين والـ CV والشات.</p>' +
      '<div class="field"><label>الشركة</label><select class="input" id="ns-co">' + (opts || '<option value="">مفيش شركات</option>') + '</select></div>' +
      '<div class="field"><label>الخطة</label><select class="input" id="ns-plan">' + plans + '</select></div>' +
      '<div class="field"><label>بيبدأ من</label><input class="input" id="ns-start" type="date" value="' + today() + '"></div>' +
      '<button class="btn" data-adm-activate="1" style="margin-top:12px">فعّل الاشتراك</button>' +
      '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
    );
  };

  ADM.activate = async function () {
    try {
      var co = q('ns-co'), code = q('ns-plan'), start = q('ns-start') || today();
      if (!co) throw new Error('اختار شركة الأول');
      var p = (PLANS || {})[code] || {};
      var months = p.months || (code === 'y' ? 12 : code === 'q' ? 3 : 1);
      var d = new Date(start + 'T12:00:00');
      d.setMonth(d.getMonth() + months);
      var ends = d.toISOString().slice(0, 10);
      var coRow = (ADM.d.companies || []).filter(function (c) { return c.id === co; })[0] || {};
      var r = await API.sb().from('subscriptions').insert({
        company_id: co, plan: code, price: p.price || 0, months: months,
        starts_at: start, ends_at: ends, status: 'active',
        ref_code: coRow.ref_code || null
      });
      if (r.error) throw new Error(r.error.message);
      // لو الشركة كان ليها اشتراك شغال تاني، بنوقفه
      var old = (ADM.d.subs || []).filter(function (s) { return s.company_id === co && s.status === 'active'; });
      for (var i = 0; i < old.length; i++) {
        await API.sb().from('subscriptions').update({ status: 'cancelled' }).eq('id', old[i].id);
      }
      closeSheet();
      await ADM.load(); ADM.paint('subs');
      toast('الاشتراك اتفعّل');
    } catch (e) { toast(e.message); }
  };

  ADM.stopSub = async function (id) {
    try {
      var r = await API.sb().from('subscriptions').update({ status: 'cancelled' }).eq('id', id);
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('subs');
      toast('الاشتراك اتوقف');
    } catch (e) { toast(e.message); }
  };

  ADM.delContract = async function (id) {
    try {
      var r = await API.sb().from('contracts').delete().eq('id', id);
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('subs');
      toast('العقد اتحذف');
    } catch (e) { toast(e.message); }
  };

  ADM.printContract = async function (id) {
    var c = (ADM.d.contracts || []).find(function (x) { return x.id === id; });
    if (!c) return;
    var cs = {};
    (ADM.d.companies || []).forEach(function (x) { cs[x.id] = x; });
    var co = cs[c.company_id] || {};
    var sig = '';
    if (c.signature_path) sig = await API.signedUrl('signatures', c.signature_path);
    var w = window.open('', '_blank');
    if (!w) { toast('المتصفح منع النافذة · اسمح بالنوافذ المنبثقة'); return; }
    var M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var d = new Date(c.signed_at || Date.now());
    var when = d.getDate() + ' ' + M[d.getMonth()] + ' ' + d.getFullYear() + ' · ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>عقد اشتراك · ' + esc(co.name || '') + '</title>' +
      '<style>body{font-family:Tahoma,Arial,sans-serif;padding:34px;color:#101014;line-height:1.9;max-width:720px;margin:auto}' +
      'h1{font-size:20px;margin:0 0 4px}.muted{color:#666;font-size:12px}' +
      '.row{display:flex;justify-content:space-between;border-bottom:1px dashed #ccc;padding:9px 0;font-size:13px}' +
      '.sig{margin-top:34px;border-top:1px solid #101014;padding-top:10px;font-size:13px}' +
      '.sig img{height:80px;display:block;margin-bottom:6px}@media print{body{padding:0}}</style></head><body>' +
      '<h1>عقد اشتراك إلكتروني · شغلانة ليك</h1>' +
      '<div class="muted">APEX SYSTEMS · منصة شغلانة ليك</div>' +
      '<div class="row"><span>الشركة</span><b>' + esc(co.name || '') + '</b></div>' +
      '<div class="row"><span>المنطقة</span><b>' + esc(co.district || '—') + '</b></div>' +
      '<div class="row"><span>الباقة</span><b>' + planName(c.plan) + '</b></div>' +
      '<div class="row"><span>القيمة</span><b>' + fmt(c.price) + ' ج.م</b></div>' +
      '<div class="row"><span>المدة</span><b>' + c.months + ' شهر</b></div>' +
      '<div class="row"><span>من</span><b>' + arDate(c.starts_at) + '</b></div>' +
      '<div class="row"><span>لحد</span><b>' + arDate(c.ends_at) + '</b></div>' +
      '<div class="row"><span>الموقّع</span><b>' + esc(c.rep_name) + ' · ' + esc(c.rep_title) + '</b></div>' +
      '<div class="row"><span>وقت التوقيع</span><b>' + when + '</b></div>' +
      '<div class="sig">' + (sig ? '<img src="' + sig + '" alt="التوقيع">' : '<div class="muted">توقيع بديل — العقد ده مش موقّع رسميًا</div>') +
      '<div>' + esc(c.rep_name) + '</div><div class="muted">' + esc(c.rep_title) + ' · ' + when + '</div></div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print()},350)}<\/script>' +
      '</body></html>');
    w.document.close();
  };

  /* ---------- الإعدادات ---------- */
  /* ---------- تعميم لكل الناس ---------- */
  function broadcast() {
    var n = (ADM.d.profiles || []).length;
    shell('تعميم لكل الناس',
      '<div class="sec"><h3>رسالة واحدة للجميع</h3><span class="link">' + n + ' حساب</span></div>' +
      '<div class="card" style="padding:14px">' +
        '<div class="field" style="margin-top:0"><label>عنوان التعميم</label>' +
        '<input class="input" id="bc-title" maxlength="80" placeholder="مثال: تحديث جديد في التطبيق"></div>' +
        '<div class="field"><label>نص التعميم</label>' +
        '<textarea class="area" id="bc-body" maxlength="500" placeholder="اكتب اللي عايز تقوله لكل الناس"></textarea></div>' +
        '<div class="field"><label>لينك جوه التطبيق (اختياري)</label>' +
        '<input class="input" id="bc-link" dir="ltr" placeholder="#/board"></div>' +
        '<button class="btn" data-adm-broadcast style="margin-top:10px">ابعته لكل الناس</button>' +
        '<p class="hint" style="margin-top:8px">بيوصل في جرس الإشعارات عند كل حساب، ويتقري لما يفتح التطبيق.</p>' +
      '</div>');
  }

  function settings() {
    var plans = (ADM.d.plans || []).slice().sort(function (a, b) { return (a.months || 0) - (b.months || 0); });
    var planRows = plans.map(function (p) {
      return '<div class="card" style="padding:14px;margin-bottom:9px">' +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
        '<b style="font-size:13px;flex:1">' + esc(p.name_ar) + ' · ' + p.months + ' شهر</b>' +
        '<span class="adm-pill good">' + (p.months === 1 ? 'الأساس' : 'توفير') + '</span></div>' +
        '<div class="two" style="display:flex;gap:8px">' +
        '<input class="input" id="pl-name-' + p.code + '" value="' + esc(p.name_ar) + '" placeholder="الاسم">' +
        '<input class="input" id="pl-price-' + p.code + '" inputmode="numeric" value="' + p.price + '" placeholder="السعر">' +
        '</div>' +
        '<button class="adm-btn go" data-adm-saveplan="' + p.code + '" style="margin-top:9px;width:100%">حفظ الباقة</button>' +
        '</div>';
    }).join('');

    var s = ADM.d.settings || {};
    var gateOn = ['on', 'true', '1'].indexOf(String(s.subs_gate || 'off')) >= 0;
    var gateCard =
      '<div class="sec"><h3>تفعيل الاشتراك</h3><span class="link">' + (gateOn ? 'مفعّل' : 'مقفول') + '</span></div>' +
      '<div class="card" style="padding:14px;margin-bottom:6px">' +
        '<b style="font-size:13.5px">' + (gateOn ? 'أرقام المتقدمين مقفولة إلا للشركة المشتركة' : 'التواصل مفتوح لكل الشركات') + '</b>' +
        '<p class="hint" style="margin-top:6px">' + (gateOn
          ? 'الشركة بتشوف إن فيه متقدمين على فرصها، والرقم والواتساب بيفتحوا بس لما اشتراكها يكون ساري.'
          : 'أي شركة عندها فرصة بتشوف متقدميها وتكلمهم على واتساب على طول، من غير اشتراك.') + '</p>' +
        '<button class="adm-btn ' + (gateOn ? '' : 'go') + '" data-adm-gate="' + (gateOn ? 'off' : 'on') + '" style="margin-top:10px;width:100%">' +
          (gateOn ? 'اقفل الاشتراك · سيب التواصل مفتوح' : 'فعّل الاشتراك') + '</button>' +
      '</div>';
    shell('إعدادات التطبيق',
      gateCard +
      '<div class="sec"><h3>أسعار الباقات</h3><span class="link">ج.م</span></div>' +
      planRows +
      '<p class="hint">لما تغيّر سعر الشهري، باقي الباقات بتتحسب عنه تلقائي في الشاشة (التوفير والقديم).</p>' +
      '<div class="sec"><h3>كلام التطبيق</h3><span class="link">بيظهر للناس</span></div>' +
      '<div class="card" style="padding:14px">' +
      '<div class="field" style="margin-top:0"><label>عنوان شاشة البداية</label>' +
      '<input class="input" id="st-hero-title" value="' + esc(s.hero_title || '') + '"></div>' +
      '<div class="field"><label>الجملة اللي تحته</label>' +
      '<textarea class="area" id="st-hero-sub">' + esc(s.hero_sub || '') + '</textarea></div>' +
      '<div class="field"><label>تنبيه فوق لوحة الفرص (سيبه فاضي لو مش عايزه)</label>' +
      '<textarea class="area" id="st-notice" placeholder="مثال: النهاردة آخر يوم في عرض الاشتراك">' + esc(s.notice || '') + '</textarea></div>' +
      '<button class="btn" data-adm-savecopy style="margin-top:6px">حفظ الكلام</button>' +
      '</div>' +
      '');
  }

  ADM.subsGate = async function (on) {
    try {
      var r = await API.sb().from('app_settings').upsert({ key: 'subs_gate', value: on ? 'on' : 'off', updated_at: new Date().toISOString() });
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('settings');
      toast(on ? 'الاشتراك اتفعّل · الأرقام بتتقفل لغير المشتركين' : 'الاشتراك اتقفل · التواصل مفتوح للكل');
    } catch (e) { toast(e.message); }
  };

  ADM.demoBadges = async function (on) {
    try {
      var r = await API.sb().from('app_settings').upsert({ key: 'demo_badges', value: on ? '1' : '0', updated_at: new Date().toISOString() });
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('settings');
      toast(on ? 'شارات «مثال» اشتغلت' : 'شارات «مثال» اتقفلت');
    } catch (e) { toast(e.message); }
  };

  ADM.savePlan = async function (code) {
    try {
      var r = await API.sb().from('plans').update({
        name_ar: q('pl-name-' + code), price: num('pl-price-' + code)
      }).eq('code', code);
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('settings');
      toast('الباقة اتحدّثت');
    } catch (e) { toast(e.message); }
  };

  ADM.saveCopy = async function () {
    try {
      var sb = API.sb();
      var rows = [
        { key: 'hero_title', value: q('st-hero-title') },
        { key: 'hero_sub', value: q('st-hero-sub') },
        { key: 'notice', value: q('st-notice') }
      ];
      for (var i = 0; i < rows.length; i++) {
        var r = await sb.from('app_settings').upsert({ key: rows[i].key, value: rows[i].value, updated_at: new Date().toISOString() });
        if (r.error) throw new Error(r.error.message);
      }
      await ADM.load();
      ADM.paint('settings');
      toast('الكلام اتحدّث');
    } catch (e) { toast(e.message); }
  };

  /* ---------- المسوّقين ---------- */
  function money(n) { return fmt(Math.round(Number(n) || 0)) + ' ج.م'; }
  function markStatus(s) { return s === 'suspended' ? '<span class="adm-pill bad">موقوف</span>' : '<span class="adm-pill good">شغال</span>'; }

  function marketers() {
    var ms = ADM.d.marketers || [];
    var cs = ADM.d.commissions || [];
    var coName = {};
    (ADM.d.companies || []).forEach(function (c) { coName[c.id] = c.name; });

    var byM = {};
    cs.forEach(function (x) {
      var b = byM[x.marketer_id] || (byM[x.marketer_id] = { n: 0, owed: 0, paid: 0, companies: {} });
      b.n++;
      if (x.status === 'paid') b.paid += Number(x.amount) || 0; else b.owed += Number(x.amount) || 0;
      if (x.company_id) b.companies[x.company_id] = 1;
    });

    var totalOwed = cs.filter(function (x) { return x.status !== 'paid'; }).reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0);
    var monthKey = new Date().toISOString().slice(0, 7);
    var totalPaidMonth = cs.filter(function (x) { return x.status === 'paid' && String(x.paid_at || x.created_at || '').slice(0, 7) === monthKey; })
      .reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0);

    var rows = ms.map(function (m) {
      var b = byM[m.id] || { n: 0, owed: 0, paid: 0, companies: {} };
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(m.name) + '</b>' +
        '<span>كود ' + esc(m.code) + (m.phone ? ' · ' + esc(m.phone) : '') +
        ' · ' + m.pct_first + '% أول · ' + m.pct_renewal + '% تجديد</span>' +
        '<span>' + Object.keys(b.companies).length + ' شركة · مستحق ' + money(b.owed) + ' · مدفوع ' + money(b.paid) + '</span>' +
        (function () {
          var evs = (ADM.d.marketerEvents || []).filter(function (e) { return e.marketer_id === m.id; }).slice(0, 3);
          if (!evs.length) return '';
          return '<span style="font-size:10.5px">' + evs.map(function (e) {
            return esc(String(e.detail || e.kind)) + ' · ' + arDate(e.at);
          }).join(' — ') + '</span>';
        })() +
        '</div>' +
        markStatus(m.status) +
        '<button class="adm-btn" data-adm-mk-edit="' + m.id + '">تعديل</button>' +
        '<button class="adm-btn ' + (m.status === 'suspended' ? 'go' : 'danger') + '" data-adm-mk-toggle="' + m.id + '">' +
          (m.status === 'suspended' ? 'تفعيل' : 'إيقاف') + '</button>' +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش مسوّقين لسه</span></div></div>';

    var led = cs.slice().sort(function (a, b) { return (b.created_at || '') < (a.created_at || '') ? -1 : 1; }).map(function (x) {
      var m = ms.filter(function (y) { return y.id === x.marketer_id; })[0] || {};
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc(m.name || 'مسوّق') + ' · ' + money(x.amount) + '</b>' +
        '<span>' + (x.kind === 'renewal' ? 'تجديد' : 'أول اشتراك') + ' · ' + esc(coName[x.company_id] || 'شركة') +
        ' · ' + x.pct + '% من ' + money(x.base) + '</span></div>' +
        (x.status === 'paid' ? '<span class="adm-pill good">مدفوع</span>'
          : x.status === 'approved' ? '<span class="adm-pill">معتمد</span><button class="adm-btn go" data-adm-mk-paid="' + x.id + '">تم الدفع</button>'
          : (function () {
              var mk = ms.filter(function (y) { return y.id === x.marketer_id; })[0] || {};
              var due = x.approvable_at && new Date(x.approvable_at) > new Date();
              if (mk.status === 'suspended') return '<span class="adm-pill bad">مستني</span><span class="adm-pill">المسوّق موقوف</span>';
              if (due) return '<span class="adm-pill bad">مستني</span><span class="adm-pill">يتعمد ' + arDate(x.approvable_at) + '</span>';
              return '<span class="adm-pill bad">مستني</span><button class="adm-btn go" data-adm-mk-approve="' + x.id + '">اعتمد</button>';
            })()) +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش حركة لسه</span></div></div>';

    shell('المسوّقين',
      '<div class="adm-kpis">' +
        '<div class="adm-kpi"><b>' + ms.length + '</b><span>مسوّق</span></div>' +
        '<div class="adm-kpi"><b>' + money(totalOwed) + '</b><span>مستحق</span></div>' +
        '<div class="adm-kpi"><b>' + money(totalPaidMonth) + '</b><span>مدفوع الشهر</span></div>' +
      '</div>' +
      '<div class="sec"><h3>المسوّقين</h3><span class="link">' + ms.length + '</span></div>' +
      '<button class="btn" data-adm-mk-new="1" style="margin:2px 0 10px">+ أضف مسوّق</button>' +
      '<div class="card" style="padding:2px 0">' + rows + '</div>' +
      '<div class="sec"><h3>الحركة</h3><span class="link">' + cs.length + '</span></div>' +
      '<div class="card" style="padding:2px 0">' + led + '</div>' +
      '<p class="hint">العمولة بتتحسب لوحدها لحظة تفعيل الاشتراك، وبتفضل «مستني» لحد ما تعتمدها، ومفيش دفع غير لما تدوس «تم الدفع». المسوّق الموقوف مش بياخد عمولة على أي اشتراك جديد.</p>');
  }

  ADM.mkSheet = function (id) {
    var m = (ADM.d.marketers || []).filter(function (x) { return x.id === id; })[0] || {};
    showSheet(
      '<div class="sheeth"><b>' + (id ? 'تعديل المسوّق' : 'أضف مسوّق') + '</b></div>' +
      '<div class="field"><label>الاسم</label><input class="input" id="mk-name" value="' + esc(m.name || '') + '"></div>' +
      '<div class="field"><label>التليفون</label><input class="input" id="mk-phone" inputmode="numeric" value="' + esc(m.phone || '') + '"></div>' +
      '<div class="field"><label>الكود (بالإنجليزي، من غير مسافات)</label><input class="input" id="mk-code" value="' + esc(m.code || '') + '" placeholder="AHMED10"></div>' +
      '<div class="field"><label>عمولة أول اشتراك %</label><input class="input" id="mk-first" inputmode="numeric" value="' + (m.pct_first != null ? m.pct_first : 10) + '"></div>' +
      '<div class="field"><label>عمولة أول تجديد %</label><input class="input" id="mk-renew" inputmode="numeric" value="' + (m.pct_renewal != null ? m.pct_renewal : 5) + '"></div>' +
      '<button class="btn" data-adm-mk-save="' + (id || '0') + '" style="margin-top:12px">حفظ</button>' +
      '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
    );
  };

  ADM.mkSave = async function (id) {
    try {
      if (id === '0') id = '';
      var row = {
        name: q('mk-name'), phone: q('mk-phone').replace(/[^0-9]/g, '') || null,
        code: q('mk-code').toUpperCase().replace(/\s+/g, ''),
        pct_first: num('mk-first'), pct_renewal: num('mk-renew')
      };
      if (!row.name) throw new Error('اكتب اسم المسوّق');
      if (!row.code) throw new Error('اكتب كود');
      var r = id ? await API.sb().from('marketers').update(row).eq('id', id)
                 : await API.sb().from('marketers').insert(row);
      if (r.error) throw new Error(r.error.message);
      closeSheet();
      await ADM.load(); ADM.paint('marketers');
      toast(id ? 'المسوّق اتعدّل' : 'المسوّق اتضاف');
    } catch (e) { toast(e.message); }
  };

  ADM.mkToggle = async function (id) {
    var m = (ADM.d.marketers || []).filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    try {
      var r = await API.sb().from('marketers').update({ status: m.status === 'suspended' ? 'active' : 'suspended' }).eq('id', id);
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('marketers');
      toast(m.status === 'suspended' ? 'المسوّق اتفعّل' : 'المسوّق اتوقف');
    } catch (e) { toast(e.message); }
  };

  ADM.mkLedger = async function (id, status) {
    try {
      var patch = { status: status };
      if (status === 'approved') patch.approved_at = new Date().toISOString();
      if (status === 'paid') patch.paid_at = new Date().toISOString();
      var r = await API.sb().from('commissions').update(patch).eq('id', id);
      if (r.error) throw new Error(r.error.message);
      await ADM.load(); ADM.paint('marketers');
      toast(status === 'paid' ? 'اتسجل مدفوع' : 'العمولة اتعمدت');
    } catch (e) { toast(e.message); }
  };

  /* ---------- الرسم ---------- */
  /* ---------- المنشورات (VIP بيد الأدمن) ---------- */
  function posts() {
    var list = (ADM.d.posts || []).map(function (p) {
      return '<div class="adm-row">' +
        '<div class="who"><b>' + esc((p.body || '').slice(0, 70)) + '</b>' +
        '<span>' + esc(p.author_name || 'مستخدم') + ' · ' + esc(relTime(p.created_at)) + '</span></div>' +
        (p.vip ? '<span class="adm-pill vip">VIP</span>' : '') +
        '<button class="adm-btn ' + (p.vip ? 'go' : '') + '" data-adm-vip-post="' + p.id + ':' + (p.vip ? '1' : '0') + '">' + (p.vip ? 'شيل VIP' : 'خليها VIP') + '</button>' +
        '</div>';
    }).join('') || '<div class="adm-row"><div class="who"><span>مفيش منشورات</span></div></div>';
    shell('المنشورات', '<div class="adm-kpis"><div class="adm-kpi"><b>' + (ADM.d.posts || []).length + '</b><span>منشور</span></div>' +
      '<div class="adm-kpi"><b>' + (ADM.d.posts || []).filter(function (p) { return p.vip; }).length + '</b><span>VIP</span></div></div>' +
      '<div class="sec"><h3>كل المنشورات</h3><span class="link">' + (ADM.d.posts || []).length + '</span></div>' +
      '<div class="card" style="padding:2px 0">' + list + '</div>' +
      '<p class="adm-hint">منشور VIP بيطلع فوق المنشورات التانية وبشكل مميز، وصاحبه بيوصله إشعار.</p>');
  }

  /* ---------- ملف الحساب (قراءة بس — مش بندخل حساب حد) ---------- */
  ADM.userDetail = async function (id) {
    var p = (ADM.d.profiles || []).find(function (x) { return x.id === id; });
    document.getElementById('view').innerHTML = topbar('ملف الحساب', { back: true }) +
      '<div class="scroll"><div class="card" style="padding:20px;margin-top:12px">بجمع بيانات الحساب…</div></div>';
    var d = null, err = '';
    try { d = await API.accountDetail(id); } catch (e) { err = e.message; }
    var pr = (d && d.profile) || p || {};
    var roleAr = pr.role === 'admin' ? 'مطور' : pr.role === 'company' ? 'شركة' : 'باحث';
    var row = function (k, v) { return '<div class="adm-kv"><span>' + k + '</span><b>' + esc(String(v == null || v === '' ? '—' : v)) + '</b></div>'; };
    document.getElementById('view').innerHTML = topbar('ملف الحساب', { back: true }) +
      '<div class="scroll">' +
      '<div class="card" style="padding:16px;margin-top:12px">' +
        '<div class="adm-row" style="padding:0;border:0"><div class="who"><b>' + esc(pr.name || 'بدون اسم') + (pr.badge ? ' <span class="abadge">شارة</span>' : '') + '</b>' +
        '<span>' + esc(pr.email || '') + ' · ' + roleAr + '</span></div>' +
        (pr.suspended ? '<span class="adm-pill bad">موقوف</span>' : '<span class="adm-pill good">شغال</span>') + '</div>' +
        '<div class="adm-kvs" style="margin-top:12px">' +
          row('التليفون', pr.phone) + row('المنطقة', pr.district) + row('اتسجل', pr.created_at ? relTime(pr.created_at) : '—') +
          row('منشورات', d ? d.posts : '—') + row('فرص', d ? d.jobs : '—') + row('تقديمات', d ? d.applications : '—') +
          row('مشاهدات منشوراته', d ? d.views : '—') + row('شركاته', d && d.companies && d.companies.length ? d.companies.map(function (c) { return c.name; }).join(' · ') : '—') +
        '</div>' +
        (err ? '<p class="adm-hint">بعض الأرقام مش ظاهرة: ' + esc(err) + '</p>' : '') +
        '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">' +
          '<button class="adm-btn ' + (pr.badge ? 'go' : '') + '" data-adm-badge="' + pr.id + ':' + (pr.badge ? '1' : '0') + '">' + (pr.badge ? 'شيل الشارة' : 'امنح شارة') + '</button>' +
          (pr.role === 'admin' ? '' : '<button class="adm-btn ' + (pr.suspended ? 'go' : 'danger') + '" data-adm-user="' + pr.id + ':' + (pr.suspended ? '1' : '0') + '">' + (pr.suspended ? 'تفعيل الحساب' : 'إيقاف الحساب') + '</button>') +
          '<button class="adm-btn" data-adm-tab="people">رجوع للحسابات</button>' +
        '</div>' +
        '<p class="adm-hint">دي شاشة قراءة بس. مفيش دخول على حساب حد، والشغل كله من هنا.</p>' +
      '</div></div>';
  };

  var SCREENS = { accounts: accounts, jobs: jobs, posts: posts, broadcast: broadcast, subs: subs, settings: settings, marketers: marketers };
  ADM.paint = function (section) {
    ADM.section = section;
    if (!isAdmin()) { denied(); return; }
    SCREENS[section]();
  };

  ADM.open = async function (section) {
    ADM.section = section;
    if (!isAdmin()) { denied(); return; }
    if (ADM.ready) {
      /* بنرسم فورًا من اللي عندنا، والتحديث بييجي في الخلفية وبيرسم تاني لما يوصل */
      ADM.paint(section);
      ADM.load({ cached: true }).then(function () { if (ADM.section === section) ADM.paint(section); }).catch(function () {});
      return;
    }
    if (!ADM.ready) {
      document.getElementById('view').innerHTML = topbar('لوحة المطور', { back: true }) +
        '<div class="scroll"><div class="card" style="padding:22px;text-align:center;margin-top:12px">بجيب البيانات…</div></div>';
      try { await ADM.load(); } catch (e) {
        document.getElementById('view').innerHTML = topbar('لوحة المطور', { back: true }) +
          '<div class="scroll"><div class="card" style="padding:18px;margin-top:12px">' + esc(e.message) + '</div></div>';
        return;
      }
    }
    ADM.paint(section);
  };

  /* ---------- راوتر ---------- */
  function adminRoute() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/');
    if (parts[0] === 'admin' && parts[1] === 'user' && parts[2]) {
      ADM.section = 'accounts';
      ADM.userDetail(parts[2]);
      return true;
    }
    if (parts[0] === 'admin' && parts[1] && SCREENS[parts[1]]) {
      ADM.open(parts[1]);
      return true;
    }
    return false;
  }
  window.__routeOverride = adminRoute;

  var base = window.render;
  window.render = function () {
    if (adminRoute()) return;
    var out = base.apply(this, arguments);
    setTimeout(function () {
      if (ADM.ready) ADM.applyToApp();
      ownerMark();
    }, 30);
    return out;
  };

  /* ---------- الأدمن بيهبط على اللوحة، وبيتنقل لواجهة الباحث براحته ---------- */
  var landed = false;
  ADM.toSeeker = function () {
    landed = true;
    location.hash = '#/board';
    render();
  };
  ADM.toPanel = function () {
    location.hash = '#/admin/accounts';
    render();
  };

  function ownerMark() {
    if (!isAdmin()) return;
    var tb = document.querySelector('#view .topbar');
    if (tb && !tb.querySelector('[data-adm-open]') && !(location.hash || '').match(/^#\/admin/)) {
      var b = document.createElement('button');
      b.className = 'iconbtn';
      b.setAttribute('data-adm-open', '1');
      b.setAttribute('aria-label', 'لوحة المطور');
      b.setAttribute('title', 'لوحة المطور');
      b.style.cssText = 'font-size:11px;font-weight:700;width:auto;padding:0 10px;color:var(--accent)';
      b.textContent = 'المطور';
      var back = tb.querySelector('[data-back]');
      if (back && back.parentNode === tb) tb.insertBefore(b, back.nextSibling);
      else tb.appendChild(b);
    }
    if (!landed) {
      landed = true;
      ADM.toPanel();
    }
  }

  // شبكة أمان: لو الهوك اللي في ui.js اتمسح بأي تعديل، الأدمن يفضل شغال
  window.addEventListener('hashchange', function () {
    if (window.__routeOverride !== adminRoute) setTimeout(adminRoute, 0);
  });

  ADM.injectNav = function () {
    var sc = document.querySelector('#view .scroll');
    if (!sc || sc.querySelector('.adm-nav')) return;
    if (!isAdmin()) return;
    var nav = document.createElement('div');
    nav.className = 'adm-nav';
    nav.innerHTML = NAV.map(function (n) {
      return '<a href="#/admin/' + n[0] + '">' + n[1] + '</a>';
    }).join('');
    sc.insertBefore(nav, sc.firstChild);
  };

  /* ---------- أحداث ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-adm-user],[data-adm-co],[data-adm-tab],[data-adm-editjob],[data-adm-deljob],[data-adm-deljob-ok],[data-adm-savejob],[data-adm-mk-new],[data-adm-mk-edit],[data-adm-mk-save],[data-adm-mk-toggle],[data-adm-mk-approve],[data-adm-mk-paid],[data-adm-newco],[data-adm-saveco],[data-adm-newsub],[data-adm-activate],[data-adm-seeker],[data-adm-open],[data-adm-stopsub],[data-adm-delct],[data-adm-printct],[data-adm-saveplan],[data-adm-savecopy],[data-adm-broadcast],[data-adm-demobadges],[data-adm-approve],[data-adm-gate],[data-adm-badge],[data-adm-user-open],[data-adm-vip-post],[data-adm-vip-job]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();

    if (t.dataset.admTab) { ADM.tab = t.dataset.admTab; ADM.paint('accounts'); return; }

    if (t.dataset.admBadge) {
      var bd = t.dataset.admBadge.split(':');
      var onB = bd[1] !== '1';
      API.setBadge(bd[0], onB).then(function () {
        return ADM.load();
      }).then(function () {
        if ((location.hash || '').indexOf('/admin/user/') > -1) { ADM.userDetail(bd[0]); }
        else { ADM.paint(ADM.section || 'accounts'); }
        toast(onB ? 'الشارة اتمنحت' : 'الشارة اتشالت');
      }).catch(function (e) { toast(e.message); });
      return;
    }
    if (t.dataset.admUserOpen) { location.hash = '#/admin/user/' + t.dataset.admUserOpen; ADM.userDetail(t.dataset.admUserOpen); return; }
    if (t.dataset.admVipPost) {
      var vp = t.dataset.admVipPost.split(':');
      var onP = vp[1] !== '1';
      API.setPostVip(vp[0], onP).then(function () { return ADM.load(); }).then(function () {
        ADM.paint('posts'); toast(onP ? 'المنشور بقى VIP' : 'VIP اتشال');
      }).catch(function (e) { toast(e.message); });
      return;
    }
    if (t.dataset.admVipJob) {
      var vj = t.dataset.admVipJob.split(':');
      var onJ = vj[1] !== '1';
      API.setJobVip(vj[0], onJ).then(function () { return ADM.load(); }).then(function () {
        ADM.paint('jobs'); toast(onJ ? 'الفرصة بقت VIP' : 'VIP اتشال');
      }).catch(function (e) { toast(e.message); });
      return;
    }
    if (t.dataset.admUser) {
      var u = t.dataset.admUser.split(':');
      var next = u[1] !== '1';
      API.sb().from('profiles').update({ suspended: next }).eq('id', u[0]).then(function (r) {
        if (r.error) return toast(r.error.message);
        ADM.load().then(function () { ADM.paint('accounts'); toast(next ? 'الحساب اتوقف' : 'الحساب اتفعّل'); });
      });
      return;
    }

    if (t.dataset.admApprove) { ADM.approveCo(t.dataset.admApprove); return; }

    if (t.dataset.admCo) {
      var c = t.dataset.admCo.split(':');
      var on = c[1] !== '1';
      (async function () {
        var sb = API.sb();
        var r1 = await sb.from('companies').update({ suspended: on }).eq('id', c[0]);
        if (r1.error) return toast(r1.error.message);
        if (on) await sb.from('jobs').update({ status: 'closed' }).eq('company_id', c[0]).eq('status', 'open');
        await ADM.load(); ADM.paint('accounts');
        toast(on ? 'الشركة اتوقفت وفرصها اتقفلت' : 'الشركة اتفعّلت');
      })();
      return;
    }

    if (t.dataset.admEditjob) { ADM.editJob(t.dataset.admEditjob); return; }
    if (t.dataset.admDeljob) { ADM.delJob(t.dataset.admDeljob); return; }
    if (t.dataset.admDeljobOk) { ADM.delJobOk(t.dataset.admDeljobOk); return; }
    if (t.dataset.admSavejob) { ADM.saveJob(t.dataset.admSavejob); return; }
    if (t.dataset.admSeeker) { ADM.toSeeker(); return; }
    if (t.dataset.admOpen) { ADM.toPanel(); return; }
    if (t.dataset.admMkNew) { ADM.mkSheet(''); return; }
    if (t.dataset.admMkEdit) { ADM.mkSheet(t.dataset.admMkEdit); return; }
    if (t.dataset.admMkSave) { ADM.mkSave(t.dataset.admMkSave); return; }
    if (t.dataset.admMkToggle) { ADM.mkToggle(t.dataset.admMkToggle); return; }
    if (t.dataset.admMkApprove) { ADM.mkLedger(t.dataset.admMkApprove, 'approved'); return; }
    if (t.dataset.admMkPaid) { ADM.mkLedger(t.dataset.admMkPaid, 'paid'); return; }
    if (t.dataset.admNewco) { ADM.newCoSheet(); return; }
    if (t.dataset.admSaveco) { ADM.saveCo(); return; }
    if (t.dataset.admNewsub) { ADM.actSheet(); return; }
    if (t.dataset.admActivate) { ADM.activate(); return; }
    if (t.dataset.admStopsub) { ADM.stopSub(t.dataset.admStopsub); return; }
    if (t.dataset.admDelct) { ADM.delContract(t.dataset.admDelct); return; }
    if (t.dataset.admPrintct) { ADM.printContract(t.dataset.admPrintct); return; }
    if (t.dataset.admSaveplan) { ADM.savePlan(t.dataset.admSaveplan); return; }
    if (t.hasAttribute('data-adm-savecopy')) { ADM.saveCopy(); return; }
    if (t.hasAttribute('data-adm-gate')) { ADM.subsGate(t.getAttribute('data-adm-gate') === 'on'); return; }
    if (t.dataset.admDemobadges) { ADM.demoBadges(t.dataset.admDemobadges === '1'); return; }
    if (t.hasAttribute('data-adm-broadcast')) { ADM.broadcast(); return; }
  }, true);

  /* ---------- إرسال التعميم ---------- */
  ADM.broadcast = async function () {
    var title = ((document.getElementById('bc-title') || {}).value || '').trim();
    var body = ((document.getElementById('bc-body') || {}).value || '').trim();
    var link = ((document.getElementById('bc-link') || {}).value || '').trim() || null;
    if (!title) { toast('اكتب عنوان التعميم'); return; }
    if (!body) { toast('اكتب نص التعميم'); return; }
    var n = (ADM.d.profiles || []).length;
    if (!confirm('هيتابع لـ' + n + ' حساب. تأكد إن الكلام نهائي؟')) return;
    var btn = document.querySelector('[data-adm-broadcast]');
    if (btn) { btn.disabled = true; btn.textContent = 'بيبعت…'; }
    try {
      var sent = await API.broadcast(title, body, link);
      toast('التعميم اتبعت لـ' + sent + ' حساب');
      var t = document.getElementById('bc-title'), b = document.getElementById('bc-body'), l = document.getElementById('bc-link');
      if (t) t.value = ''; if (b) b.value = ''; if (l) l.value = '';
    } catch (e) {
      toast('التعميم مبعوتش: ' + (e && e.message || e));
    }
    if (btn) { btn.disabled = false; btn.textContent = 'ابعته لكل الناس'; }
  };

  /* ---------- تحميل خفيف بعد الدخول ---------- */
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if (window.state && state.user && state.user.role === 'admin' && !ADM.ready) {
      clearInterval(iv);
      ADM.load().catch(function () {});
    }
    if (tries > 40) clearInterval(iv);
  }, 500);

  window.__themePlace = function () { if (window.SHOGHLANA_THEME) SHOGHLANA_THEME.place(); };
})();
