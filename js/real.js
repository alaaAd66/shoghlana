/* ============================================================
   شغلانة ليك · الربط الحقيقي
   الملف ده بيخلي شاشات التطبيق تقرا وتكتب في Supabase.
   الشكل والتصميم زي ما هو — اللي بيتغير هو مصدر البيانات.
   ============================================================ */

var SH = {
  me: null,          // {session, profile, company, sub, contracts}
  jobs: [],          // صفوف الفرص من قاعدة البيانات
  applicants: [],    // نتيجة دالة المتقدمين للفرصة المفتوحة
  jobId: null,
  threads: [],
  admin: null,
  invites: 0,
  contracts: [],     // عقود الشركة أو كل العقود للأدمن
  notifs: { rows: [], unread: 0 },   // إشعارات المستخدم الحالي
  busy: false
};

/* ---------------- نفض بيانات العرض التجريبية ----------------
   التطبيق الحقيقي مش بيعرض أي فرصة أو شركة مش موجودة في قاعدة البيانات. */
try {
  JOBS.length = 0; POSTS.length = 0; THREADS.length = 0;
  APPLICANTS.length = 0; state.jobs = []; state.applied = {};
  state.posts = POSTS;
  CERTS.length = 0; GIGS.length = 0; SAVED.length = 0;
  Object.keys(COMPANIES).forEach(function (k) { delete COMPANIES[k]; });
  Object.keys(MSGS).forEach(function (k) { delete MSGS[k]; });
  Object.keys(PEOPLE).forEach(function (k) { delete PEOPLE[k]; });
  Object.keys(VIP_COS).forEach(function (k) { delete VIP_COS[k]; });
} catch (e) {}

/* ---------------- أدوات صغيرة ---------------- */
function siteBase() {
  return (location.origin + location.pathname).replace(/index\.html$/, '').replace(/\/$/, '');
}
function myCode() {
  return (state.user && state.user.invite_code) || '';
}
/* لينك الدعوة الحقيقي: بيفتح التطبيق وبيملا كود الدعوة لوحده */
function vipLink() {
  return siteBase() + '/?ref=' + encodeURIComponent(myCode());
}

function slugify(s) {
  return String(s || '').trim().replace(/\s+/g, '-');
}
function relTime(iso) {
  const t = new Date(iso).getTime();
  if (!t) return 'النهاردة';
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return 'الآن';
  if (m < 60) return 'من ' + m + ' دقيقة';
  const h = Math.round(m / 60);
  if (h < 24) return 'من ' + h + ' ساعة';
  const d = Math.round(h / 24);
  if (d === 1) return 'أمس';
  if (d < 30) return 'من ' + d + ' يوم';
  return 'من ' + Math.round(d / 30) + ' شهر';
}
function planByCode(c) { return (typeof PLANS !== 'undefined' && PLANS[c]) ? PLANS[c] : null; }
function todayISO() { return new Date().toISOString().slice(0, 10); }

/* ---------------- التحميل ---------------- */
const PAGE_SIZE = 25;

/* فلتر البورد اللي بيتنفذ على السيرفر */
function boardFilters() {
  const f = state.filters || {};
  return { gov: f.gov, sector: f.sector, area: f.area, type: f.type };
}

/* صف فرصة واحد → شكل البورد */
function addJobRow(j) {
  const c = j.company || {};
  const key = slugify(c.name || 'شركة');
  COMPANIES[key] = {
    id: c.id, n: c.name || 'شركة', cat: c.sector || j.sector || '',
    area: c.district || j.district || '', about: c.about || '',
    rate: null, reviews: 0, vip: !!c.vip, demo: !!c.is_demo, owner: c.owner_id || null
  };
  if (c.vip) VIP_COS[key] = true;
  const per = j.pay_period || 'شهري';
  const raw = Number(String(j.pay || '').replace(/[^0-9.]/g, '')) || 0;
  const mth = raw ? (per === 'يومي' || per === 'بالحصة' ? raw * 26 : raw) : 0;
  JOBS.push({
    id: j.id, co: key, t: j.title, b: c.name || 'شركة',
    cat: j.sector || '', area: j.district || '', zone: j.district || '',
    gov: j.governorate || c.governorate || null, demo: !!c.is_demo, vip: !!j.vip,
    pay: j.pay ? String(j.pay) : '', pay2: '', mth: mth,
    unit: 'ج.م / ' + (per === 'يومي' ? 'يوم' : per === 'بالحصة' ? 'حصة' : 'شهر'),
    period: per, mode: j.type || 'دوام كامل',
    posted: relTime(j.created_at), apps: null, rate: null, reviews: 0,
    shift: j.type === 'ورديات' ? 'ورديات' : '', start: '',
    desc: j.descr || '', reqs: j.reqs || [], slots: j.slots || 1,
    __full: j.descr !== undefined && j.reqs !== undefined,
    created_at: j.created_at
  });
}

/* فلتر/بحث اتغير → نرجع نجيب من السيرفر بدل ما نفلتر اللي محمّل بس */
SH.refetchBoard = function () {
  clearTimeout(SH._rfT);
  SH._rfT = setTimeout(function () {
    if (!SH.jobsLoaded) return;
    loadJobs().then(function () { if (typeof render === 'function') render(); }).catch(function () {});
  }, 320);
};

/* أول صفحة */
async function loadJobs() {
  const page = await API.jobs({ from: 0, size: PAGE_SIZE, filters: boardFilters(), q: state.q });
  Object.keys(COMPANIES).forEach(k => { delete COMPANIES[k]; });
  JOBS.length = 0;
  page.rows.forEach(addJobRow);
  SH.totalJobs = page.total;
  SH.jobsLoaded = true;
  /* البحث نفسه اتعمل على السيرفر (عنوان/شركة/وصف/نوع) — البورد مش بيجيب الوصف
     مع القايمة الخفيفة، فمش نفلتر بكلمة البحث تاني محليًا ونضيّع نتايج صح */
  SH.searchActive = !!String(state.q||'').trim();
  state.jobs = JOBS.slice();
  return page;
}

/* الصفحة اللي بعدها */
async function loadMoreJobs() {
  const page = await API.jobs({ from: JOBS.length, size: PAGE_SIZE, filters: boardFilters(), q: state.q });
  page.rows.forEach(addJobRow);
  SH.totalJobs = page.total;
  state.jobs = JOBS.slice();
  if (typeof render === 'function') render();
}


/* الوظيفة اللي الزائر كان بيقدّم عليها — بنرجّعه لها بعد ما يعمل حساب */
function takePendingJob() {
  let id = state.pendingJob || null;
  try {
    if (!id) id = localStorage.getItem('pending-job');
    localStorage.removeItem('pending-job');
  } catch (e) {}
  state.pendingJob = null;
  return id || null;
}

/* الزائر اللي كان بيقدّم: بعد الحساب/الدخول بنقدّم على طول — من غير أي خطوة زيادة */
async function applyPendingJob() {
  const pj = takePendingJob();
  if (!pj) return null;
  try {
    await API.apply(pj, null);
    state.applied[pj] = true;
  } catch (e) {
    const msg = (e && e.message) || '';
    if (/duplicate|unique/i.test(msg)) state.applied[pj] = true;
    else if ((e && e.demo) || /demo_job|وظيفة مثال/i.test(msg)) { try { demoApplyNotice(); } catch (err) {} }
  }
  return pj;
}

/* تحميل واحد بس في نفس الوقت، ومش بنعيده لو لسه حاصل قبل ٤ ثواني */
let _loadAllP = null, _loadAllAt = 0;
async function loadAll(opts) {
  const force = !!(opts && opts.force);
  if (_loadAllP) return _loadAllP;
  if (!force && (Date.now() - _loadAllAt) < 4000) return;
  _loadAllP = _loadAllInner(opts).then(function (v) { _loadAllAt = Date.now(); _loadAllP = null; return v; },
                                         function (e) { _loadAllP = null; throw e; });
  return _loadAllP;
}
async function _loadAllInner(opts) {
  const me = await API.me();
  SH.me = me;
  if (!me) {
    /* زائر: مفيش حساب، بس البورد بيفتح — بنجيب الوظايف بس */
    state.user = null;
    if (!(opts && opts.skipJobs)) { try { await loadJobs(); } catch (e) {} }
    return;
  }

  const p = me.profile, co = me.company;
  state.user = {
    signed: true, id: p.id, role: p.role, name: p.name, email: p.email,
    phone: p.phone, district: p.district, headline: p.headline, about: p.about,
    skills: p.skills || [], cv_path: p.cv_path, photo_path: p.photo_path,
    invite_code: p.invite_code, invited_by: p.invited_by,
    vip: !!p.vip, company: co ? co.name : null, company_id: co ? co.id : null,
    approved: !!(co && co.owner_id && co.approved !== false), cat: co ? co.sector : null,
    sub: me.sub ? {
      plan: me.sub.plan, name: (planByCode(me.sub.plan) || {}).name || me.sub.plan,
      months: me.sub.months, price: me.sub.price, until: me.sub.ends_at,
      method: 'whatsapp'
    } : null
  };
  if (p.district) { state.area = p.district; }
  /* كل اللي تحت مستقل عن بعضه — بنجيبه مع بعض.
     قبل كده كان ورا بعض: ٦ طلبات × ~٣٠٠مم = البوت كان بياخد ٣ ثواني قبل ما البورد يبان. */
  if (opts && opts.skipJobs) SH.jobsLoaded = false;
  await Promise.all([
    (opts && opts.skipJobs) ? Promise.resolve() : loadJobs().catch(function () {}),
    API.myPostCount().then(function (n) { SH.myPosts = n; }).catch(function () { SH.myPosts = 0; }),
    API.myPostViewRows().then(function (vr) {
      SH.viewCount = {};
      (vr || []).forEach(function (v) { SH.viewCount[v.post_id] = (SH.viewCount[v.post_id] || 0) + 1; });
    }).catch(function () { SH.viewCount = {}; }),
    loadNotifs().catch(function () {}),
    API.badgedIds().then(function (bs) {
      SH.badged = {};
      (bs || []).forEach(function (r) { SH.badged[r.id] = 1; });
    }).catch(function () { SH.badged = {}; })
  ]);
  state.sort = state.area ? 'الأقرب' : state.sort;

  // بروفايلي كشخص (p1) — كل حاجة من قاعدة البيانات، واللي لسه مش متسجل بيفضل فاضي
  PEOPLE.p1 = {
    name: p.name || '', age: null, head: p.headline || '',
    area: p.district || '', rating: null, reviews: 0,
    skills: p.skills || [], exp: [],
    stats: [],
    link: siteBase() + '/#/person/' + (p.invite_code || ''), phone: p.phone || '', tone: 0,
    photo: p.photo_path || null
  };

  /* الشارات بقت بتتجاب مع باقي الطلبات فوق */
  if (!SH.badged) SH.badged = {};

  // منشورات المجتمع
  const posts = await API.posts();
  POSTS.length = 0;
  posts.forEach(x => POSTS.push({
    id: x.id, author_id: x.author_id || null, who: x.author_name || 'مستخدم', area: x.district || 'القاهرة',
    time: relTime(x.created_at), body: x.body, likes: 0, comments: 0, tone: 0,
    vip: !!x.vip, badge: !!(x.author && x.author.badge)
  }));

  // تقديماتي
  try {
    const apps = await API.myApplications();
    apps.forEach(a => { if (a.job) state.applied[a.job.id] = true; });
    SH.myApps = apps;
  } catch (e) { SH.myApps = []; }
  if (PEOPLE.p1) PEOPLE.p1.stats = [[String((SH.myApps || []).length), 'تقديم']];

  // لوحة الأدمن
  state.adminOk = (p.role === 'admin');

  // عدّاد الدعوات
  SH.invites = await API.inviteCount(p.invite_code);

  // عقودي (شركة) أو كل العقود (أدمن)
  if (p.role === 'company' && co) SH.contracts = await API.contracts(co.id);
  if (p.role === 'admin') SH.contracts = await API.adminContracts();

  // لوحة الأدمن
  if (p.role === 'admin') SH.admin = await API.adminOverview();

  // الرسايل
  try {
    const th = await API.threads();
    SH.threads = th;
    THREADS.length = 0;
    th.forEach(t => THREADS.push({
      id: t.id, biz: (t.company || {}).name || 'شركة',
      job: ((t.job || {}).title || 'فرصة') + ' · ' + ((t.job || {}).district || ''),
      last: 'افتح المحادثة', time: relTime(t.created_at), unread: 0
    }));
  } catch (e) { /* المستخدم مش طرف في أي محادثة */ }
}

/* ---------------- الأوفررايدز: قراءة ---------------- */
/* شغل النهاردة في البروتوتيب كان بيانات عرض. في الحقيقي بييجي من الفرص اللي
   الشركات نشرتها النهاردة، ولو مفيش مفيش. */
function todayGigs() {
  return JOBS.filter(function (j) {
    return (j.created_at || '').slice(0, 10) === todayISO();
  });
}
function todayStrip() { return ''; }

function seedAccounts() {}
function seedContracts() {}
function accounts() { return []; }
function saveAccounts() {}

function isSub() {
  const s = (state.user || {}).sub;
  if (!s || !s.until) return false;
  return s.until >= todayISO();
}
function personPhone(key) {
  const p = PEOPLE[key] || {};
  return p.phone || (state.user && state.user.phone) || '';
}
function invCount() {
  return SH.invites || 0;
}
function isVipUser() {
  const u = state.user || {};
  return !!u.vip || invCount() >= VIP_TARGET;
}
function freeUsedFor(name) {
  return JOBS.filter(j => j.b === name).length;
}
function ctMap() {
  const out = {};
  (SH.contracts || []).forEach(c => {
    const nm = (c.company && c.company.name) || (state.user && state.user.company) || '';
    if (!nm) return;
    out[nm] = {
      co: nm, rep: c.rep_name, repTitle: c.rep_title, plan: c.plan,
      planName: (planByCode(c.plan) || {}).name || c.plan,
      price: c.price, months: c.months, start: c.starts_at, end: c.ends_at,
      at: c.signed_at, ver: c.doc_version, sig: c.signature_url || '', path: c.signature_path
    };
  });
  return out;
}
function ctSave() {}

/* لوحة APEX: بنحوّل بيانات قاعدة البيانات لشكل الشاشة */
function adminRows() {
  const A = SH.admin;
  if (!A) return [];
  const byCo = {};
  (A.subs || []).forEach(s => {
    if (s.status === 'active' && s.ends_at >= todayISO()) byCo[s.company_id] = s;
  });
  const ctByCo = {};
  (A.contracts || []).forEach(c => { ctByCo[c.company_id] = c; });
  const jobsByCo = {};
  (A.jobs || []).forEach(j => { jobsByCo[j.company_id] = (jobsByCo[j.company_id] || 0) + 1; });
  const appByCo = {};
  const jobCo = {};
  (A.jobs || []).forEach(j => { jobCo[j.id] = j.company_id; });
  (A.apps || []).forEach(a => {
    const cid = jobCo[a.job_id];
    if (cid) appByCo[cid] = (appByCo[cid] || 0) + 1;
  });

  return (A.companies || []).map((c, i) => {
    const sub = byCo[c.id];
    const ct = ctByCo[c.id];
    return {
      i: i, n: c.name, d: c.district || '', id: c.id,
      plan: sub ? sub.plan : null, until: sub ? sub.ends_at : null,
      rev: appByCo[c.id] || 0, extra: false, phone: c.phone || '',
      mail: '', person: '', approved: !!(c.owner_id && c.approved !== false), cat: c.sector || '',
      note: c.is_demo ? 'شركة تجريبية' : '', posts: jobsByCo[c.id] || 0,
      used: Math.min(FREE_POSTS, jobsByCo[c.id] || 0),
      left: Math.max(0, FREE_POSTS - (jobsByCo[c.id] || 0)),
      free: !sub,
      ct: ct ? { at: ct.signed_at, rep: ct.rep_name, repTitle: ct.rep_title,
                 plan: ct.plan, price: ct.price, sig: ct.signature_url || '', path: ct.signature_path } : null
    };
  });
}

/* ---------------- الأوفررايدز: تسجيل الدخول ---------------- */
async function doLogin() {
  const mail = String((document.getElementById('lg-mail') || {}).value || '').trim();
  const pass = String((document.getElementById('lg-pass') || {}).value || '');
  setErr('lg-mail-err', ''); setErr('lg-pass-err', '');
  fieldBad('lg-mail', false); fieldBad('lg-pass', false);
  if (!mail) { setErr('lg-mail-err', 'اكتب إيميلك'); fieldBad('lg-mail', true); return; }
  if (!mailOk(mail)) { setErr('lg-mail-err', 'الإيميل مش مظبوط'); fieldBad('lg-mail', true); return; }
  if (!pass) { setErr('lg-pass-err', 'اكتب كلمة السر'); fieldBad('lg-pass', true); return; }
  try {
    await API.signIn(mail, pass);
    await afterAuth();
    const pj = await applyPendingJob();
    location.hash = pj ? ('#/job/' + pj) : '#/board'; render();
    toast(pj && state.applied[pj] ? 'تقديمك وصل · الشركة شافت بروفايلك' : 'أهلاً بيك تاني');
  } catch (e) {
    setErr('lg-pass-err', e.message); fieldBad('lg-pass', true);
  }
}

async function doSignup() {
  /* نوع الحساب بيتاختار من أول شاشة التسجيل — مش بعد ما يعمل الحساب */
  /* جاي من «قدّم على الوظيفة»؟ يبقى هو باحث عن شغل — مش محتاج يختار دور في النص */
  const wantRole = state.signupRole || (pendingJobId() ? 'seeker' : '');
  if (!wantRole) {
    toast('اختار الأول إنت بتدور على إيه');
    const box = document.querySelector('.rolepick'); if (box) box.classList.add('warn');
    return;
  }
  const name = String((document.getElementById('su-name') || {}).value || '').trim();
  const mail = String((document.getElementById('su-mail') || {}).value || '').trim();
  const pass = String((document.getElementById('su-pass') || {}).value || '');
  const phone = String((document.getElementById('su-phone') || {}).value || '').replace(/[^0-9]/g, '');
  ['su-name', 'su-mail', 'su-pass', 'su-phone'].forEach(id => { setErr(id + '-err', ''); fieldBad(id, false); });
  let bad = false;
  if (!name) { setErr('su-name-err', 'اكتب اسمك'); fieldBad('su-name', true); bad = true; }
  if (!mail) { setErr('su-mail-err', 'اكتب إيميلك'); fieldBad('su-mail', true); bad = true; }
  else if (!mailOk(mail)) { setErr('su-mail-err', 'الإيميل مش مظبوط'); fieldBad('su-mail', true); bad = true; }
  if (pass.length < 6) { setErr('su-pass-err', 'كلمة السر 6 حروف على الأقل'); fieldBad('su-pass', true); bad = true; }
  if (phone.length < 10) { setErr('su-phone-err', 'رقم الموبايل مطلوب · الشركة بتكلمك عليه'); fieldBad('su-phone', true); bad = true; }
  if (bad) { toast('فيه بيانات ناقصة تحت'); return; }

  const params = new URLSearchParams(location.search);
  const invitedBy = params.get('ref') || params.get('invited_by') || null;
  try {
    const r = await API.signUp(mail, pass, { name: name, phone: phone, invited_by: invitedBy });
    if (!r.session) {
      toast('بعتنالك إيميل تأكيد · افتحه وبعدين ادخل');
      location.hash = '#/login'; render();
      return;
    }
    await afterAuth();
    try { localStorage.setItem('shoghlana-intent', wantRole === 'client' ? 'client' : (wantRole === 'company' ? 'company' : 'seeker')); } catch (e) {}
    /* كان بيقدّم على وظيفة قبل ما يعمل حساب؟ يقدّم على طول، مفيش خطوة بيانات في النص */
    if (wantRole !== 'company') {
      const pj = await applyPendingJob();
      if (pj) {
        location.hash = '#/job/' + pj; render();
        toast(state.applied[pj] ? 'تقديمك وصل · الشركة شافت بروفايلك' : 'حسابك اتعمل · دوس «قدّم على الوظيفة» تاني');
        return;
      }
    }
    location.hash = wantRole === 'company' ? '#/join/company' : (wantRole === 'client' ? '#/join/client' : '#/join/seeker');
    render();
    toast('حسابك اتعمل · كمّل بياناتك');
  } catch (e) {
    setErr('su-mail-err', e.message); fieldBad('su-mail', true);
  }
}

async function googleSignIn() {
  try {
    const invited = new URLSearchParams(location.search).get('ref') || null;
    await API.signInGoogle('seeker', invited);
  } catch (e) { toast(e.message); }
}

async function signOut() {
  try { await API.signOut(); } catch (e) {}
  SH.me = null; SH.jobs = []; SH.admin = null; SH.contracts = [];
  state.user = null; state.google = null; state.applied = {}; state.draftDistrict = null;
  location.hash = '#/welcome'; render();
  toast('خرجت من الحساب');
}

async function afterAuth() {
  await loadAll({ force: true });
  if (!state.user) return;
  // لو جاي من جوجل ومحتاج يكمل بياناته
  if (!state.user.district) {
    state.google = { name: state.user.name, email: state.user.email };
  }
}

/* ---------------- الأوفررايدز: خطوات التسجيل ---------------- */
async function realJoin(role) {
  const me = SH.me;
  if (!me) { toast('سجل دخول الأول'); return; }
  /* المحافظة كفاية — المدينة اختياري */
  const d = state.draftDistrict || null;
  const gov = state.draftGov || null;
  if (!d && !gov) { toast('اختار محافظتك الأول'); openLocSheet('form'); return; }
  const where = d ? SHOGHLANA_AREAS.label(d, gov) : gov;

  if (role === 'client') {
    const ph = String((document.getElementById('j-phone') || {}).value || '').replace(/[^0-9]/g, '');
    if (ph.length < 10) { toast('رقم الموبايل مطلوب'); return; }
    const want = String((document.getElementById('j-want') || {}).value || '').trim();
    if (!want) { toast('اكتب محتاج حد يعمل إيه'); return; }
    await API.updateMe({
      role: 'seeker', phone: ph, district: d, governorate: gov,
      headline: want
    });
    state.area = d || gov; state.sort = 'الأقرب';
    try { localStorage.setItem('shoghlana-intent', 'client'); } catch (e) {}
    await afterAuth();
    location.hash = '#/posts'; render();
    toast('جاهز · اكتب تفاصيل طلبك وانشره');
    return;
  }

  if (role === 'seeker') {
    const ph = String((document.getElementById('j-phone') || {}).value || '').replace(/[^0-9]/g, '');
    if (ph.length < 10) { toast('رقم الموبايل مطلوب'); return; }
    const wantIn = document.getElementById('j-want');
    const wantEl = document.querySelector('[data-pick="want"].on');
    const headline = String((wantIn && wantIn.value) || '').trim() || (wantEl && wantEl.textContent) || 'باحث عن شغل';
    await API.updateMe({
      role: 'seeker', phone: ph, district: d, governorate: gov,
      headline: headline
    });
    state.area = d || gov; state.sort = 'الأقرب';
    try { localStorage.setItem('shoghlana-intent', 'seeker'); } catch (e) {}
    await afterAuth();
    const pj = takePendingJob();
    location.hash = pj ? ('#/job/' + pj) : '#/board'; render();
    toast(pj ? 'حسابك جاهز · كمّل تقديمك' : ('حسابك جاهز · ' + where));
    return;
  }

  const co = (document.getElementById('c-name') || {}).value || '';
  if (!co.trim()) { toast('اكتب اسم الشركة'); return; }
  await API.updateMe({ role: 'company', district: d, governorate: gov });
  const exists = (SH.me && SH.me.company) || null;
  if (!exists) {
    try {
      await API.sb().from('companies').insert({
        owner_id: SH.me.profile.id, name: co.trim(), district: d, governorate: gov, phone: SH.me.profile.phone
      });
    } catch (e) { toast('مشكلة في إنشاء الشركة: ' + e.message); return; }
  }
  state.area = d;
  await afterAuth();
  location.hash = '#/biz'; render();
  toast('حساب الشركة اتعمل · انشر أول فرصة');
}

/* ---------------- الأوفررايدز: الكتابة ---------------- */
async function publishPostReal(body, type) {
  const u = state.user || {};
  /* حساب الشركة مش بينشر غير بعد موافقة الإدارة — الرسالة بتقولها صريح */
  if (u.role === 'company' && u.approved === false) {
    closeSheet(); render();
    toast('حساب الشركة لسه تحت المراجعة · مش هتقدر تنشر لحد ما نوافق عليه');
    return;
  }
  try {
    await API.addPost(body, u.district || null, u.name || '');
    await loadAll();
    closeSheet(); render();
    toast('المنشور اتنشر');
  } catch (e) { toast(e.message); }
}

function demoApplyNotice(){
  var old = document.getElementById('demo-apply-note'); if (old) old.remove();
  var d = document.createElement('div');
  d.id = 'demo-apply-note';
  d.setAttribute('role','dialog');
  d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(10,10,13,.55);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl';
  d.innerHTML = '<div style="background:#FFF3EE;color:#101014;border-radius:20px;padding:20px;max-width:420px;width:100%;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)">'+
    '<div style="font-size:12px;font-weight:800;color:#FF4B12;letter-spacing:.5px;margin-bottom:8px">فرصة مثال</div>'+
    '<b style="display:block;font-size:18px;line-height:1.5;margin-bottom:8px">الوظيفة دي مثال، مش فرصة حقيقية</b>'+
    '<p style="font-size:13.5px;line-height:1.9;margin:0 0 16px;color:#3a3a42">الفرصة دي منشورة كمثال عشان تشوف شكل التطبيق. مش هينفع تقدّم عليها، ومش هيوصلك رد، ومش بيتعمل عليها شات. الفرص الحقيقية مش عليها شارة «مثال».</p>'+
    '<button type="button" id="demo-apply-real" style="width:100%;background:#FF4B12;color:#fff;border:0;border-radius:14px;padding:14px;font-size:15px;font-weight:800;font-family:inherit;cursor:pointer">شوف الفرص الحقيقية</button>'+
    '<button type="button" id="demo-apply-close" style="width:100%;background:transparent;color:#101014;border:0;padding:12px;font-size:13.5px;font-weight:700;font-family:inherit;cursor:pointer">تمام</button>'+
    '</div>';
  document.body.appendChild(d);
  d.querySelector('#demo-apply-close').onclick = function(){ d.remove(); };
  d.querySelector('#demo-apply-real').onclick = function(){ d.remove(); location.hash = '#/jobs'; try { render(); } catch(e){} };
}
try { window.__demoApplyNotice = demoApplyNotice; } catch(e){}

async function applyToJob(jobId) {
  if (!state.user) { location.hash = '#/welcome'; render(); return; }
  try {
    await API.apply(jobId, null);
    state.applied[jobId] = true;
    render();
    toast('تقديمك وصل · الشركة شافت بروفايلك');
  } catch (e) {
    if ((e && e.demo) || /demo_job|وظيفة مثال/i.test((e && e.message) || '')) { demoApplyNotice(); return; }
    if (/duplicate|unique/i.test(e.message)) { state.applied[jobId] = true; render(); toast('انت قدّمت على الفرصة دي قبل كده'); }
    else toast(e.message);
  }
}

async function publishJob() {
  const u = state.user || {};
  if (!SH.me || !SH.me.company) { toast('مفيش شركة على حسابك'); return; }
  if (SH.me.company.approved === false) { toast('شركتك لسه مستنية موافقة الإدارة · أول ما تتوافق هتقدر تنشر'); return; }
  const title = String((document.getElementById('f-title') || {}).value || '').trim();
  const pay = String((document.getElementById('f-pay') || {}).value || '').replace(/[^0-9]/g, '');
  const desc = String((document.getElementById('f-desc') || {}).value || '').trim();
  const cat = (document.querySelector('[data-pick="cat"].on') || {}).textContent || 'مطاعم وكافيهات';
  const area = state.draftDistrict || u.district || 'وسط البلد';
  const gov = state.draftGov || SHOGHLANA_AREAS.govOfDistrict(area) || null;
  const mode = (document.querySelector('[data-pick="mode"].on') || {}).textContent || 'دوام كامل';
  if (title.length < 3) { toast('اكتب المسمى الوظيفي'); return; }
  if (desc.length < 10) { toast('اكتب وصف بسيط للفرصة'); return; }
  try {
    await API.postJob({
      company_id: SH.me.company.id, title: title, sector: cat, district: area, governorate: gov,
      pay: pay ? Number(pay) : null, pay_period: 'شهري', type: mode,
      descr: desc, reqs: [], slots: 1
    });
    await loadAll();
    location.hash = '#/me'; render();
    toast('الفرصة اتنشرت');
  } catch (e) { toast(e.message); }
}

async function signContractReal() {
  const t = document.querySelector('[data-ct-tick]');
  const nmEl = document.getElementById('ct-name');
  const ttEl = document.getElementById('ct-title');
  const nm = ((nmEl || {}).value || '').trim();
  const tt = ((ttEl || {}).value || '').trim();
  if (!(t && t.classList.contains('on'))) { toast('حدد الأول إنك قرأت العقد وموافق عليه'); return; }
  if (nm.length < 3) { toast('اكتب اسم اللي بيوقّع'); if (nmEl) nmEl.focus(); return; }
  if (tt.length < 2) { toast('اكتب صفته أو مسماه الوظيفي'); if (ttEl) ttEl.focus(); return; }
  if (!window.ctPadDirty) { toast('وقّع في المربع الأول · ارسم توقيعك'); return; }
  const pad = document.getElementById('ct-pad');
  let sig = '';
  try { sig = pad ? pad.toDataURL('image/png') : ''; } catch (e) { sig = ''; }
  if (!SH.me || !SH.me.company) { toast('مفيش شركة على حسابك'); return; }
  const plan = PLANS[state.payPlan || 'm'];
  try {
    const path = sig ? await API.uploadSignature(sig) : null;
    await API.signContract({
      company_id: SH.me.company.id, rep_name: nm, rep_title: tt,
      plan: plan.id, price: plan.price, months: plan.months,
      starts_at: todayISO(), ends_at: addMonths(plan.months, todayISO()),
      signature_path: path
    });
    await loadAll();
    location.hash = '#/subscribe'; render();
    toast('العقد اتوقّع باسم ' + nm + ' · تقدر تكمل الاشتراك');
  } catch (e) { toast(e.message); }
}

/* ---------------- لوحة APEX ---------------- */
async function adminAddCompanyReal() {
  const g = id => String((document.getElementById(id) || {}).value || '').trim();
  const n = g('co-name'), area = g('co-area'), person = g('co-person');
  const phone = g('co-phone').replace(/[^0-9]/g, '');
  if (!n) { toast('اكتب اسم الشركة'); return; }
  if (phone.length < 10) { toast('رقم الموبايل ناقص'); return; }
  try {
    const gov = state.addGov || SHOGHLANA_AREAS.govOfDistrict(area) || 'القاهرة';
    await API.adminAddCompany({ name: n, district: area || 'القاهرة', governorate: gov, phone: phone, sector: state.addSector || SECTORS[0] });
    SH.admin = await API.adminOverview();
    location.hash = '#/admin'; render();
    toast('الشركة اتضافت · ' + n);
  } catch (e) { toast(e.message); }
}

async function adminSetSub(i, planCode) {
  const rows = adminRows();
  const r = rows[i];
  if (!r) return;
  const p = planByCode(planCode);
  if (!p) return;
  try {
    await API.adminActivate(r.id, planCode, p.price, p.months);
    SH.admin = await API.adminOverview();
    closeSheet(); render();
    toast('الاشتراك اتفعّل · ' + r.n);
  } catch (e) { toast(e.message); }
}

async function adminStopSub(i) {
  const r = adminRows()[i];
  if (!r) return;
  try {
    await API.adminStop(r.id);
    SH.admin = await API.adminOverview();
    closeSheet(); render();
    toast('الاشتراك اتوقف · ' + r.n);
  } catch (e) { toast(e.message); }
}

/* ---------------- شاشة المتقدمين الحقيقية ---------------- */
/* واتساب برسالة جاهزة فيها اسم الفرصة والشركة */
function waLink(a) {
  const job = JOBS.find(j => j.id === SH.jobId);
  const coName = (SH.me && SH.me.company && SH.me.company.name) || 'الشركة';
  const msg = 'مرحبًا ' + (a.name || '') + '، أنا من ' + coName +
    ' بخصوص وظيفة ' + ((job && job.t) || '') + ' اللي قدّمت عليها على شغلانة ليك.' +
    ' عايزين نتكلم معاك في التفاصيل.';
  return 'https://wa.me/2' + digitsOf(a.phone) + '?text=' + encodeURIComponent(msg);
}
function scrApplicants() {
  const rows = SH.applicants || [];
  const locked = rows.length ? rows[0].locked : !accessOpen();
  const cards = rows.map(a => {
    /* قفل: الرقم مايتعرضش إلا لو السيرفر رجّعه للشركة دي (a.locked = false) */
    const full = !!a.phone && a.locked !== true;
    return '<div class="card" style="padding:14px;margin-bottom:10px">' +
      '<div style="display:flex;align-items:center;gap:11px">' + initialAvatar(a.name, '') +
        '<div style="flex:1;min-width:0"><b style="font-size:14.5px;font-weight:700">' + esc(a.name) +
          (a.vip ? vipBadge() : '') + '</b>' +
          '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px">' + esc(a.headline || 'باحث عن شغل') + '</div>' +
          '<div class="meta" style="margin-top:5px"><span>' + esc(a.district || 'القاهرة') + '</span>' +
          '<span style="color:var(--ink3)">·</span><span>' + esc(relTime(a.applied_at)) + '</span></div></div>' +
        '<span class="tag">جديد</span></div>' +
      (full
        ? '<div class="phoneline on" style="margin-top:11px">' +
            '<span class="ph" dir="ltr">' + esc(a.phone) + '</span>' +
            '<a class="phbtn" href="tel:+2' + digitsOf(a.phone) + '">' + ic('user', 13) + 'اتصل</a>' +
            '<a class="phbtn wa" href="' + waLink(a) + '" target="_blank" rel="noopener">واتساب</a>' +
          '</div>'
        : '<button class="phoneline lock" data-sub style="margin-top:11px">' +
            '<span class="ph" dir="ltr">' + esc(a.phone_masked || '••• ••• ••••') + '</span>' +
            '<span class="phcta">' + ic('lock', 12) + 'افتح الرقم</span></button>') +
      '<div style="display:flex;gap:8px;margin-top:10px">' +
        (a.cv_path
          ? '<button class="btn sm" data-cv="' + a.application_id + '" style="flex:1;height:38px">' + ic('book', 12) + 'السيرة</button>'
          : '<button class="btn sm ghost dis" style="flex:1;height:38px">' + ic('lock', 12) + 'السيرة</button>') +
        '<button class="btn sm ghost" data-toseeker="' + a.seeker_id + '" style="flex:1;height:38px">البروفايل</button>' +
      '</div></div>';
  }).join('');

  const job = JOBS.find(j => j.id === SH.jobId);
  return topbar('المتقدمين', { back: true }) +
    '<div class="scroll">' +
      '<div class="card" style="padding:12px 14px;display:flex;align-items:center;gap:10px">' +
        '<div class="tile sm">' + ic('brief', 17) + '</div>' +
        '<div style="flex:1;min-width:0"><b style="font-size:13px">' + esc(job ? job.t : 'فرصة') + '</b>' +
        '<div style="font-size:11px;color:var(--ink2);margin-top:2px">' + esc(job ? job.area : '') +
        (job ? ' · ' + esc(job.posted) : '') + '</div></div>' +
        '<span class="rate">' + ic('eye', 15) + rows.length + '</span></div>' +
      (rows.length
        ? '<div class="sec"><h3>' + rows.length + ' متقدمين</h3><span class="link">' + (locked ? 'الرقم مقفول' : 'مفتوح') + '</span></div>' + cards
        : '<div class="card" style="padding:26px;text-align:center;margin-top:12px">' +
            '<div style="font-size:14px;font-weight:700">لسه مفيش متقدمين</div>' +
            '<p style="font-size:12px;color:var(--ink2);margin-top:6px">أول ما حد يقدّم على الفرصة دي هيظهر هنا بالاسم والرقم.</p></div>') +
    '</div>';
}

/* ---------------- الرسايل الحقيقية ---------------- */
function scrThreads() {
  const rows = (SH.threads || []).map(t => {
    const nm = (t.company || {}).name || 'شركة';
    return '<a class="card thread" href="#/chat/' + t.id + '" style="display:flex;gap:11px;align-items:center;padding:13px 14px;margin-bottom:9px">' +
      '<div class="tile">' + ic('cup', 19) + '</div>' +
      '<div style="flex:1;min-width:0"><b style="font-size:13.5px">' + esc(nm) + '</b>' +
      '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px">' + esc(((t.job || {}).title || 'فرصة')) + '</div></div>' +
      '<span style="font-size:10.5px;color:var(--ink3)">' + esc(relTime(t.created_at)) + '</span></a>';
  }).join('');
  return topbar('الرسايل', { back: false }) +
    '<div class="scroll">' +
      (SH.threads.length ? rows :
        '<div class="card" style="padding:26px;text-align:center;margin-top:14px">' +
        '<div style="font-size:14px;font-weight:700">مفيش رسايل لسه</div>' +
        '<p style="font-size:12px;color:var(--ink2);margin-top:6px">أول ما تقدّم على فرصة، الشات مع الشركة يفتح هنا.</p></div>') +
    '</div>';
}

/* ---------------- لوحة APEX: الدخول بالصلاحية ---------------- */
function scrAdminLogin() {
  return topbar('APEX SYSTEMS', { back: true }) +
    '<div class="scroll">' +
      '<div class="adminlock"><div class="seal lg">' + ic('lock', 22) + '</div>' +
        '<h1 class="authh1">الصفحة دي لصاحب التطبيق</h1>' +
        '<p class="authsub">مش ظاهرة ولا مفتوحة لأي حساب عادي. الدخول هنا بحساب دوره أدمن في قاعدة البيانات.</p></div>' +
      '<div class="card" style="padding:16px;margin-top:10px">' +
        '<b style="font-size:13.5px">إزاي تبقى أدمن؟</b>' +
        '<p style="font-size:12px;color:var(--ink2);margin-top:8px;line-height:1.9">' +
        'في Supabase → SQL Editor شغّل:<br><code dir="ltr">select public.make_admin(\'إيميلك\');</code></p>' +
      '</div>' +
    '</div>';
}

/* ---------------- قاعدة البيانات لسه مش متظبطة ---------------- */
function scrNotReady() {
  return '<div class="scroll" style="padding:24px 18px">' +
    '<div style="text-align:center;margin:14px 0 18px"><img src="assets/logo-lockup.png" style="width:160px"></div>' +
    '<div class="card" style="padding:18px">' +
      '<b style="font-size:15px">حسابك اتسجل، بس قاعدة البيانات لسه فاضية</b>' +
      '<p style="font-size:12.5px;color:var(--ink2);margin-top:8px;line-height:1.9">' +
      'ملف <code dir="ltr">sql/shoghlana.sql</code> لسه ما اتشغلش على المشروع. ' +
      'افتح Supabase → SQL Editor → الصق الملف كله → Run، وبعدين اعمل تحديث للصفحة.</p>' +
    '</div></div>';
}

/* ---------------- شاشة الإعداد الناقص ---------------- */
function scrSetup() {
  return '<div class="scroll" style="padding:24px 18px">' +
    '<div style="text-align:center;margin:18px 0 22px"><img src="assets/logo-lockup.png" style="width:170px"></div>' +
    '<div class="card" style="padding:18px">' +
      '<b style="font-size:15px">التطبيق لسه مش متوصل</b>' +
      '<p style="font-size:12.5px;color:var(--ink2);margin-top:8px;line-height:1.9">' +
        'افتح ملف <code dir="ltr">js/config.js</code> وحط فيه رابط مشروع Supabase والمفتاح العام (anon). ' +
        'الخطوات كلها في ملف README بالتفصيل.</p>' +
    '</div></div>';
}

/* ---------------- الإقلاع ---------------- */
async function boot() {
  const b = document.getElementById('boot');
  try {
    if (API.configured) {
      /* إعدادات المنصة (subs_gate) لازم تكون محمّلة قبل أول رسم */
      const bothSettings = await Promise.all([
        API.appSettings().catch(function () { return {}; }),
        API.settings().catch(function () { return null; })
      ]);
      state.settings = bothSettings[0] || {};
      const st = bothSettings[1];
      if (st && st.external && st.external.google === false) document.body.classList.add('nogoogle');
      window.SH = window.SH || {}; SH.demoBadges = !(st && String(st.demo_badges) === '0');
    }
    if (!API.configured) {
      if (b) b.remove();
      document.getElementById('view').innerHTML = scrSetup();
      return;
    }
    // لو المشروع لسه مفيهوش جداول، نقولها بصراحة بدل ما الشاشة تفضل فاضية
    const sess = await API.session();
    const h0 = (location.hash || '').replace(/^#\/?/, '');
    const adminFirst = /^(admin|contract)(\/|$)/.test(h0);
    await loadAll({ skipJobs: adminFirst });
    if (sess && !state.user) {
      if (b) b.remove();
      document.getElementById('view').innerHTML = scrNotReady();
      return;
    }
    if (state.user) {
      // بعد رجوع جوجل: metadata ممكن تكون فيها role
      const meta = (SH.me.session && SH.me.session.user && SH.me.session.user.user_metadata) || {};
      if (meta.role === 'company' && SH.me.profile.role !== 'company') {
        await API.updateMe({ role: 'company' });
        await loadAll();
      }
    }
    if (b) b.remove();
    render();
    ensureRouteData();
  } catch (e) {
    if (b) b.remove();
    document.getElementById('view').innerHTML =
      '<div class="scroll" style="padding:26px 18px"><div class="card" style="padding:18px">' +
      '<b style="font-size:14px">حصلت مشكلة في الاتصال</b>' +
      '<p style="font-size:12.5px;color:var(--ink2);margin-top:8px;line-height:1.9">' + esc(e.message) + '</p>' +
      '<p style="font-size:11.5px;color:var(--ink3);margin-top:8px">اتأكد من الإعدادات في js/config.js ومن إنك شغّلت ملف الـ SQL في Supabase.</p>' +
      '</div></div>';
  }
}

/* ---------------- اعتراض الأحداث ---------------- */
document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-apply],[data-post],[data-join],[data-adm-set],[data-adm-off],[data-addco],[data-inv-demo],[data-toseeker],[data-cv],[data-ct-accept],[data-adm-appr],[data-adm-login],[data-morejobs],[data-send],[data-openchat]');
  if (el && el.hasAttribute('data-openchat')) {
    e.preventDefault(); e.stopPropagation();
    openChatForJob(el.getAttribute('data-openchat'));
    return;
  }
  if (el && el.hasAttribute('data-send')) {
    e.preventDefault(); e.stopPropagation();
    sendMessageReal();
    return;
  }
  if (el && el.hasAttribute('data-adm-login')) { e.preventDefault(); e.stopPropagation(); toast('لوحة الأدمن بتفتح بحساب أدمن بس'); return; }
  if (el && el.hasAttribute('data-morejobs')) {
    e.preventDefault(); e.stopPropagation();
    if (SH.loadingMore) return;
    SH.loadingMore = true;
    el.textContent = 'بنجيب…';
    loadMoreJobs().catch(function () { toast('مش قادر أجيب الصفحة اللي بعدها · جرب تاني'); })
      .then(function () { SH.loadingMore = false; });
    return;
  }
  if (!el) return;
  // ct-accept بيتعامل معاه ctAccept الأصلي — بس بنحوّله للنسخة الحقيقية
  if (el.hasAttribute('data-ct-accept')) {
    e.preventDefault(); e.stopPropagation();
    signContractReal();
    return;
  }
  if (el.dataset.apply) {
    e.preventDefault(); e.stopPropagation();
    if (!(state.user && state.user.signed)) {
      try { localStorage.setItem('pending-job', el.dataset.apply); } catch (err) {}
      state.pendingJob = el.dataset.apply;
      location.hash = '#/signup'; render();
      toast('اعمل حساب في دقيقة وكمّل تقديمك');
      return;
    }
    applyToJob(el.dataset.apply);
    return;
  }
  if (el.hasAttribute('data-post')) {
    e.preventDefault(); e.stopPropagation();
    publishJob();
    return;
  }
  if (el.dataset.join) {
    e.preventDefault(); e.stopPropagation();
    realJoin(el.dataset.join);
    return;
  }
  if (el.dataset.admSet) {
    e.preventDefault(); e.stopPropagation();
    const parts = String(el.dataset.admSet).split(':');
    adminSetSub(Number(parts[0]), parts[1]);
    return;
  }
  if (el.hasAttribute('data-adm-off')) {
    e.preventDefault(); e.stopPropagation();
    adminStopSub(Number(el.dataset.admOff));
    return;
  }
  if (el.hasAttribute('data-addco')) {
    e.preventDefault(); e.stopPropagation();
    adminAddCompanyReal();
    return;
  }
  if (el.hasAttribute('data-inv-demo')) {
    e.preventDefault(); e.stopPropagation();
    toast('العدّاد حقيقي · بيزيد لما حد يسجل بكودك');
    return;
  }
  if (el.dataset.toseeker) {
    e.preventDefault(); e.stopPropagation();
    toast('بروفايل المتقدم بيظهر للشركة المشتركة بس');
    return;
  }
  if (el.dataset.cv) {
    e.preventDefault(); e.stopPropagation();
    openApplicantCV(el.dataset.cv);
    return;
  }
}, true);

async function openApplicantCV(applicationId) {
  const a = (SH.applicants || []).find(x => x.application_id === applicationId);
  if (!a || !a.cv_path) { toast('السيرة متاحة بعد الاشتراك'); return; }
  const url = await API.signedUrl('cvs', a.cv_path);
  if (url) window.open(url, '_blank', 'noopener');
  else toast('مش قادر أفتح الملف · جرب تاني');
}

/* ---------------- الإشعارات ---------------- */
async function loadNotifs() {
  if (!(state.user && state.user.signed)) { SH.notifs = { rows: [], unread: 0 }; return SH.notifs; }
  try { SH.notifs = await API.notifications(60); }
  catch (e) { if (!SH.notifs) SH.notifs = { rows: [], unread: 0 }; }
  return SH.notifs;
}

/* فتح إشعار: يتعلم مقروء الأول وبعدين يمشي على اللينك بتاعه */
async function notifOpen(id) {
  const N = SH.notifs || (SH.notifs = { rows: [], unread: 0 });
  const n = (N.rows || []).find(function (x) { return x.id === id; });
  if (!n) return;
  if (!n.read) {
    n.read = true;
    N.unread = Math.max(0, (N.unread || 1) - 1);
    render();
    try { await API.readNotification(id); }
    catch (e) {
      n.read = false; N.unread = (N.unread || 0) + 1; render();
      toast('مش قادر أعلّم الإشعار كمقروء · جرب تاني');
      return;
    }
  }
  if (n.link) { location.hash = n.link; render(); }
}

async function notifReadAll() {
  const N = SH.notifs || (SH.notifs = { rows: [], unread: 0 });
  if (!(N.unread > 0)) return;
  const before = (N.rows || []).map(function (r) { return r.read; });
  (N.rows || []).forEach(function (r) { r.read = true; });
  N.unread = 0;
  render();
  try { await API.readAllNotifications(); }
  catch (e) {
    (N.rows || []).forEach(function (r, i) { r.read = before[i]; });
    N.unread = before.filter(function (x) { return !x; }).length;
    render();
    toast('مش قادر أعلّمهم كمقروءين · جرب تاني');
  }
}

/* تحديث شارة الجرس في مكانها من غير ما نعيد رسم الشاشة */
async function refreshNotifBadge() {
  await loadNotifs();
  const btn = document.querySelector('.iconbtn[data-notifs]');
  if (!btn) return;
  let b = btn.querySelector('.nbadge');
  const n = (SH.notifs && SH.notifs.unread) || 0;
  if (!n) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('span'); b.className = 'nbadge'; btn.appendChild(b); }
  b.textContent = n > 9 ? '9+' : String(n);
}

/* لما نفتح شاشة محتاجة بيانات زيادة (متقدمين / شات)، بنجيبها */
async function ensureRouteData() {
  const h = (typeof hashPath === 'function') ? hashPath() : (location.hash || '').replace(/^#\/?/, '');
  const bits = h.split('/');
  const name = bits[0] || 'board', id = bits[1];

  /* البورد محتاج الوظايف — بنجيبها أول مرة بس */
  const needsJobs = /^(board|locate|job|company|gig|posts|search|)$/.test(name);
  if (needsJobs && !SH.jobsLoaded) {
    try { await loadJobs(); render(); } catch (e) {}
  }

  /* تفاصيل الفرصة: البورد بيجيب العنوان بس، الوصف والمطلوب بييجوا هنا */
  if (name === 'job' && id) {
    const row = JOBS.find(x => x.id === id);
    if (!row || row.__full === false) {
      try {
        const full = await API.job(id);
        if (full) {
          if (row) { row.desc = full.descr || ''; row.reqs = full.reqs || []; row.slots = full.slots || 1; row.__full = true; }
          else { addJobRow(full); state.jobs = JOBS.slice(); }
          render();
        }
      } catch (e) {}
    }
  }

  if (name === 'applicants' && SH.me && SH.me.company) {
    const mine = JOBS.filter(j => j.co === slugify(SH.me.company.name));
    const jobId = SH.jobId || (mine[0] && mine[0].id);
    if (jobId) {
      SH.jobId = jobId;
      try { SH.applicants = await API.applicants(jobId); } catch (e) { SH.applicants = []; }
      render();
    }
  }

  if (name === 'chat' && id) {
    try {
      const msgs = await API.messages(id);
      MSGS[id] = msgs.length ? msgs.map(m => ({
        me: !!(SH.me && m.sender_id === SH.me.profile.id),
        t: m.body,
        time: new Date(m.created_at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
      })) : [{ me: false, t: 'مفيش رسايل لسه · اكتب أول رسالة', time: '' }];
      state.thread = id;
      render();
    } catch (e) {}
  }
  if (name === 'notifs') {
    await loadNotifs();
    render();
  } else if (name === 'board') {
    refreshNotifBadge();
  }
}

window.addEventListener('hashchange', function () { ensureRouteData(); });

document.addEventListener('DOMContentLoaded', function () { boot(); });
