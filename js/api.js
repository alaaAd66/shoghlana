/* ============================================================
   شغلانة · طبقة الاتصال بالسيرفر
   كل قراءة وكتابة في التطبيق بتعدي من هنا.
   الصفحة نفسها مش بتقرر مين يشوف رقم المتقدم — القرار في قاعدة البيانات،
   واللي راجع هنا بيعرض اللي رجع له بس.
   ============================================================ */
(function () {
  const cfg = window.SHOGHLANA_CONFIG || {};
  const url = String(cfg.SUPABASE_URL || '').trim();
  const key = String(cfg.SUPABASE_ANON_KEY || '').trim();

  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) && key.length > 40;
  let client = null;

  function sb() {
    if (!configured) throw new Error('الإعدادات ناقصة · افتح js/config.js وحط رابط المشروع والمفتاح');
    if (!client) {
      if (!window.supabase || !window.supabase.createClient) {
        throw new Error('مكتبة Supabase مش اتحمّلت · اتأكد من النت وحاول تاني');
      }
      client = window.supabase.createClient(url, key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
        global: { headers: { 'x-application-name': 'shoghlana' } }
      });
    }
    return client;
  }

  async function ok(p) {
    const r = await p;
    if (r && r.error) throw new Error(r.error.message || 'حصلت مشكلة');
    return r;
  }
  const data = async (p) => (await ok(p)).data;

  const API = {
    configured: configured,
    sb: sb,

    /* ---------- الحساب ---------- */
    async session() {
      const { data: d } = await sb().auth.getSession();
      return d.session || null;
    },
    onAuth(cb) { sb().auth.onAuthStateChange((_e, s) => cb(s)); },

    async signIn(email, password) {
      const r = await sb().auth.signInWithPassword({ email: email, password: password });
      if (r.error) throw new Error(fixAuthMsg(r.error.message));
      return r.data.session;
    },
    async signUp(email, password, meta) {
      const r = await sb().auth.signUp({
        email: email, password: password,
        options: { data: meta, emailRedirectTo: location.origin + location.pathname }
      });
      if (r.error) throw new Error(fixAuthMsg(r.error.message));
      return r.data;
    },
    async signInGoogle(role, invitedBy) {
      const q = new URLSearchParams({ role: role || 'seeker' });
      if (invitedBy) q.set('invited_by', invitedBy);
      const r = await sb().auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: location.origin + location.pathname + '?' + q.toString() }
      });
      if (r.error) throw new Error(fixAuthMsg(r.error.message));
    },
    async signOut() { await sb().auth.signOut(); },

    /* ---------- إعدادات المشروع ---------- */
    async settings() {
      try {
        const r = await fetch(url + '/auth/v1/settings', { headers: { apikey: key } });
        if (!r.ok) return null;
        return await r.json();
      } catch (e) { return null; }
    },

    /* ---------- إعدادات المنصة ---------- */
    /* جدول app_settings مقروء للكل · منه بنعرف subs_gate (مفتوح / مفروض) */
    async appSettings() {
      const rows = await data(sb().from('app_settings').select('key,value')) || [];
      const out = {};
      rows.forEach(function (r) { out[r.key] = r.value; });
      return out;
    },

    /* ---------- حسابي ---------- */
    async me() {
      const s = await API.session();
      if (!s) return null;
      /* البروفايل والشركة مالهمش علاقة ببعض في القراءة — بنجيبهم مع بعض */
      const first = await Promise.all([
        data(sb().from('profiles').select('*').eq('id', s.user.id).maybeSingle()),
        data(sb().from('companies').select('id,name,sector,district,governorate,about,vip,is_demo,owner_id,approved,created_at,ref_code').eq('owner_id', s.user.id).maybeSingle()).catch(function () { return null; })
      ]);
      const p = first[0];
      if (!p) return null;
      let company = null, sub = null, contracts = [];
      /* المطوّر (admin) ممكن يكون مالك شركة من companies.owner_id ·
         لازم الشركة تتحمّل له عشان فورم النشر يفتح */
      if (p.role === 'company' || p.role === 'admin') {
        company = first[1] || null;
        if (company) {
          /* الاشتراك والعقود مش محتاجين بعض — بنجيبهم مع بعض بدل واحد ورا التاني */
          const both = await Promise.all([
            data(sb().from('subscriptions').select('*')
              .eq('company_id', company.id).order('created_at', { ascending: false }).limit(5)).catch(function () { return []; }),
            data(sb().from('contracts').select('*')
              .eq('company_id', company.id).order('created_at', { ascending: false }).limit(5)).catch(function () { return []; })
          ]);
          const subs = both[0] || [];
          sub = subs.find(x => x.status === 'active' && x.ends_at >= today()) || null;
          contracts = both[1] || [];
        }
      }
      return { session: s, profile: p, company: company, sub: sub, contracts: contracts };
    },
    async updateMe(patch) {
      const s = await API.session();
      return data(sb().from('profiles').update(patch).eq('id', s.user.id).select().maybeSingle());
    },

    /* ---------- الفرص ---------- */
    /* الفرص · صفحات من السيرفر مع عدد حقيقي (count) بدل حد ثابت */
    async jobs(opts) {
      opts = opts || {};
      const from = Math.max(0, opts.from || 0);
      const size = Math.max(1, opts.size || 25);
      const f = opts.filters || {};
      let q = sb().from('jobs')
        .select('id,title,sector,district,governorate,pay,pay_period,type,slots,created_at,vip,company:companies(id,name,sector,district,governorate,about,vip,is_demo,owner_id)', { count: 'exact' })
        .eq('status', 'open').order('vip', { ascending: false }).order('created_at', { ascending: false })
        .range(from, from + size - 1);
      if (f.gov && f.gov !== 'الكل') q = q.eq('governorate', f.gov);
      if (f.sector && f.sector !== 'الكل') q = q.eq('sector', f.sector);
      if (f.type && f.type !== 'الكل') q = q.eq('type', f.type);
      if (f.area && f.area !== 'الكل') q = q.eq('district', f.area);
      const term = String(opts.q || '').trim();
      if (term) {
        const like = '%' + term + '%';
        let ors = 'title.ilike.' + like + ',sector.ilike.' + like + ',district.ilike.' + like +
          ',governorate.ilike.' + like + ',descr.ilike.' + like + ',type.ilike.' + like;
        const cos = await data(sb().from('companies').select('id').ilike('name', like).limit(40));
        (cos || []).forEach(c => { ors += ',company_id.eq.' + c.id; });
        q = q.or(ors);
      }
      const r = await ok(q);
      return { rows: r.data || [], total: (r.count == null ? (r.data || []).length : r.count) };
    },
    /* تفاصيل فرصة واحدة · الوصف والمطلوب بييجوا هنا بس عشان البورد يفضل خفيف */
    async job(id) {
      return data(sb().from('jobs')
        .select('id,title,sector,district,governorate,pay,pay_period,type,descr,reqs,slots,created_at,vip,company:companies(id,name,sector,district,governorate,about,vip,is_demo,owner_id)')
        .eq('id', id).maybeSingle());
    },
    async postJob(row) {
      return data(sb().from('jobs').insert(row).select().maybeSingle());
    },
    async myJobs(companyId) {
      return data(sb().from('jobs').select('*').eq('company_id', companyId)
        .order('created_at', { ascending: false })) || [];
    },
    async closeJob(id) {
      return data(sb().from('jobs').update({ status: 'closed' }).eq('id', id));
    },

    /* ---------- التقديم ---------- */
    async apply(jobId, cvFile) {
      const s = await API.session();
      if (!s) throw new Error('لازم تسجل دخول الأول');
      const j = await data(sb().from('jobs').select('id,company:companies(is_demo)').eq('id', jobId).maybeSingle());
      if (j && j.company && j.company.is_demo) { const err = new Error('demo_job'); err.demo = true; throw err; }
      if (cvFile) await API.uploadCV(cvFile);
      /* لازم التقديم يشيل مسار السيرة، وإلا الشركة مش هتقدر تفتحها */
      let cvPath = null;
      try {
        const me = await data(sb().from('profiles').select('cv_path').eq('id', s.user.id).maybeSingle());
        cvPath = (me && me.cv_path) || null;
      } catch (e) { cvPath = null; }
      try {
        return await data(sb().from('applications')
          .insert({ job_id: jobId, seeker_id: s.user.id, cv_path: cvPath })
          .select('id,job_id,seeker_id,status,created_at').maybeSingle());
      } catch (e) {
        if (/demo_job|وظيفة مثال/i.test(e && e.message || '')) { const err = new Error('demo_job'); err.demo = true; throw err; }
        throw e;
      }
    },
    async myApplications() {
      return data(sb().from('applications')
        .select('id,status,created_at,job:jobs(id,title,district,pay,pay_period,company:companies(name))')
        .order('created_at', { ascending: false })) || [];
    },
    async applicants(jobId) {
      return data(sb().rpc('job_applicants', { p_job: jobId })) || [];
    },

    /* ---------- التعميم ---------- */
    /* لو فيه RPC جاهز في الداتابيز بنستخدمه، وإلا بنبعت إشعار لكل حساب على حدة */
    async broadcast(title, body, link) {
      const s = await API.session();
      if (!s) throw new Error('لازم تسجل دخول الأول');
      const isMissing = m => /function|does not exist|schema cache|not found/i.test(String(m || ''));
      try {
        const r = await sb().rpc('admin_broadcast', { p_title: title, p_body: body, p_link: link || null });
        if (!r.error) return typeof r.data === 'number' ? r.data : 0;
        if (!isMissing(r.error.message)) throw new Error(r.error.message);
      } catch (e) {
        if (!isMissing(e.message)) throw e;
      }
      const ps = await data(sb().from('profiles').select('id')) || [];
      let sent = 0;
      for (const p of ps) {
        const r = await sb().rpc('notify', { p_user: p.id, p_kind: 'broadcast', p_title: title, p_body: body, p_link: link || null });
        if (!r.error) sent++;
      }
      return sent;
    },

    /* ---------- الملفات ---------- */
    /* مسار ثابت لكل حساب: لو رفع سيرة تانية بنفس الصيغة، الملف القديم بيتستبدل
       في مكانه — يعني أي لينك قديم بيبطل يفتح السيرة القديمة. */
    async uploadCV(file) {
      const s = await API.session();
      const rawExt = (String(file.name || '').split('.').pop() || '').toLowerCase();
      const ext = /^(pdf|jpg|jpeg|png|webp)$/.test(rawExt) ? rawExt : (file.type === 'application/pdf' ? 'pdf' : 'jpg');
      const path = s.user.id + '/cv.' + ext;
      let prev = null;
      try {
        const before = await data(sb().from('profiles').select('cv_path').eq('id', s.user.id).maybeSingle());
        prev = (before && before.cv_path) || null;
      } catch (e) { prev = null; }
      const r = await sb().storage.from('cvs').upload(path, file, { upsert: true, contentType: file.type || 'application/octet-stream' });
      if (r.error) throw new Error('رفع السيرة فشل: ' + r.error.message);
      await sb().from('profiles').update({ cv_path: path }).eq('id', s.user.id);
      /* لو الصيغة اتغيرت، الملف القديم بيتشال خلاص — مش بس بيتشاور عليه */
      if (prev && prev !== path) { try { await sb().storage.from('cvs').remove([prev]); } catch (e) {} }
      /* تقديماته القديمة بتشاور على السيرة الجديدة، والقديمة مبقتش مقروءة لحد */
      try { await sb().from('applications').update({ cv_path: path }).eq('seeker_id', s.user.id); } catch (e) {}
      return path;
    },
    async uploadPhoto(file) {
      const s = await API.session();
      const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
      const path = s.user.id + '/photo-' + Date.now() + '.' + ext;
      const r = await sb().storage.from('photos').upload(path, file, { upsert: true, contentType: file.type });
      if (r.error) throw new Error('رفع الصورة فشل: ' + r.error.message);
      await sb().from('profiles').update({ photo_path: path }).eq('id', s.user.id);
      return path;
    },
    async uploadSignature(dataUrl) {
      const s = await API.session();
      const blob = await (await fetch(dataUrl)).blob();
      const path = s.user.id + '/sig-' + Date.now() + '.png';
      const r = await sb().storage.from('signatures').upload(path, blob, { upsert: true, contentType: 'image/png' });
      if (r.error) throw new Error('حفظ التوقيع فشل: ' + r.error.message);
      return path;
    },
    async signedUrl(bucket, path) {
      if (!path) return null;
      const r = await sb().storage.from(bucket).createSignedUrl(path, 3600);
      return r.error ? null : r.data.signedUrl;
    },
    publicPhoto(path) {
      if (!path) return null;
      return sb().storage.from('photos').getPublicUrl(path).data.publicUrl;
    },

    /* ---------- العقد ---------- */
    async contracts(companyId) {
      let q = sb().from('contracts').select('*, company:companies(name,district)').order('created_at', { ascending: false });
      if (companyId) q = q.eq('company_id', companyId);
      return data(q) || [];
    },
    async signContract(row) {
      return data(sb().from('contracts').insert(row).select().maybeSingle());
    },

    /* ---------- الاشتراك ---------- */
    async requestSubscription(companyId, plan) {
      return data(sb().from('subscriptions').insert({
        company_id: companyId, plan: plan.code, price: plan.price, months: plan.months,
        starts_at: today(), ends_at: addMonths(plan.months), status: 'pending'
      }).select().maybeSingle());
    },

    /* ---------- الرسايل ---------- */
    async threads() {
      return data(sb().from('threads')
        .select('id,created_at,job:jobs(id,title,district),company:companies(name),seeker:profiles!threads_seeker_id_fkey(name)')
        .order('created_at', { ascending: false }).limit(50)) || [];
    },
    async messages(threadId) {
      return data(sb().from('messages').select('id,body,created_at,sender_id')
        .eq('thread_id', threadId).order('created_at').limit(200)) || [];
    },
    async send(threadId, body) {
      const s = await API.session();
      return data(sb().from('messages').insert({ thread_id: threadId, sender_id: s.user.id, body: body }).select().maybeSingle());
    },
    async openThread(jobId, companyId) {
      const s = await API.session();
      const j = await data(sb().from('jobs').select('id,company:companies(is_demo)').eq('id', jobId).maybeSingle());
      if (j && j.company && j.company.is_demo) { const err = new Error('demo_job'); err.demo = true; throw err; }
      const existing = await data(sb().from('threads').select('id')
        .eq('job_id', jobId).eq('seeker_id', s.user.id).maybeSingle());
      if (existing) return existing;
      try {
        return await data(sb().from('threads').insert({ job_id: jobId, company_id: companyId, seeker_id: s.user.id }).select().maybeSingle());
      } catch (e) {
        if (/demo_job|وظيفة مثال/i.test(e && e.message || '')) { const err = new Error('demo_job'); err.demo = true; throw err; }
        throw e;
      }
    },

    /* ---------- مشاهدات البوستات ---------- */
    /* كل حد بيسجل نفسه بس · الزائر بيدخل من غير هوية */
    async recordPostView(postId, visitorKey) {
      if (!postId) return null;
      const s = await API.session().catch(function () { return null; });
      const row = { post_id: postId };
      if (s && s.user) row.viewer_id = s.user.id;
      else row.visitor_key = String(visitorKey || 'anon');
      /* بنكتب من غير ما نرجّع الصف: صلاحية الكتابة للساكن نفسه بس، والقراءة لصاحب البوست والأدمن */
      const r = await sb().from('post_views').insert(row);
      if (r.error) throw r.error;
      return true;
    },
    /* القايمة بترجع لصاحب البوست أو الأدمن بس — القفل في RLS */
    async postViews(postId) {
      return data(sb().from('post_views')
        .select('created_at,viewer:profiles(name,district)')
        .eq('post_id', postId).order('created_at', { ascending: false }).limit(300)) || [];
    },
    async myPostViewRows() {
      const s = await API.session();
      if (!s) return [];
      return data(sb().from('post_views').select('post_id,created_at').limit(2000)) || [];
    },

    /* ---------- المنشورات ---------- */
    async posts() {
      return data(sb().from('posts').select('id,body,district,author_name,author_id,created_at,vip,author:profiles(name,badge)')
        .order('vip', { ascending: false }).order('created_at', { ascending: false }).limit(50)) || [];
    },
    /* ---------- بيد الأدمن: الشارة و VIP ---------- */
    async badgedIds() {
      try { return data(sb().from('profiles').select('id').eq('badge', true)) || []; }
      catch (e) { return []; }
    },
    async setBadge(userId, on) {
      const r = await sb().from('profiles').update({ badge: !!on, badge_at: on ? new Date().toISOString() : null }).eq('id', userId);
      if (r.error) throw r.error;
      return true;
    },
    async setPostVip(postId, on) {
      const r = await sb().from('posts').update({ vip: !!on }).eq('id', postId);
      if (r.error) throw r.error;
      return true;
    },
    async setJobVip(jobId, on) {
      const r = await sb().from('jobs').update({ vip: !!on }).eq('id', jobId);
      if (r.error) throw r.error;
      return true;
    },
    async accountDetail(userId) {
      const sb2 = sb();
      const [p, posts, jobs, apps] = await Promise.all([
        sb2.from('profiles').select('*').eq('id', userId).maybeSingle(),
        sb2.from('posts').select('id', { count: 'exact', head: true }).eq('author_id', userId),
        sb2.from('companies').select('id,name').eq('owner_id', userId),
        sb2.from('applications').select('id', { count: 'exact', head: true }).eq('seeker_id', userId)
      ]);
      const cos = jobs.data || [];
      let jobCount = 0;
      if (cos.length) {
        const jr = await sb2.from('jobs').select('id', { count: 'exact', head: true }).in('company_id', cos.map(c => c.id));
        jobCount = jr.count || 0;
      }
      let views = 0;
      const pr = await sb2.from('posts').select('id').eq('author_id', userId);
      const ids = (pr.data || []).map(x => x.id);
      if (ids.length) {
        const vr = await sb2.from('post_views').select('id', { count: 'exact', head: true }).in('post_id', ids);
        views = vr.count || 0;
      }
      return { profile: p.data, posts: posts.count || 0, jobs: jobCount, companies: cos, applications: apps.count || 0, views: views };
    },
    async myPostCount() {
      const s = await API.session();
      if (!s) return 0;
      const r = await sb().from('posts').select('id', { count: 'exact', head: true }).eq('author_id', s.user.id);
      if (r.error) return 0;
      return r.count || 0;
    },
    async addPost(body, district, name) {
      const s = await API.session();
      return data(sb().from('posts').insert({ author_id: s.user.id, author_name: name, body: body, district: district }).select().maybeSingle());
    },

    /* ---------- الدعوات ---------- */
    async inviteCount(code) {
      if (!code) return 0;
      const r = await sb().from('profiles').select('id', { count: 'exact', head: true }).eq('invited_by', code);
      return r.count || 0;
    },

    /* ---------- الإشعارات ---------- */
    /* الجدول محمي بـ RLS: كل واحد بيشوف إشعاراته بس، والتعديل على read بس */
    async notifications(limit) {
      const s = await API.session();
      if (!s) return { rows: [], unread: 0 };
      const both = await Promise.all([
        data(sb().from('notifications')
          .select('id,kind,title,body,link,read,created_at')
          .order('created_at', { ascending: false })
          .limit(Math.max(1, limit || 60))).catch(function () { return []; }),
        sb().from('notifications').select('id', { count: 'exact', head: true }).eq('read', false)
      ]);
      const rows = both[0] || [];
      const c = both[1];
      const unread = (c && !c.error && typeof c.count === 'number')
        ? c.count : rows.filter(function (r) { return !r.read; }).length;
      return { rows: rows, unread: unread };
    },
    async readNotification(id) {
      const s = await API.session();
      if (!s || !id) return null;
      return data(sb().from('notifications').update({ read: true })
        .eq('id', id).select('id,read').maybeSingle());
    },
    async readAllNotifications() {
      const s = await API.session();
      if (!s) return null;
      return data(sb().from('notifications').update({ read: true }).eq('read', false));
    },

    /* ---------- لوحة APEX ---------- */
    async adminOverview() {
      const companies = await data(sb().from('companies').select('id,name,sector,district,governorate,about,vip,is_demo,owner_id,approved,created_at,ref_code').order('created_at', { ascending: false })) || [];
      const subs = await data(sb().from('subscriptions').select('*').order('created_at', { ascending: false })) || [];
      const contracts = await data(sb().from('contracts').select('*, company:companies(name)')) || [];
      const jobs = await data(sb().from('jobs').select('id,company_id,created_at,status')) || [];
      const apps = await data(sb().from('applications').select('id,job_id,created_at')) || [];
      return { companies, subs, contracts, jobs, apps };
    },
    async adminActivate(companyId, planCode, price, months) {
      return data(sb().from('subscriptions').insert({
        company_id: companyId, plan: planCode, price: price, months: months,
        starts_at: today(), ends_at: addMonths(months), status: 'active'
      }).select().maybeSingle());
    },
    async adminStop(companyId) {
      return data(sb().from('subscriptions').update({ status: 'cancelled' })
        .eq('company_id', companyId).eq('status', 'active'));
    },
    async adminAddCompany(row) {
      return data(sb().from('companies').insert(row).select('id,name').maybeSingle());
    },
    async adminContracts() {
      return data(sb().from('contracts').select('*, company:companies(name)')
        .order('created_at', { ascending: false })) || [];
    }
  };

  function today() { return new Date().toISOString().slice(0, 10); }
  function addMonths(n, from) {
    const d = from ? new Date(from + 'T12:00:00') : new Date();
    d.setMonth(d.getMonth() + n);
    return d.toISOString().slice(0, 10);
  }
  function fixAuthMsg(m) {
    const s = String(m || '');
    if (/Invalid login credentials/i.test(s)) return 'الإيميل أو كلمة السر غلط';
    if (/already registered/i.test(s)) return 'الإيميل ده متسجل قبل كده · ادخل بيه';
    if (/Password should be at least/i.test(s)) return 'كلمة السر قصيرة · 6 حروف على الأقل';
    if (/Email not confirmed/i.test(s)) return 'لازم تأكد إيميلك الأول · شوف صندوق الوارد';
    if (/rate limit|too many/i.test(s)) return 'محاولات كتير · استنى دقيقة وحاول تاني';
    return s;
  }

  window.API = API;
})();
