/* ================= icons ================= */
const P = {
  brief:'<rect x="3" y="7" width="18" height="13" rx="3.2"/><path d="M9 7V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V7"/><path d="M3 12.2h18"/>',
  search:'<circle cx="11" cy="11" r="6.6"/><path d="M20 20l-3.6-3.6"/>',
  chat:'<path d="M20.2 12a7.7 7.7 0 0 1-11.3 6.8L4.6 20l1.3-4.1A7.7 7.7 0 1 1 20.2 12z"/>',
  user:'<circle cx="12" cy="8.6" r="3.5"/><path d="M5.2 20c0-3.6 3-6 6.8-6s6.8 2.4 6.8 6"/>',
  pin:'<path d="M12 21s6.4-6.1 6.4-10.8a6.4 6.4 0 1 0-12.8 0C5.6 14.9 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.8v4.4l2.7 1.6"/>',
  money:'<rect x="3" y="6.6" width="18" height="10.8" rx="2.6"/><circle cx="12" cy="12" r="2.5"/><path d="M6.4 12h.01M17.6 12h.01"/>',
  star:'<path d="M12 3.7l2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8z"/>',
  info:'<circle cx="12" cy="12" r="8.4"/><path d="M12 11.2v5M12 8.3h.01"/>',
  check:'<path d="M5.2 12.6l4.4 4.4L18.8 7.6"/>',
  chevL:'<path d="M14.5 6l-6 6 6 6"/>',
  chevR:'<path d="M9.5 6l6 6-6 6"/>',
  chevD:'<path d="M6.4 9.6l5.6 5.6 5.6-5.6"/>',
  back:'<path d="M9 5.5l6.5 6.5L9 18.5"/>',
  plus:'<path d="M12 5.4v13.2M5.4 12h13.2"/>',
  bell:'<path d="M18 15.6V11a6 6 0 1 0-12 0v4.6L4.4 18.2h15.2z"/><path d="M10 20.8h4"/>',
  camera:'<path d="M4.2 8.4h2.9L8.6 6.4h6.8l1.5 2h2.9a1 1 0 0 1 1 1v8.2a1 1 0 0 1-1 1H4.2a1 1 0 0 1-1-1V9.4a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.4" r="3.1"/>',
  send:'<path d="M20.4 3.9L3.6 11l6.6 2.4 2.4 6.6z"/><path d="M10.2 13.4L20.4 3.9"/>',
  share:'<path d="M12 15.6V4.2"/><path d="M8 8.2l4-4 4 4"/><path d="M5 14v4.8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V14"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3.6v2M12 18.4v2M4.9 7.6l1.7 1M17.4 15.4l1.7 1M4.9 16.4l1.7-1M17.4 8.6l1.7-1"/>',
  cup:'<path d="M5.2 8.2h10.6v5.6a4 4 0 0 1-4 4H9.2a4 4 0 0 1-4-4z"/><path d="M15.8 9.6h1.4a2.5 2.5 0 0 1 0 5h-1.4"/><path d="M5 20.6h11"/>',
  megaphone:'<path d="M4 10.2v3.6l9.4 4.6V5.6z"/><path d="M13.4 8.6a3.4 3.4 0 0 1 0 6.8"/><path d="M6.8 13.6v3.8a2 2 0 0 0 4 0v-2.6"/>',
  palette:'<path d="M12 3.4a8.6 8.6 0 1 0 0 17.2h1.4a1.9 1.9 0 0 0 0-3.8h-1a1.9 1.9 0 0 1 0-3.8h5.6a2.6 2.6 0 0 0 2.6-2.6 8.6 8.6 0 0 0-8.6-7z"/><circle cx="8.6" cy="10.2" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/><circle cx="15.4" cy="10.2" r=".9" fill="currentColor" stroke="none"/>',
  tools:'<path d="M14.6 3.8l3 3-1.9 1.9-1.2-1.2-6.1 6.1a2.3 2.3 0 1 1-1.8 1.8l6.1-6.1-1.2-1.2z"/><path d="M14.9 15.2l4.6 4.6"/>',
  truck:'<rect x="2.6" y="7.6" width="11" height="8.2" rx="1.8"/><path d="M13.6 10.6h3.6l3.2 3.1v2.1h-6.8z"/><circle cx="7" cy="18" r="1.7"/><circle cx="17" cy="18" r="1.7"/>',
  book:'<path d="M4.2 6.6A2.4 2.4 0 0 1 6.6 4.2H19v13.6H6.6A2.4 2.4 0 0 0 4.2 20.2z"/><path d="M4.2 18V6.6"/>',
  box:'<path d="M4.2 8.2L12 4.2l7.8 4v7.6L12 19.8l-7.8-4z"/><path d="M4.2 8.2L12 12.2l7.8-4M12 12.2v7.6"/>',
  filter:'<path d="M4 7.6h9.4M17.2 7.6h2.8M4 16.4h4.4M12.2 16.4h7.8"/><circle cx="15.4" cy="7.6" r="2"/><circle cx="10.2" cy="16.4" r="2"/>',
  trend:'<path d="M4 16.4l5-5 3.4 3.4 6.6-6.6"/><path d="M14.4 8.2h5v5"/>',
  eye:'<path d="M2.8 12S6.2 6.2 12 6.2 21.2 12 21.2 12 17.8 17.8 12 17.8 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2.6"/><path d="M3.8 6.8 12 13l8.2-6.2"/>',
  flag:'<path d="M5.5 21V4"/><path d="M5.5 4.4h13l-2.2 4.2 2.2 4.2h-13"/>',
  car:'<path d="M3.8 16.2V12l1.9-4.3A2 2 0 0 1 7.5 6.5h9a2 2 0 0 1 1.8 1.2L20.2 12v4.2"/><path d="M3.8 12h16.4"/><circle cx="7.6" cy="16.8" r="1.7"/><circle cx="16.4" cy="16.8" r="1.7"/>',
  health:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.8v8.4M7.8 12h8.4"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.7 9.5a2.6 2.6 0 0 1 4.9 1.1c0 1.7-2.3 2-2.3 3.5"/><path d="M12 17.5h.01"/>',
  eyeOff:'<path d="M3.5 3.5 20.5 20.5"/><path d="M9.9 5.2A9.6 9.6 0 0 1 12 5c5.8 0 9.2 5.8 9.2 5.8a17 17 0 0 1-3.4 4"/><path d="M6.3 7.1A16.7 16.7 0 0 0 2.8 12S6.2 17.8 12 17.8a9.5 9.5 0 0 0 3.6-.7"/><path d="M9.6 9.8a2.6 2.6 0 0 0 3.6 3.6"/>',
  link:'<path d="M10 13.9a3.6 3.6 0 0 0 5.1 0l2.5-2.5a3.6 3.6 0 0 0-5.1-5.1L11.3 7.5"/><path d="M14 10.1a3.6 3.6 0 0 0-5.1 0l-2.5 2.5a3.6 3.6 0 0 0 5.1 5.1l1.2-1.2"/>',
  lock:'<rect x="4.6" y="10.4" width="14.8" height="9.4" rx="2.6"/><path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6"/>',
  copy:'<rect x="8.4" y="8.4" width="11.2" height="11.2" rx="2.6"/><path d="M15.6 8.4V6.6A2.2 2.2 0 0 0 13.4 4.4H6.6A2.2 2.2 0 0 0 4.4 6.6v6.8a2.2 2.2 0 0 0 2.2 2.2h1.8"/>'
};
function ic(n, s, w){ s = s || 20; w = w || 1.7;
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round">'+P[n]+'</svg>';
}
function starFill(s){ return '<svg width="'+(s||13)+'" height="'+(s||13)+'" viewBox="0 0 24 24" fill="currentColor" stroke="none">'+P.star+'</svg>'; }
function stars(r, s){
  const full = Math.round(Number(r));
  let o = '<span class="stars">';
  for (let i=1;i<=5;i++) o += '<span class="'+(i<=full?'f':'')+'">'+starFill(s||12)+'</span>';
  return o + '</span>';
}

/* ================= data ================= */
const SECTORS = ['مطاعم وكافيهات','تجزئة','توصيل','سيارات','صحة','تعليم','فني','إداري ومحاسبة','تكنولوجيا','برمجة وتطبيقات','تسويق ومبيعات'];
const CATS = {'مطاعم وكافيهات':'cup','تجزئة':'box','توصيل':'truck','سيارات':'car','صحة':'health','تعليم':'book','فني':'tools','إداري ومحاسبة':'brief','تكنولوجيا':'gear','تسويق ومبيعات':'megaphone'};
const TYPES = ['دوام كامل','دوام جزئي','ورديات','عن بعد'];
const PAYBANDS = ['أقل من 8 آلاف','8 لـ 12 ألف','12 لـ 18 ألف','أكتر من 18 ألف'];
const COMPANIES = {
  'oasis':{n:'كافيه الواحة', cat:'مطاعم وكافيهات', area:'مدينة نصر', since:'2024', about:'كافيه في عباس العقاد، شغل ورديات ودنيا هادية.', rate:'4.6', reviews:38},
  'qahwa':{n:'قهوة المعادي', cat:'مطاعم وكافيهات', area:'المعادي', since:'2023', about:'قهوة تخصصية على شارع 9، ماكينة إسبريسو وزباين ثابتين.', rate:'4.8', reviews:64},
  'abotarek':{n:'مطعم أبو طارق', cat:'مطاعم وكافيهات', area:'السيدة زينب', since:'2021', about:'مطعم مشويات عريق، المطبخ شغال من العصر لآخر الليل.', rate:'4.0', reviews:33},
  'shabrawy':{n:'مطعم الشبراوي', cat:'مطاعم وكافيهات', area:'وسط البلد', since:'2022', about:'مطعم فول وطعمية ودليفري في وسط البلد.', rate:'4.1', reviews:89},
  'sultan':{n:'كافيه سُلطان', cat:'مطاعم وكافيهات', area:'مدينة نصر', since:'2025', about:'كافيه جديد في مدينة نصر بيدور على فريق يبدأ معاه.', rate:'4.4', reviews:12},
  'look':{n:'محل لوك', cat:'تجزئة', area:'الزيتون', since:'2023', about:'محل ملابس شبابي في الزيتون، شغل مسائي.', rate:'4.0', reviews:12},
  'amana':{n:'سوبر ماركت الأمانة', cat:'تجزئة', area:'حلوان', since:'2020', about:'سوبر ماركت كبير في حلوان، مخزن وكاشير وتوصيل.', rate:'3.9', reviews:15},
  'husseiny':{n:'محل الحسيني', cat:'تجزئة', area:'شبرا', since:'2022', about:'محل موبايلات وإكسسوارات في شبرا.', rate:'4.2', reviews:9},
  'deliverycafe':{n:'دليفري كافيه', cat:'توصيل', area:'عين شمس', since:'2023', about:'شركة توصيل طلبات لكافيهات ومطاعم شرق القاهرة.', rate:'4.2', reviews:57},
  'sarea':{n:'شركة سريع للتوصيل', cat:'توصيل', area:'شبرا', since:'2024', about:'توصيل طلبات داخل شبرا وروض الفرج، الدفع يومي.', rate:'4.0', reviews:31},
  'nilecars':{n:'مركز النيل للسيارات', cat:'سيارات', area:'العباسية', since:'2019', about:'مركز صيانة سيارات، ميكانيكا وكهرباء.', rate:'4.5', reviews:44},
  'shorouk':{n:'ورشة الشروق', cat:'سيارات', area:'المطرية', since:'2021', about:'ورشة سمكرة وقطع غيار في المطرية.', rate:'4.1', reviews:18},
  'nour':{n:'صيدلية النور', cat:'صحة', area:'المقطم', since:'2022', about:'صيدلية في المقطم، ورديات وكاشير وأمين مخزن.', rate:'4.3', reviews:18},
  'amal':{n:'مركز الأمل للعلاج الطبيعي', cat:'صحة', area:'المهندسين', since:'2021', about:'مركز علاج طبيعي وتأهيل في المهندسين.', rate:'4.7', reviews:26},
  'lab':{n:'معمل الدقي للتحاليل', cat:'صحة', area:'الدقي', since:'2020', about:'معمل تحاليل طبية في الدقي، ورديات صباحية ومسائية.', rate:'4.4', reviews:21},
  'nokhba':{n:'سنتر النخبة', cat:'تعليم', area:'مدينة نصر', since:'2022', about:'سنتر دروس لإعدادي وثانوي في مدينة نصر.', rate:'4.7', reviews:33},
  'smartkids':{n:'حضانة سمارت كيدز', cat:'تعليم', area:'المعادي', since:'2023', about:'حضانة في المعادي من سنة لـ 5 سنين.', rate:'4.6', reviews:19},
  'nileschool':{n:'مدرسة النيل', cat:'تعليم', area:'القاهرة الجديدة', since:'2018', about:'مدرسة لغات في التجمع، مراحل ابتدائي.', rate:'4.3', reviews:41},
  'tabreed':{n:'التبريد الحديث', cat:'فني', area:'القاهرة الجديدة', since:'2019', about:'شركة تكييفات وتبريد في التجمع، تركيب وصيانة.', rate:'4.5', reviews:74},
  'warshased':{n:'ورشة الحاج سيد', cat:'فني', area:'روض الفرج', since:'2017', about:'ورشة موبيليا في روض الفرج، شغل مستمر طول السنة.', rate:'4.6', reviews:41},
  'siyana':{n:'صيانة الأمانة', cat:'فني', area:'شبرا', since:'2020', about:'شركة صيانة شقق ومحلات في شبرا وروض الفرج.', rate:'4.4', reviews:112},
  'salon':{n:'صالون القاهرة', cat:'فني', area:'العباسية', since:'2021', about:'صالون حلاقة في العباسية، زباين ثابتة.', rate:'4.4', reviews:26},
  'officemall':{n:'أوفيس مول', cat:'إداري ومحاسبة', area:'الدقي', since:'2020', about:'مول مكاتب في الدقي، نظافة وصيانة وأمن.', rate:'3.8', reviews:9},
  'niletrade':{n:'شركة النيل للتجارة', cat:'تسويق ومبيعات', area:'مصر الجديدة', since:'2019', about:'شركة توزيع في مصر الجديدة، مبيعات ومحاسبة.', rate:'4.2', reviews:21},
  'muraba':{n:'استوديو مربع', cat:'تكنولوجيا', area:'عن بعد', since:'2022', about:'استوديو تصميم صغير بيشتغل كله عن بعد.', rate:'4.9', reviews:47},
  'dataco':{n:'شركة بيانات', cat:'تكنولوجيا', area:'مدينة نصر', since:'2021', about:'شركة برمجيات في مدينة نصر، فرونت إند ودعم فني.', rate:'4.5', reviews:29},
  'studiolight':{n:'استوديو ضوء', cat:'تسويق ومبيعات', area:'المهندسين', since:'2021', about:'استوديو تصوير منتجات وبورتريه في المهندسين.', rate:'4.8', reviews:56},
  'agency':{n:'أجنسي ماركتنج', cat:'تسويق ومبيعات', area:'المعادي', since:'2023', about:'أجنسي محتوى وسوشيال ميديا في المعادي.', rate:'4.3', reviews:17}
};

const JOBS = [
  {id:'j1', t:'كاشير', co:'oasis', b:'كافيه الواحة', cat:'مطاعم وكافيهات', area:'مدينة نصر', zone:'مدينة نصر', pay:'650', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:16000, mode:'دوام كامل', posted:'من 20 دقيقة', apps:12, rate:'4.6', reviews:38, shift:'8 ساعات · مسائي', start:'بكرة',
   desc:'مطلوب كاشير لكافيه في مدينة نصر. الشيفت من 4 العصر لـ 12 بالليل، 6 أيام في الأسبوع. اللي ساكن قريب من عباس العقاد أحسن.',
   reqs:['خبرة سنة (مش شرط)','يعرف يحسب ويظبط الكاش','ساكن قريب من مدينة نصر','اللبس الموحد علينا']},
  {id:'j2', t:'باريستا', co:'qahwa', b:'قهوة المعادي', cat:'مطاعم وكافيهات', area:'المعادي', zone:'المعادي', pay:'700', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:17000, mode:'دوام كامل', posted:'من ساعتين', apps:9, rate:'4.8', reviews:64, shift:'8 ساعات · صباحي', start:'الأسبوع الجاي',
   desc:'بنحتاج باريستا شاطر في قهوة المعادي. ماكينة إسبريسو وزباين ثابتين والشغل هادي. يوم راحة في الأسبوع.',
   reqs:['خبرة 6 شهور على الأقل','يعرف الطحن والإسبريسو','حسن استقبال']},
  {id:'j3', t:'مندوب مبيعات', co:'niletrade', b:'شركة النيل للتجارة', cat:'تسويق ومبيعات', area:'مصر الجديدة', zone:'مصر الجديدة', pay:'8,000', pay2:'11,000', unit:'ج.م / شهر', period:'شهري', mth:9500, mode:'دوام كامل', posted:'من 3 ساعات', apps:21, rate:'4.2', reviews:21, shift:'9 ساعات · صباحي', start:'أول الشهر',
   desc:'شركة توزيع في مصر الجديدة محتاجة مندوب مبيعات لزيارة المحلات في شرق القاهرة. مرتب + نسبة على البيع + مواصلات.',
   reqs:['خبرة مبيعات سنة','رخصة أو مواصلات خاصة','مظهر لائق']},
  {id:'j4', t:'مصمم جرافيك', co:'muraba', b:'استوديو مربع', cat:'تكنولوجيا', area:'عن بعد', zone:null, pay:'12,000', pay2:'15,000', unit:'ج.م / شهر', period:'شهري', mth:13000, mode:'عن بعد', posted:'أمس', apps:34, rate:'4.9', reviews:47, shift:'مرن · 5 أيام', start:'فورًا',
   desc:'استوديو صغير بيدور على مصمم جرافيك لتصميم بوستات ومحتوى لعلامات محلية. شغل من البيت، واجتماعين في الأسبوع بس.',
   reqs:['بورتفوليو بسيط','فوتوشوب أو فيجما','تسليم في الميعاد']},
  {id:'j5', t:'سباك', co:'siyana', b:'صيانة الأمانة', cat:'فني', area:'شبرا', zone:'شبرا', pay:'900', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:15000, mode:'دوام جزئي', posted:'أمس', apps:8, rate:'4.4', reviews:112, shift:'بالطلب · شغل مستمر', start:'فورًا',
   desc:'مطلوب سباك شاطر لصيانة شقق ومحلات في شبرا وروض الفرج. الدفع يومي بعد كل شغلانة، والشغل مش بيخلص.',
   reqs:['خبرة 3 سنين','عدة خاصة','يتحرك في اليوم']},
  {id:'j6', t:'سائق توصيل', co:'shabrawy', b:'مطعم الشبراوي', cat:'مطاعم وكافيهات', area:'وسط البلد', zone:'وسط البلد', pay:'550', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:12000, mode:'دوام جزئي', posted:'من يومين', apps:15, rate:'4.1', reviews:89, shift:'6 ساعات · مسائي', start:'بكرة',
   desc:'مطعم في وسط البلد محتاج سايق توصيل بموتوسيكل من 6 لـ 12 بالليل. البنزين على المطعم، والدفع آخر الوردية.',
   reqs:['موتوسيكل ورخصة','يعرف شوارع وسط البلد','20 سنة أو أكتر']},
  {id:'j7', t:'مدرس رياضيات إعدادي', co:'nokhba', b:'سنتر النخبة', cat:'تعليم', area:'مدينة نصر', zone:'مدينة نصر', pay:'350', pay2:'', unit:'ج.م / حصة', period:'بالحصة', mth:8400, mode:'دوام جزئي', posted:'من 3 أيام', apps:7, rate:'4.7', reviews:33, shift:'حصة ساعتين · مسائي', start:'الأسبوع الجاي',
   desc:'سنتر دروس في مدينة نصر محتاج مدرس رياضيات لإعدادي، 3 حصص في الأسبوع من 5 لـ 7 مساءً. المجموعات صغيرة.',
   reqs:['طالب بكالوريوس أو خريج','يعرف يشرح','التزام بالمواعيد']},
  {id:'j8', t:'أمين مخزن', co:'amana', b:'سوبر ماركت الأمانة', cat:'تجزئة', area:'حلوان', zone:'حلوان', pay:'6,500', pay2:'7,500', unit:'ج.م / شهر', period:'شهري', mth:7000, mode:'دوام كامل', posted:'من 3 أيام', apps:11, rate:'3.9', reviews:15, shift:'10 ساعات · ورديات', start:'أول الشهر',
   desc:'سوبر ماركت في حلوان محتاج أمين مخزن للاستلام والجرد وترتيب البضاعة. تأمين بعد 3 شهور، وأكل وشرب على المكان.',
   reqs:['خبرة مخزن سنة','يعرف برنامج مخزن','من 22 لـ 40 سنة']},
  {id:'j9', t:'مصور فوتوغرافي', co:'studiolight', b:'استوديو ضوء', cat:'تسويق ومبيعات', area:'المهندسين', zone:'المهندسين', pay:'1,200', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:16000, mode:'دوام جزئي', posted:'من 4 أيام', apps:6, rate:'4.8', reviews:56, shift:'بالطلب · 3 أيام أسبوعيًا', start:'فورًا',
   desc:'استوديو تصوير في المهندسين محتاج مصور منتجات وبورتريه. الشغل بالمشروع، والإضاءة والخلفيات عندنا.',
   reqs:['كاميرا خاصة','خبرة تصوير منتجات','يعرف يعدل الصور']},
  {id:'j10', t:'فني تكييفات', co:'tabreed', b:'التبريد الحديث', cat:'فني', area:'القاهرة الجديدة', zone:'القاهرة الجديدة', pay:'1,000', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:17000, mode:'ورديات', posted:'من 5 أيام', apps:13, rate:'4.5', reviews:74, shift:'بالطلب · 6 أيام', start:'فورًا',
   desc:'شركة تبريد في التجمع محتاجة فني تكييفات للتركيب والصيانة. العربية متوفرة، والدفع كل يوم شغل.',
   reqs:['خبرة تركيب وصيانة','كهرباء أساسية','يشتغل في الشمس']},
  {id:'j11', t:'بائع في محل ملابس', co:'look', b:'محل لوك', cat:'تجزئة', area:'الزيتون', zone:'الزيتون', pay:'450', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:11000, mode:'دوام كامل', posted:'من 6 ساعات', apps:18, rate:'4.0', reviews:12, shift:'9 ساعات · مسائي', start:'بكرة',
   desc:'محل ملابس في الزيتون محتاج بائع شبابي يقف على المحل، شغل مسائي من 3 لـ 12. في نسبة على البيع فوق اليومية.',
   reqs:['شكل لبق','يعرف يتعامل مع البنات والشباب','ساكن قريب']},
  {id:'j12', t:'عاملة نظافة', co:'officemall', b:'أوفيس مول', cat:'إداري ومحاسبة', area:'الدقي', zone:'الدقي', pay:'5,500', pay2:'', unit:'ج.م / شهر', period:'شهري', mth:5500, mode:'دوام كامل', posted:'من 8 ساعات', apps:4, rate:'3.8', reviews:9, shift:'8 ساعات · صباحي', start:'فورًا',
   desc:'مول تجاري في الدقي محتاج عاملة نظافة للمكاتب والدور الأرضي. الشغل صباحي من 8 لـ 4، ويوم راحة.',
   reqs:['ساكنة قريبة من الدقي','التزام','خبرة مش شرط']},
  {id:'j13', t:'نجار موبيليا', co:'warshased', b:'ورشة الحاج سيد', cat:'فني', area:'روض الفرج', zone:'روض الفرج', pay:'850', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:16000, mode:'دوام كامل', posted:'من 10 ساعات', apps:8, rate:'4.6', reviews:41, shift:'9 ساعات · صباحي', start:'فورًا',
   desc:'ورشة موبيليا في روض الفرج محتاجة نجار يعرف يفك ويركب ويظبط الدرف. الشغل مستمر طول السنة والدفع أسبوعي.',
   reqs:['خبرة نجارة 3 سنين','يعرف العدة الكهربائية','يفضّل ساكن قريب']},
  {id:'j14', t:'مندوب توصيل طلبات', co:'deliverycafe', b:'دليفري كافيه', cat:'توصيل', area:'عين شمس', zone:'عين شمس', pay:'600', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:13000, mode:'دوام جزئي', posted:'أمس', apps:16, rate:'4.2', reviews:57, shift:'6 ساعات · مسائي', start:'بكرة',
   desc:'كافيه في عين شمس محتاج مندوب توصيل بموتوسيكل، من 5 لـ 11 بالليل. البنزين والصيانة على الكافيه.',
   reqs:['موتوسيكل ورخصة','يعرف عين شمس والمطرية','من 20 لـ 35 سنة']},
  {id:'j15', t:'أمين كاشير', co:'nour', b:'صيدلية النور', cat:'صحة', area:'المقطم', zone:'المقطم', pay:'7,000', pay2:'', unit:'ج.م / شهر', period:'شهري', mth:7000, mode:'دوام كامل', posted:'من يومين', apps:5, rate:'4.3', reviews:18, shift:'9 ساعات · ورديات', start:'أول الشهر',
   desc:'صيدلية في المقطم محتاجة أمين كاشير للورديات المسائية. تأمين بعد 6 شهور، والشغل هادي.',
   reqs:['خبرة كاشير سنة','أمانة في التقفيل','ساكن قريب من المقطم']},
  {id:'j16', t:'حلاق', co:'salon', b:'صالون القاهرة', cat:'فني', area:'العباسية', zone:'العباسية', pay:'400', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:10000, mode:'دوام جزئي', posted:'من 3 أيام', apps:3, rate:'4.4', reviews:26, shift:'بالطلب · 6 أيام', start:'فورًا',
   desc:'صالون في العباسية بيدور على حلاق شاطر يقف بالكرسي. المكان فيه زباين ثابتة، والنسبة تتحسب بعد اليومية.',
   reqs:['خبرة حلاقة سنتين','عدة خاصة','لبس نظيف']},
  {id:'j17', t:'مساعد مطبخ', co:'abotarek', b:'مطعم أبو طارق', cat:'مطاعم وكافيهات', area:'السيدة زينب', zone:'السيدة زينب', pay:'550', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:12000, mode:'دوام كامل', posted:'من 4 أيام', apps:14, rate:'4.0', reviews:33, shift:'10 ساعات · مسائي', start:'بكرة',
   desc:'مطعم مشويات في السيدة زينب محتاج مساعد مطبخ للتجهيز والتقطيع. الأكل على المطعم، والدفع أسبوعي.',
   reqs:['خبرة مطبخ مش شرط','سرعة في التجهيز','يقف على رجله 10 ساعات']},
  {id:'j18', t:'مساعد علاج طبيعي', co:'amal', b:'مركز الأمل للعلاج الطبيعي', cat:'صحة', area:'المهندسين', zone:'المهندسين', pay:'9,000', pay2:'12,000', unit:'ج.م / شهر', period:'شهري', mth:10000, mode:'دوام كامل', posted:'من 5 ساعات', apps:8, rate:'4.7', reviews:26, shift:'8 ساعات · صباحي', start:'أول الشهر',
   desc:'مركز علاج طبيعي في المهندسين محتاج مساعد للجلسات وتجهيز الأجهزة. تدريب على حسابنا.',
   reqs:['خريج أو طالب علاج طبيعي','يعرف يتعامل مع المرضى','التزام']},
  {id:'j19', t:'فني معمل تحاليل', co:'lab', b:'معمل الدقي للتحاليل', cat:'صحة', area:'الدقي', zone:'الدقي', pay:'8,500', pay2:'', unit:'ج.م / شهر', period:'شهري', mth:8500, mode:'ورديات', posted:'من 7 ساعات', apps:6, rate:'4.4', reviews:21, shift:'8 ساعات · ورديات', start:'فورًا',
   desc:'معمل تحاليل في الدقي محتاج فني يسحب العينات ويشغّل الأجهزة. ورديات صباحية ومسائية بالتبادل.',
   reqs:['مؤهل علمي','خبرة معمل سنة','دقة في التسجيل']},
  {id:'j20', t:'مشرفة حضانة', co:'smartkids', b:'حضانة سمارت كيدز', cat:'تعليم', area:'المعادي', zone:'المعادي', pay:'6,000', pay2:'7,000', unit:'ج.م / شهر', period:'شهري', mth:6500, mode:'دوام كامل', posted:'أمس', apps:9, rate:'4.6', reviews:19, shift:'7 ساعات · صباحي', start:'الأسبوع الجاي',
   desc:'حضانة في المعادي محتاجة مشرفة لفصل سنتين لـ 3 سنين. أطفال 12 في الفصل ومساعدة معاك.',
   reqs:['خبرة تعامل مع أطفال','صبر وحنية','ساكنة قريبة']},
  {id:'j21', t:'مساعد مدرس', co:'nileschool', b:'مدرسة النيل', cat:'تعليم', area:'القاهرة الجديدة', zone:'القاهرة الجديدة', pay:'7,000', pay2:'', unit:'ج.م / شهر', period:'شهري', mth:7000, mode:'دوام كامل', posted:'من يومين', apps:7, rate:'4.3', reviews:41, shift:'7 ساعات · صباحي', start:'أول الترم',
   desc:'مدرسة في التجمع محتاجة مساعد مدرس لمرحلة ابتدائي، متابعة واجب وتنظيم الفصل. مواصلات من التجمع.',
   reqs:['مؤهل عالي','إنجليزي متوسط','خبرة مدرسة مش شرط']},
  {id:'j22', t:'ميكانيكي سيارات', co:'nilecars', b:'مركز النيل للسيارات', cat:'سيارات', area:'العباسية', zone:'العباسية', pay:'950', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:18000, mode:'دوام كامل', posted:'من 6 ساعات', apps:10, rate:'4.5', reviews:44, shift:'9 ساعات · صباحي', start:'فورًا',
   desc:'مركز صيانة في العباسية محتاج ميكانيكي سيارات خبرة في المواتير والفرامل. الشغل 6 أيام والدفع أسبوعي.',
   reqs:['خبرة ميكانيكا 3 سنين','يعرف يشرح للعميل','عدة أساسية']},
  {id:'j23', t:'مندوب قطع غيار', co:'shorouk', b:'ورشة الشروق', cat:'سيارات', area:'المطرية', zone:'المطرية', pay:'7,000', pay2:'9,000', unit:'ج.م / شهر', period:'شهري', mth:8000, mode:'دوام كامل', posted:'من 3 أيام', apps:5, rate:'4.1', reviews:18, shift:'9 ساعات · صباحي', start:'أول الشهر',
   desc:'ورشة في المطرية محتاجة مندوب يجيب قطع غيار من المحلات ويوصلها للورشة. مواصلات على الورشة.',
   reqs:['يعرف محلات قطع الغيار','أمانة في الفلوس','يتحرك طول اليوم']},
  {id:'j24', t:'مطور فرونت إند', co:'dataco', b:'شركة بيانات', cat:'تكنولوجيا', area:'مدينة نصر', zone:'مدينة نصر', pay:'18,000', pay2:'26,000', unit:'ج.م / شهر', period:'شهري', mth:22000, mode:'دوام كامل', posted:'من ساعة', apps:27, rate:'4.5', reviews:29, shift:'8 ساعات · مرن', start:'فورًا',
   desc:'شركة برمجيات في مدينة نصر بتدور على فرونت إند شاطر على React. هجين: 3 أيام من المكتب وأسبوع من البيت.',
   reqs:['React وJavaScript','خبرة سنة على الأقل','يعرف يشتغل في فريق']},
  {id:'j25', t:'دعم فني', co:'dataco', b:'شركة بيانات', cat:'تكنولوجيا', area:'مدينة نصر', zone:'مدينة نصر', pay:'9,000', pay2:'', unit:'ج.م / شهر', period:'شهري', mth:9000, mode:'ورديات', posted:'أمس', apps:19, rate:'4.5', reviews:29, shift:'8 ساعات · ورديات', start:'بكرة',
   desc:'شركة برمجيات محتاجة دعم فني يرد على العملاء ويحل مشاكل الحسابات. ورديات بالتبادل مع فريق من 4.',
   reqs:['يعرف أساسيات الكمبيوتر','أسلوب حلو في الكلام','إنجليزي مقروء']},
  {id:'j26', t:'منظم محتوى', co:'agency', b:'أجنسي ماركتنج', cat:'تسويق ومبيعات', area:'المعادي', zone:'المعادي', pay:'8,000', pay2:'10,000', unit:'ج.م / شهر', period:'شهري', mth:9000, mode:'دوام جزئي', posted:'من 4 ساعات', apps:22, rate:'4.3', reviews:17, shift:'6 ساعات · مرن', start:'الأسبوع الجاي',
   desc:'أجنسي محتوى في المعادي محتاجة منظم محتوى يكتب ويجهّز بوستات لعلامات محلية. الشغل جزئي وممكن من البيت.',
   reqs:['يعرف يكتب عربي فصيح وعامي','يعرف كانفا','ينظم وقته']},
  {id:'j27', t:'مندوب توصيل', co:'sarea', b:'شركة سريع للتوصيل', cat:'توصيل', area:'شبرا', zone:'شبرا', pay:'600', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:13000, mode:'دوام جزئي', posted:'من 5 ساعات', apps:12, rate:'4.0', reviews:31, shift:'6 ساعات · مسائي', start:'بكرة',
   desc:'شركة توصيل في شبرا محتاجة مندوبين للمسائي. البنزين على الشركة، والدفع كل يوم.',
   reqs:['موتوسيكل ورخصة','يعرف شبرا وروض الفرج','من 20 سنة']},
  {id:'j28', t:'باريستا مسائي', co:'sultan', b:'كافيه سُلطان', cat:'مطاعم وكافيهات', area:'مدينة نصر', zone:'مدينة نصر', pay:'620', pay2:'', unit:'ج.م / يوم', period:'يومي', mth:15000, mode:'دوام جزئي', posted:'من 8 ساعات', apps:11, rate:'4.4', reviews:12, shift:'6 ساعات · مسائي', start:'بكرة',
   desc:'كافيه جديد في مدينة نصر محتاج باريستا للمسائي، من 5 لـ 11. بندرّب على الماكينة لو الخبرة قليلة.',
   reqs:['حسن استقبال','يتعلم بسرعة','ساكن قريب']},
  {id:'j29', t:'محاسب', co:'niletrade', b:'شركة النيل للتجارة', cat:'تسويق ومبيعات', area:'مصر الجديدة', zone:'مصر الجديدة', pay:'11,000', pay2:'14,000', unit:'ج.م / شهر', period:'شهري', mth:12500, mode:'دوام كامل', posted:'من 9 ساعات', apps:6, rate:'4.2', reviews:21, shift:'9 ساعات · صباحي', start:'أول الشهر',
   desc:'شركة توزيع في مصر الجديدة محتاجة محاسب للفواتير والخزنة والتقارير الشهرية. برنامج محاسبة موجود.',
   reqs:['بكالوريوس تجارة','خبرة محاسبة سنتين','إكسل كويس']},
  {id:'j30', t:'بائع موبايلات', co:'husseiny', b:'محل الحسيني', cat:'تجزئة', area:'شبرا', zone:'شبرا', pay:'5,500', pay2:'', unit:'ج.م / شهر', period:'شهري', mth:5500, mode:'دوام كامل', posted:'من 7 ساعات', apps:8, rate:'4.2', reviews:9, shift:'10 ساعات · مسائي', start:'فورًا',
   desc:'محل موبايلات في شبرا محتاج بائع يعرف يتعامل مع الزباين ويشرح الأجهزة. في نسبة على البيع.',
   reqs:['يعرف الموبايلات','أسلوب بيع','أمانة']}
];


/* كل القاهرة: المناطق بإحداثيات تقريبية، والمسافة بتتحسب بين المنطقتين */
const ZONES = [
  {n:'وسط البلد', g:'وسط القاهرة', lat:30.0444, lon:31.2357},
  {n:'جاردن سيتي', g:'وسط القاهرة', lat:30.0360, lon:31.2290},
  {n:'الزمالك', g:'وسط القاهرة', lat:30.0600, lon:31.2200},
  {n:'عابدين', g:'وسط القاهرة', lat:30.0450, lon:31.2470},
  {n:'الموسكي', g:'وسط القاهرة', lat:30.0520, lon:31.2480},
  {n:'بولاق أبو العلا', g:'وسط القاهرة', lat:30.0560, lon:31.2350},
  {n:'السيدة زينب', g:'وسط القاهرة', lat:30.0290, lon:31.2380},
  {n:'مصر القديمة', g:'وسط القاهرة', lat:30.0110, lon:31.2330},
  {n:'منيل الروضة', g:'وسط القاهرة', lat:30.0200, lon:31.2300},
  {n:'الدرب الأحمر', g:'وسط القاهرة', lat:30.0380, lon:31.2550},

  {n:'مدينة نصر', g:'شرق القاهرة', lat:30.0560, lon:31.3300},
  {n:'مصر الجديدة', g:'شرق القاهرة', lat:30.0900, lon:31.3250},
  {n:'العباسية', g:'شرق القاهرة', lat:30.0620, lon:31.2870},
  {n:'النزهة', g:'شرق القاهرة', lat:30.0950, lon:31.3400},
  {n:'عين شمس', g:'شرق القاهرة', lat:30.1300, lon:31.3200},
  {n:'المطرية', g:'شرق القاهرة', lat:30.1300, lon:31.2900},
  {n:'حدائق القبة', g:'شرق القاهرة', lat:30.0800, lon:31.2700},
  {n:'الزيتون', g:'شرق القاهرة', lat:30.1000, lon:31.2900},
  {n:'القاهرة الجديدة', g:'شرق القاهرة', lat:30.0300, lon:31.4700},
  {n:'الرحاب', g:'شرق القاهرة', lat:30.0600, lon:31.4900},
  {n:'مدينتي', g:'شرق القاهرة', lat:30.0800, lon:31.5700},

  {n:'شبرا', g:'شمال القاهرة', lat:30.1000, lon:31.2400},
  {n:'روض الفرج', g:'شمال القاهرة', lat:30.0900, lon:31.2400},
  {n:'الساحل', g:'شمال القاهرة', lat:30.1050, lon:31.2350},
  {n:'الزاوية الحمراء', g:'شمال القاهرة', lat:30.0900, lon:31.2600},
  {n:'الشرابية', g:'شمال القاهرة', lat:30.0800, lon:31.2500},
  {n:'الوايلي', g:'شمال القاهرة', lat:30.0700, lon:31.2700},
  {n:'الظاهر', g:'شمال القاهرة', lat:30.0600, lon:31.2600},

  {n:'المعادي', g:'جنوب القاهرة', lat:29.9600, lon:31.2500},
  {n:'زهراء المعادي', g:'جنوب القاهرة', lat:29.9700, lon:31.2800},
  {n:'دار السلام', g:'جنوب القاهرة', lat:29.9700, lon:31.2400},
  {n:'المقطم', g:'جنوب القاهرة', lat:30.0050, lon:31.3000},
  {n:'المعصرة', g:'جنوب القاهرة', lat:29.9000, lon:31.2800},
  {n:'15 مايو', g:'جنوب القاهرة', lat:29.8700, lon:31.2700},
  {n:'حلوان', g:'جنوب القاهرة', lat:29.8400, lon:31.3000},

  {n:'المهندسين', g:'الجيزة والقاهرة الكبرى', lat:30.0600, lon:31.2000},
  {n:'الدقي', g:'الجيزة والقاهرة الكبرى', lat:30.0380, lon:31.2000},
  {n:'العجوزة', g:'الجيزة والقاهرة الكبرى', lat:30.0500, lon:31.2100},
  {n:'الجيزة', g:'الجيزة والقاهرة الكبرى', lat:30.0100, lon:31.2100},
  {n:'إمبابة', g:'الجيزة والقاهرة الكبرى', lat:30.0800, lon:31.2000},
  {n:'فيصل', g:'الجيزة والقاهرة الكبرى', lat:30.0100, lon:31.1600},
  {n:'الهرم', g:'الجيزة والقاهرة الكبرى', lat:29.9900, lon:31.1500},
  {n:'6 أكتوبر', g:'الجيزة والقاهرة الكبرى', lat:29.9300, lon:30.9100},
  {n:'الشيخ زايد', g:'الجيزة والقاهرة الكبرى', lat:30.0100, lon:30.9700}
];
const ZGROUPS = ['وسط القاهرة','شرق القاهرة','شمال القاهرة','جنوب القاهرة','الجيزة والقاهرة الكبرى'];
const AREAS = ZONES.map(z=>z.n);
const PERIODS = ['يومي','شهري','بالحصة'];

function zoneOf(n){ for (let i=0;i<ZONES.length;i++) if (ZONES[i].n===n) return ZONES[i]; return null; }
function kmBetween(a,b){
  const R=6371, rad=Math.PI/180;
  const dLat=(b.lat-a.lat)*rad, dLon=(b.lon-a.lon)*rad;
  const s=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dLon/2)*Math.sin(dLon/2);
  return Math.round(2*R*Math.asin(Math.sqrt(s))*10)/10;
}
function kmFromMe(zoneName){
  const a=zoneOf(state.area), b=zoneOf(zoneName);
  if(!a||!b) return null;
  return kmBetween(a,b);
}
function kmOf(item){ return item && item.zone ? kmFromMe(item.zone) : null; }
function distLabel(item){
  if(!item.zone) return 'عن بُعد';
  const k=kmOf(item);
  if (k==null || k < 0.5) return '';
  return k+' كم';
}
function nearLabel(item){
  if(!item.zone) return 'شغل من البيت';
  const k=kmOf(item);
  if (k==null) return 'كل القاهرة';
  return k < 0.5 ? 'نفس المنطقة' : k+' كم منك';
}

/* people */
const PEOPLE = {
  p1:{name:'أحمد سمير', age:26, head:'كاشير وخدمة عملاء', area:'مدينة نصر، القاهرة', rating:'4.8', reviews:23,
    skills:['كاشير','خدمة عملاء','إدارة كاش','إكسل','باريستا','ترتيب مخزن'],
    exp:[{r:'كاشير',b:'كافيه سُلطان',d:'من 2024 لـ 2025',s:'وردية مسائية، كاشير إلكتروني وتقفيل يومي'},
         {r:'بائع',b:'سوبر ماركت الأمانة',d:'من 2022 لـ 2024',s:'قسم الجاف والترتيب والجرد'}],
    stats:[['18','تقديم'],['7','ردود'],['4','شغل خلص']],
    link:'shoghlana.link/ahmed.samir', phone:'01114765699', tone:0},
  p2:{name:'محمود عبد الله', age:24, head:'باريستا وكاشير', area:'المعادي، القاهرة', rating:'4.6', reviews:11,
    skills:['باريستا','كاشير','لاتيه آرت'], exp:[{r:'باريستا',b:'قهوة المعادي',d:'من 2023 لـ 2025',s:'ماكينة إسبريسو وطحن'}],
    stats:[['9','تقديم'],['4','ردود'],['2','شغل خلص']], link:'shoghlana.link/mahmoud.ab', phone:'01023456789', tone:1},
  p3:{name:'سارة إبراهيم', age:27, head:'كاشير وخدمة عملاء', area:'مدينة نصر، القاهرة', rating:'4.9', reviews:31,
    skills:['كاشير','خدمة عملاء','مبيعات','إكسل'], exp:[{r:'كاشير أول',b:'مخبز الدقي',d:'من 2022 لـ 2025',s:'تقفيل ورديات وتدريب الجديد'}],
    stats:[['22','تقديم'],['11','ردود'],['6','شغل خلص']], link:'shoghlana.link/sara.i', phone:'01234567890', tone:2},
  p4:{name:'يوسف حسن', age:22, head:'بائع ومخزن', area:'شبرا، القاهرة', rating:'4.3', reviews:8,
    skills:['بيع','ترتيب مخزن','توصيل'], exp:[{r:'بائع',b:'محل الحسيني',d:'من 2023 لـ 2024',s:'بيع وترتيب'}],
    stats:[['6','تقديم'],['2','ردود'],['1','شغل خلص']], link:'shoghlana.link/youssef.h', phone:'01555667788', tone:3}
};
const ME = PEOPLE.p1;
const APPLICANTS = [PEOPLE.p1, PEOPLE.p3, PEOPLE.p2, PEOPLE.p4];

const THREADS = [
  {id:'t1', biz:'كافيه الواحة', job:'كاشير · مدينة نصر', last:'نتقابل بكرة 5 العصر في الفرع', time:'2:12 ص', unread:1},
  {id:'t2', biz:'قهوة المعادي', job:'باريستا · المعادي', last:'شكراً لتقديمك، هنراجع ونرد عليك', time:'أمس', unread:0},
  {id:'t3', biz:'شركة النيل للتجارة', job:'مندوب مبيعات · مصر الجديدة', last:'ممكن تبعتلنا سيرتك الذاتية؟', time:'من يومين', unread:0}
];
const MSGS = {
  t1:[
    {o:'in', x:'أهلاً أحمد، شفنا تقديمك على وظيفة الكاشير. عندك خبرة في الكاشير الإلكتروني؟', t:'2:02 ص'},
    {o:'out', x:'أهلاً، أيوه. اشتغلت سنتين على الكاشير في كافيه سُلطان وسنة في سوبر ماركت.', t:'2:05 ص'},
    {o:'in', x:'تمام. الشغل مسائي من 4 لـ 12، تقدر تبدأ بكرة؟', t:'2:07 ص'},
    {o:'out', x:'أقدر أبدأ بكرة إن شاء الله.', t:'2:09 ص'},
    {o:'in', x:'خلاص. نتقابل بكرة 5 العصر في الفرع، عباس العقاد، مدينة نصر.', t:'2:12 ص'}
  ],
  t2:[
    {o:'in', x:'شكراً لتقديمك على وظيفة الباريستا. هنراجع البروفايل ونرد عليك خلال يومين.', t:'أمس'},
    {o:'out', x:'تمام، شكرًا. أنا جاهز لأي تجربة عمل.', t:'أمس'}
  ],
  t3:[
    {o:'in', x:'مساء الخير، ممكن تبعتلنا سيرتك الذاتية؟', t:'من يومين'},
    {o:'out', x:'أكيد، هبعتها على الإيميل حالاً.', t:'من يومين'}
  ]
};

const POSTS = [
  {id:'o1', who:'محمود عبد الله', key:'p2', type:'بيدور على شغل', area:'المعادي', zone:'المعادي', time:'من 25 دقيقة',
   src:'جروب وظايف المعادي', pay:'', replies:3,
   x:'أنا باحث عن شغل باريستا. خبرة سنتين على الماكينة، بسوق صباحي، وساكن المعادي. دار السلام مش مشكلة.'},
  {id:'o2', who:'أم هدى', key:null, type:'بيدور على حد يعمل حاجة', area:'شبرا', zone:'شبرا', time:'من ساعة',
   src:'جروب شبرا', pay:'500 ج.م', replies:6,
   x:'محتاجة حد يظبط مواسير الحمام النهاردة في شبرا. الدفع كاش 500 في اليوم. اللي فاضي النهاردة يكلمني.'},
  {id:'o3', who:'مطعم الشبراوي', key:null, type:'عرض شغلانة صغيرة', area:'وسط البلد', zone:'وسط البلد', time:'من ساعتين',
   src:'جروب وظايف وسط البلد', pay:'300 ج.م', replies:9,
   x:'محتاجين 2 توصيل الليلة في وسط البلد من 6 لـ 12. البنزين علينا و300 في الليلة.'},
  {id:'o4', who:'يوسف حسن', key:'p4', type:'بيدور على شغل', area:'شبرا', zone:'شبرا', time:'من 4 ساعات',
   src:'جروب شبرا', pay:'', replies:1,
   x:'باحث عن شغل مخزن أو بيع في شبرا. معايا رخصة وموتوسيكل وجاهز أبدأ بكرة.'},
  {id:'o5', who:'سنتر النخبة', key:null, type:'عرض شغلانة صغيرة', area:'مدينة نصر', zone:'مدينة نصر', time:'أمس',
   src:'جروب مدرسين القاهرة', pay:'350 ج.م / حصة', replies:4,
   x:'محتاجين مدرس رياضيات لإعدادي، 3 حصص في الأسبوع من 5 لـ 7، 350 الحصة. المجموعة 12 طالب.'},
  {id:'o6', who:'كريم فتحي', key:null, type:'بيدور على شغل', area:'عين شمس', zone:'عين شمس', time:'أمس',
   src:'جروب وظايف عين شمس', pay:'', replies:2,
   x:'باحث عن شغل توصيل أو مخزن في عين شمس والمطرية. معايا موتوسيكل ورخصة، وبشتغل أي وردية.'},
  {id:'o7', who:'ورشة النصر', key:null, type:'عرض شغلانة صغيرة', area:'المقطم', zone:'المقطم', time:'من يومين',
   src:'جروب وظايف المقطم', pay:'700 ج.م', replies:5,
   x:'محتاجين حد يعرف يركب مطابخ ألمونيوم بكرة في المقطم. 700 في اليوم والدفع آخر الشغل.'},
  {id:'o8', who:'نورا سامي', key:null, type:'بيدور على شغل', area:'المهندسين', zone:'المهندسين', time:'من يومين',
   src:'جروب وظايف المهندسين', pay:'', replies:3,
   x:'خريجة تجارة باحثة عن شغل استقبال أو سكرتارية في المهندسين والدقي. عندي خبرة سنة في عيادة.'},
  {id:'o9', who:'سوبر ماركت البركة', key:null, type:'عرض شغلانة صغيرة', area:'حلوان', zone:'حلوان', time:'من 3 أيام',
   src:'جروب وظايف حلوان', pay:'450 ج.م', replies:7,
   x:'محتاجين 2 بائع في سوبر ماركت بحلوان، وردية مسائية 8 ساعات، 450 في اليوم وأكل على المكان.'}
];

const SAVED = [
  {q:'كاشير · مدينة نصر', n:'5 نتائج جديدة', on:true},
  {q:'تصميم · عن بُعد', n:'نتيجتين جديدتين', on:true},
  {q:'سباك · شبرا', n:'تنبيه عند نزول فرصة', on:false}
];

const state = {
  applied:{}, gigApplied:{}, todayOnly:false, todayEmpty:false,
  reveals:0, adminOk:false, payPlan:'m', adminSubs:{},
  filters:{sector:'الكل', area:'الكل', gov:'الكل', type:'الكل', pay:'الكل'}, q:'',
  jobs:JOBS.slice(), posts:POSTS.slice(), posted:false, sort:'الأحدث',
  msgs:JSON.parse(JSON.stringify(MSGS)), thread:'t1',
  area:(function(){ try { return localStorage.getItem('app-area'); } catch(e){ return null; } })(),
  askedLoc:false, locMode:'area', draftDistrict:null, google:null,
  settings:{},        /* إعدادات المنصة من جدول app_settings · subs_gate وأمثالها */
  user:null
};
if (state.area) state.sort = 'الأقرب';
/* logo */
const LOGO='assets/logo-icon.png';
const APEX_A='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDcuMiA2MDcuMiIgd2lkdGg9IjYwNy4yIiBoZWlnaHQ9IjYwNy4yIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MC43Miw5OC4xMCkiIGZpbGw9IiNGRjRCMTIiPjxwYXRoIGQ9Ik0yNTMuMDAsMC4wMCBMMC4wMCw0MTEuMDAgTDU2LjAwLDQxMS4wMCBMMjUzLjAwLDkxLjAwIEw0NTAuMDAsNDExLjAwIEw1MDYuMDAsNDExLjAwIFoiLz48cGF0aCBkPSJNMjUzLjAwLDI4OS4wMCBMNzYuMDAsNDExLjAwIEwxMzMuMDAsNDExLjAwIEwyNTMuMDAsMzI4LjAwIEwzNzMuMDAsNDExLjAwIEw0MzAuMDAsNDExLjAwIFoiLz48L2c+PC9zdmc+';
const APEX_EMBLEM='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMTAxMDE0IiBkPSJNMS4wMCwxMDAuMDAgYTk5LjAwLDk5LjAwIDAgMSwwIDE5OC4wMCwwIGE5OS4wMCw5OS4wMCAwIDEsMCAtMTk4LjAwLDAgTTUuNTAsMTAwLjAwIGE5NC41MCw5NC41MCAwIDEsMCAxODkuMDAsMCBhOTQuNTAsOTQuNTAgMCAxLDAgLTE4OS4wMCwwIi8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMTAxMDE0IiBkPSJNMTEuNDAsMTAwLjAwIGE4OC42MCw4OC42MCAwIDEsMCAxNzcuMjAsMCBhODguNjAsODguNjAgMCAxLDAgLTE3Ny4yMCwwIE0xMi40MCwxMDAuMDAgYTg3LjYwLDg3LjYwIDAgMSwwIDE3NS4yMCwwIGE4Ny42MCw4Ny42MCAwIDEsMCAtMTc1LjIwLDAiLz48ZyBmaWxsPSIjRkY0QjEyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNS4wMCwyNC4wMCkgc2NhbGUoMC4yNTY5MikiPjxwYXRoIGQ9Ik0yNTMuMDAsMC4wMCBMMC4wMCw0MTEuMDAgTDU2LjAwLDQxMS4wMCBMMjUzLjAwLDkxLjAwIEw0NTAuMDAsNDExLjAwIEw1MDYuMDAsNDExLjAwIFoiLz48cGF0aCBkPSJNMjUzLjAwLDI4OS4wMCBMNzYuMDAsNDExLjAwIEwxMzMuMDAsNDExLjAwIEwyNTMuMDAsMzI4LjAwIEwzNzMuMDAsNDExLjAwIEw0MzAuMDAsNDExLjAwIFoiLz48L2c+PHBhdGggZmlsbD0iIzEwMTAxNCIgZD0iTTUzLjQxNzk2ODc1IC0xMy4yODEyNUgyNC4wMjM0Mzc1TDE5LjM4NDc2NTYyNSAwLjBIMC40ODgyODEyNUwyNy40OTAyMzQzNzUgLTcyLjkwMDM5MDYyNUg0OS45MDIzNDM3NUw3Ni45MDQyOTY4NzUgMC4wSDU4LjAwNzgxMjVaTTI4LjcxMDkzNzUgLTI2LjgwNjY0MDYyNUg0OC42ODE2NDA2MjVMMzguNzIwNzAzMTI1IC01NS44MTA1NDY4NzVaIE0xMTYuNTcyMjY1NjI1IC03Mi45MDAzOTA2MjVIMTQ3Ljc3MzQzNzVRMTYxLjY4OTQ1MzEyNSAtNzIuOTAwMzkwNjI1IDE2OS4xMzU3NDIxODc1IC02Ni43MjM2MzI4MTI1UTE3Ni41ODIwMzEyNSAtNjAuNTQ2ODc1IDE3Ni41ODIwMzEyNSAtNDkuMTIxMDkzNzVRMTc2LjU4MjAzMTI1IC0zNy42NDY0ODQzNzUgMTY5LjEzNTc0MjE4NzUgLTMxLjQ2OTcyNjU2MjVRMTYxLjY4OTQ1MzEyNSAtMjUuMjkyOTY4NzUgMTQ3Ljc3MzQzNzUgLTI1LjI5Mjk2ODc1SDEzNS4zNzEwOTM3NVYwLjBIMTE2LjU3MjI2NTYyNVpNMTM1LjM3MTA5Mzc1IC01OS4yNzczNDM3NVYtMzguOTE2MDE1NjI1SDE0NS43NzE0ODQzNzVRMTUxLjI0MDIzNDM3NSAtMzguOTE2MDE1NjI1IDE1NC4yMTg3NSAtNDEuNTc3MTQ4NDM3NVExNTcuMTk3MjY1NjI1IC00NC4yMzgyODEyNSAxNTcuMTk3MjY1NjI1IC00OS4xMjEwOTM3NVExNTcuMTk3MjY1NjI1IC01NC4wMDM5MDYyNSAxNTQuMjE4NzUgLTU2LjY0MDYyNVExNTEuMjQwMjM0Mzc1IC01OS4yNzczNDM3NSAxNDUuNzcxNDg0Mzc1IC01OS4yNzczNDM3NVogTTIxOS44NjMyODEyNSAtNzIuOTAwMzkwNjI1SDI3MC41OTU3MDMxMjVWLTU4LjY5MTQwNjI1SDIzOC42NjIxMDkzNzVWLTQ1LjExNzE4NzVIMjY4LjY5MTQwNjI1Vi0zMC45MDgyMDMxMjVIMjM4LjY2MjEwOTM3NVYtMTQuMjA4OTg0Mzc1SDI3MS42Njk5MjE4NzVWMC4wSDIxOS44NjMyODEyNVogTTM1OC43OTg4MjgxMjUgLTM3LjIwNzAzMTI1IDM4NC4wOTE3OTY4NzUgMC4wSDM2NC41MTE3MTg3NUwzNDcuNDcwNzAzMTI1IC0yNC45MDIzNDM3NUwzMzAuNTc2MTcxODc1IDAuMEgzMTAuODk4NDM3NUwzMzYuMTkxNDA2MjUgLTM3LjIwNzAzMTI1TDMxMS44NzUgLTcyLjkwMDM5MDYyNUgzMzEuNTAzOTA2MjVMMzQ3LjQ3MDcwMzEyNSAtNDkuNDE0MDYyNUwzNjMuMzg4NjcxODc1IC03Mi45MDAzOTA2MjVIMzgzLjExNTIzNDM3NVoiIHRyYW5zZm9ybT0ibWF0cml4KDAuMjA1NzYsMC4wMDAwMCwwLjAwMDAwLDAuMjA1NzYsNjAuNDMsMTU1LjAwKSIvPjxwYXRoIGZpbGw9IiMxMDEwMTQiIGQ9Ik01OS45MTIxMDkzNzUgLTcwLjYwNTQ2ODc1Vi01NS4xNzU3ODEyNVE1My45MDYyNSAtNTcuODYxMzI4MTI1IDQ4LjE5MzM1OTM3NSAtNTkuMjI4NTE1NjI1UTQyLjQ4MDQ2ODc1IC02MC41OTU3MDMxMjUgMzcuNDAyMzQzNzUgLTYwLjU5NTcwMzEyNVEzMC42NjQwNjI1IC02MC41OTU3MDMxMjUgMjcuNDQxNDA2MjUgLTU4Ljc0MDIzNDM3NVEyNC4yMTg3NSAtNTYuODg0NzY1NjI1IDI0LjIxODc1IC01Mi45Nzg1MTU2MjVRMjQuMjE4NzUgLTUwLjA0ODgyODEyNSAyNi4zOTE2MDE1NjI1IC00OC40MTMwODU5Mzc1UTI4LjU2NDQ1MzEyNSAtNDYuNzc3MzQzNzUgMzQuMjc3MzQzNzUgLTQ1LjYwNTQ2ODc1TDQyLjI4NTE1NjI1IC00My45OTQxNDA2MjVRNTQuNDQzMzU5Mzc1IC00MS41NTI3MzQzNzUgNTkuNTcwMzEyNSAtMzYuNTcyMjY1NjI1UTY0LjY5NzI2NTYyNSAtMzEuNTkxNzk2ODc1IDY0LjY5NzI2NTYyNSAtMjIuNDEyMTA5Mzc1UTY0LjY5NzI2NTYyNSAtMTAuMzUxNTYyNSA1Ny41NDM5NDUzMTI1IC00LjQ2Nzc3MzQzNzVRNTAuMzkwNjI1IDEuNDE2MDE1NjI1IDM1LjY5MzM1OTM3NSAxLjQxNjAxNTYyNVEyOC43NTk3NjU2MjUgMS40MTYwMTU2MjUgMjEuNzc3MzQzNzUgMC4wOTc2NTYyNVExNC43OTQ5MjE4NzUgLTEuMjIwNzAzMTI1IDcuODEyNSAtMy44MDg1OTM3NVYtMTkuNjc3NzM0Mzc1UTE0Ljc5NDkyMTg3NSAtMTUuOTY2Nzk2ODc1IDIxLjMxMzQ3NjU2MjUgLTE0LjA4NjkxNDA2MjVRMjcuODMyMDMxMjUgLTEyLjIwNzAzMTI1IDMzLjg4NjcxODc1IC0xMi4yMDcwMzEyNVE0MC4wMzkwNjI1IC0xMi4yMDcwMzEyNSA0My4zMTA1NDY4NzUgLTE0LjI1NzgxMjVRNDYuNTgyMDMxMjUgLTE2LjMwODU5Mzc1IDQ2LjU4MjAzMTI1IC0yMC4xMTcxODc1UTQ2LjU4MjAzMTI1IC0yMy41MzUxNTYyNSA0NC4zNjAzNTE1NjI1IC0yNS4zOTA2MjVRNDIuMTM4NjcxODc1IC0yNy4yNDYwOTM3NSAzNS40OTgwNDY4NzUgLTI4LjcxMDkzNzVMMjguMjIyNjU2MjUgLTMwLjMyMjI2NTYyNVExNy4yODUxNTYyNSAtMzIuNjY2MDE1NjI1IDEyLjIzMTQ0NTMxMjUgLTM3Ljc5Mjk2ODc1UTcuMTc3NzM0Mzc1IC00Mi45MTk5MjE4NzUgNy4xNzc3MzQzNzUgLTUxLjYxMTMyODEyNVE3LjE3NzczNDM3NSAtNjIuNSAxNC4yMDg5ODQzNzUgLTY4LjM1OTM3NVEyMS4yNDAyMzQzNzUgLTc0LjIxODc1IDM0LjQyMzgyODEyNSAtNzQuMjE4NzVRNDAuNDI5Njg3NSAtNzQuMjE4NzUgNDYuNzc3MzQzNzUgLTczLjMxNTQyOTY4NzVRNTMuMTI1IC03Mi40MTIxMDkzNzUgNTkuOTEyMTA5Mzc1IC03MC42MDU0Njg3NVogTTEyNi4wNDQ5MjE4NzUgLTcyLjkwMDM5MDYyNUgxNDYuNjAxNTYyNUwxNjMuMjAzMTI1IC00Ni45MjM4MjgxMjVMMTc5LjgwNDY4NzUgLTcyLjkwMDM5MDYyNUgyMDAuNDEwMTU2MjVMMTcyLjYyNjk1MzEyNSAtMzAuNzEyODkwNjI1VjAuMEgxNTMuODI4MTI1Vi0zMC43MTI4OTA2MjVaIE0zMTQuMzQ1NzAzMTI1IC03MC42MDU0Njg3NVYtNTUuMTc1NzgxMjVRMzA4LjMzOTg0Mzc1IC01Ny44NjEzMjgxMjUgMzAyLjYyNjk1MzEyNSAtNTkuMjI4NTE1NjI1UTI5Ni45MTQwNjI1IC02MC41OTU3MDMxMjUgMjkxLjgzNTkzNzUgLTYwLjU5NTcwMzEyNVEyODUuMDk3NjU2MjUgLTYwLjU5NTcwMzEyNSAyODEuODc1IC01OC43NDAyMzQzNzVRMjc4LjY1MjM0Mzc1IC01Ni44ODQ3NjU2MjUgMjc4LjY1MjM0Mzc1IC01Mi45Nzg1MTU2MjVRMjc4LjY1MjM0Mzc1IC01MC4wNDg4MjgxMjUgMjgwLjgyNTE5NTMxMjUgLTQ4LjQxMzA4NTkzNzVRMjgyLjk5ODA0Njg3NSAtNDYuNzc3MzQzNzUgMjg4LjcxMDkzNzUgLTQ1LjYwNTQ2ODc1TDI5Ni43MTg3NSAtNDMuOTk0MTQwNjI1UTMwOC44NzY5NTMxMjUgLTQxLjU1MjczNDM3NSAzMTQuMDAzOTA2MjUgLTM2LjU3MjI2NTYyNVEzMTkuMTMwODU5Mzc1IC0zMS41OTE3OTY4NzUgMzE5LjEzMDg1OTM3NSAtMjIuNDEyMTA5Mzc1UTMxOS4xMzA4NTkzNzUgLTEwLjM1MTU2MjUgMzExLjk3NzUzOTA2MjUgLTQuNDY3NzczNDM3NVEzMDQuODI0MjE4NzUgMS40MTYwMTU2MjUgMjkwLjEyNjk1MzEyNSAxLjQxNjAxNTYyNVEyODMuMTkzMzU5Mzc1IDEuNDE2MDE1NjI1IDI3Ni4yMTA5Mzc1IDAuMDk3NjU2MjVRMjY5LjIyODUxNTYyNSAtMS4yMjA3MDMxMjUgMjYyLjI0NjA5Mzc1IC0zLjgwODU5Mzc1Vi0xOS42Nzc3MzQzNzVRMjY5LjIyODUxNTYyNSAtMTUuOTY2Nzk2ODc1IDI3NS43NDcwNzAzMTI1IC0xNC4wODY5MTQwNjI1UTI4Mi4yNjU2MjUgLTEyLjIwNzAzMTI1IDI4OC4zMjAzMTI1IC0xMi4yMDcwMzEyNVEyOTQuNDcyNjU2MjUgLTEyLjIwNzAzMTI1IDI5Ny43NDQxNDA2MjUgLTE0LjI1NzgxMjVRMzAxLjAxNTYyNSAtMTYuMzA4NTkzNzUgMzAxLjAxNTYyNSAtMjAuMTE3MTg3NVEzMDEuMDE1NjI1IC0yMy41MzUxNTYyNSAyOTguNzkzOTQ1MzEyNSAtMjUuMzkwNjI1UTI5Ni41NzIyNjU2MjUgLTI3LjI0NjA5Mzc1IDI4OS45MzE2NDA2MjUgLTI4LjcxMDkzNzVMMjgyLjY1NjI1IC0zMC4zMjIyNjU2MjVRMjcxLjcxODc1IC0zMi42NjYwMTU2MjUgMjY2LjY2NTAzOTA2MjUgLTM3Ljc5Mjk2ODc1UTI2MS42MTEzMjgxMjUgLTQyLjkxOTkyMTg3NSAyNjEuNjExMzI4MTI1IC01MS42MTEzMjgxMjVRMjYxLjYxMTMyODEyNSAtNjIuNSAyNjguNjQyNTc4MTI1IC02OC4zNTkzNzVRMjc1LjY3MzgyODEyNSAtNzQuMjE4NzUgMjg4Ljg1NzQyMTg3NSAtNzQuMjE4NzVRMjk0Ljg2MzI4MTI1IC03NC4yMTg3NSAzMDEuMjEwOTM3NSAtNzMuMzE1NDI5Njg3NVEzMDcuNTU4NTkzNzUgLTcyLjQxMjEwOTM3NSAzMTQuMzQ1NzAzMTI1IC03MC42MDU0Njg3NVogTTM4MS45NDMzNTkzNzUgLTcyLjkwMDM5MDYyNUg0NDkuMTMwODU5Mzc1Vi01OC42OTE0MDYyNUg0MjQuOTYwOTM3NVYwLjBINDA2LjE2MjEwOTM3NVYtNTguNjkxNDA2MjVIMzgxLjk0MzM1OTM3NVogTTUxMy44NDc2NTYyNSAtNzIuOTAwMzkwNjI1SDU2NC41ODAwNzgxMjVWLTU4LjY5MTQwNjI1SDUzMi42NDY0ODQzNzVWLTQ1LjExNzE4NzVINTYyLjY3NTc4MTI1Vi0zMC45MDgyMDMxMjVINTMyLjY0NjQ4NDM3NVYtMTQuMjA4OTg0Mzc1SDU2NS42NTQyOTY4NzVWMC4wSDUxMy44NDc2NTYyNVogTTYzNy4xNTgyMDMxMjUgLTcyLjkwMDM5MDYyNUg2NjEuMDgzOTg0Mzc1TDY3Ny42ODU1NDY4NzUgLTMzLjg4NjcxODc1TDY5NC4zODQ3NjU2MjUgLTcyLjkwMDM5MDYyNUg3MTguMjYxNzE4NzVWMC4wSDcwMC40ODgyODEyNVYtNTMuMzIwMzEyNUw2ODMuNjkxNDA2MjUgLTE0LjAxMzY3MTg3NUg2NzEuNzc3MzQzNzVMNjU0Ljk4MDQ2ODc1IC01My4zMjAzMTI1VjAuMEg2MzcuMTU4MjAzMTI1WiBNODQyLjQwMjM0Mzc1IC03MC42MDU0Njg3NVYtNTUuMTc1NzgxMjVRODM2LjM5NjQ4NDM3NSAtNTcuODYxMzI4MTI1IDgzMC42ODM1OTM3NSAtNTkuMjI4NTE1NjI1UTgyNC45NzA3MDMxMjUgLTYwLjU5NTcwMzEyNSA4MTkuODkyNTc4MTI1IC02MC41OTU3MDMxMjVRODEzLjE1NDI5Njg3NSAtNjAuNTk1NzAzMTI1IDgwOS45MzE2NDA2MjUgLTU4Ljc0MDIzNDM3NVE4MDYuNzA4OTg0Mzc1IC01Ni44ODQ3NjU2MjUgODA2LjcwODk4NDM3NSAtNTIuOTc4NTE1NjI1UTgwNi43MDg5ODQzNzUgLTUwLjA0ODgyODEyNSA4MDguODgxODM1OTM3NSAtNDguNDEzMDg1OTM3NVE4MTEuMDU0Njg3NSAtNDYuNzc3MzQzNzUgODE2Ljc2NzU3ODEyNSAtNDUuNjA1NDY4NzVMODI0Ljc3NTM5MDYyNSAtNDMuOTk0MTQwNjI1UTgzNi45MzM1OTM3NSAtNDEuNTUyNzM0Mzc1IDg0Mi4wNjA1NDY4NzUgLTM2LjU3MjI2NTYyNVE4NDcuMTg3NSAtMzEuNTkxNzk2ODc1IDg0Ny4xODc1IC0yMi40MTIxMDkzNzVRODQ3LjE4NzUgLTEwLjM1MTU2MjUgODQwLjAzNDE3OTY4NzUgLTQuNDY3NzczNDM3NVE4MzIuODgwODU5Mzc1IDEuNDE2MDE1NjI1IDgxOC4xODM1OTM3NSAxLjQxNjAxNTYyNVE4MTEuMjUgMS40MTYwMTU2MjUgODA0LjI2NzU3ODEyNSAwLjA5NzY1NjI1UTc5Ny4yODUxNTYyNSAtMS4yMjA3MDMxMjUgNzkwLjMwMjczNDM3NSAtMy44MDg1OTM3NVYtMTkuNjc3NzM0Mzc1UTc5Ny4yODUxNTYyNSAtMTUuOTY2Nzk2ODc1IDgwMy44MDM3MTA5Mzc1IC0xNC4wODY5MTQwNjI1UTgxMC4zMjIyNjU2MjUgLTEyLjIwNzAzMTI1IDgxNi4zNzY5NTMxMjUgLTEyLjIwNzAzMTI1UTgyMi41MjkyOTY4NzUgLTEyLjIwNzAzMTI1IDgyNS44MDA3ODEyNSAtMTQuMjU3ODEyNVE4MjkuMDcyMjY1NjI1IC0xNi4zMDg1OTM3NSA4MjkuMDcyMjY1NjI1IC0yMC4xMTcxODc1UTgyOS4wNzIyNjU2MjUgLTIzLjUzNTE1NjI1IDgyNi44NTA1ODU5Mzc1IC0yNS4zOTA2MjVRODI0LjYyODkwNjI1IC0yNy4yNDYwOTM3NSA4MTcuOTg4MjgxMjUgLTI4LjcxMDkzNzVMODEwLjcxMjg5MDYyNSAtMzAuMzIyMjY1NjI1UTc5OS43NzUzOTA2MjUgLTMyLjY2NjAxNTYyNSA3OTQuNzIxNjc5Njg3NSAtMzcuNzkyOTY4NzVRNzg5LjY2Nzk2ODc1IC00Mi45MTk5MjE4NzUgNzg5LjY2Nzk2ODc1IC01MS42MTEzMjgxMjVRNzg5LjY2Nzk2ODc1IC02Mi41IDc5Ni42OTkyMTg3NSAtNjguMzU5Mzc1UTgwMy43MzA0Njg3NSAtNzQuMjE4NzUgODE2LjkxNDA2MjUgLTc0LjIxODc1UTgyMi45MTk5MjE4NzUgLTc0LjIxODc1IDgyOS4yNjc1NzgxMjUgLTczLjMxNTQyOTY4NzVRODM1LjYxNTIzNDM3NSAtNzIuNDEyMTA5Mzc1IDg0Mi40MDIzNDM3NSAtNzAuNjA1NDY4NzVaIiB0cmFuc2Zvcm09Im1hdHJpeCgwLjA5Nzg0LDAuMDAwMDAsMC4wMDAwMCwwLjA5Nzg0LDU4LjIxLDE2Ny4yNikiLz48cmVjdCB4PSI1OCIgeT0iMTc4LjIiIHdpZHRoPSIzNCIgaGVpZ2h0PSIxLjYiIGZpbGw9IiMxMDEwMTQiLz48cmVjdCB4PSIxMDgiIHk9IjE3OC4yIiB3aWR0aD0iMzQiIGhlaWdodD0iMS42IiBmaWxsPSIjMTAxMDE0Ii8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTc5IiByPSIxLjkiIGZpbGw9IiNGRjRCMTIiLz48L3N2Zz4=';
const APP_VERSION='0.9.66';
const SUP_WA='201019133093', SUP_WA_SHOW='0101 913 3093', SUP_MAIL='alaaadelsaad88@gmail.com';
const SUP_WA_LINK='https://wa.me/'+SUP_WA+'?text='+encodeURIComponent('أنا من تطبيق شغلانة ليك ومحتاج مساعدة');
const SUP_MAIL_LINK='mailto:'+SUP_MAIL+'?subject='+encodeURIComponent('مساعدة · شغلانة ليك');
const LOGO_LG='assets/logo-lockup.png';

if (location.search.indexOf('anim=off')>=0) document.documentElement.classList.add('noanim');
/* ================= avatars & photo tiles ================= */
const TONES = [['#F6F6F4','#D6D6D2','#151517'],['#F2F2EF','#CFCFCB','#1C1C1F'],
               ['#FAFAF8','#DEDEDA','#101012'],['#EFEFEC','#C7C7C3','#1A1A1D']];
function avatar(key, cls){
  const p = PEOPLE[key] || {tone:0};
  const t = TONES[p.tone % TONES.length];
  const id = 'av' + key + (cls||'');
  return '<div class="avatar '+(cls||'')+'"><svg viewBox="0 0 100 100" aria-hidden="true">'+
    '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1">'+
    '<stop offset="0" stop-color="'+t[0]+'"/><stop offset="1" stop-color="'+t[1]+'"/></linearGradient></defs>'+
    '<rect width="100" height="100" fill="url(#'+id+')"/>'+
    '<circle cx="50" cy="38" r="16.5" fill="'+t[2]+'" opacity=".88"/>'+
    '<path d="M19 100c2.4-19.5 15-30 31-30s28.6 10.5 31 30z" fill="'+t[2]+'" opacity=".88"/>'+
    '<path d="M34 33c0-10 7-17 16-17s16 7 16 17c0-4-6-7-16-7s-16 3-16 7z" fill="'+t[2]+'" opacity=".5"/>'+
    '</svg></div>';
}
function initialAvatar(name, cls){
  const ch = name.trim().charAt(0);
  return '<div class="avatar '+(cls||'')+'" style="display:grid;place-items:center;background:linear-gradient(160deg,#FBFBF9,#D8D8D4)">'+
    '<span style="font-size:'+(cls==='sm'?15:20)+'px;font-weight:700;color:rgba(10,10,11,.65)">'+esc(ch)+'</span></div>';
}
const PHOTOS = [
  {k:'pos', label:'شغل الكاشير', body:'<rect x="26" y="30" width="48" height="34" rx="4"/><path d="M32 40h22M32 48h14"/><circle cx="66" cy="52" r="4"/><path d="M22 72h56"/><path d="M38 64h24"/>'},
  {k:'cup', label:'الباريستا', body:'<path d="M38 34h24v18a12 12 0 0 1-24 0z"/><path d="M62 38h6a7 7 0 0 1 0 14h-6"/><path d="M40 26c0-3 3-3 3-6M50 26c0-3 3-3 3-6"/><path d="M32 74h36"/>'},
  {k:'shelf', label:'ترتيب المخزن', body:'<path d="M26 30h48M26 52h48M26 74h48"/><rect x="31" y="34" width="13" height="14" rx="2"/><rect x="50" y="34" width="19" height="14" rx="2"/><rect x="31" y="56" width="22" height="14" rx="2"/><rect x="59" y="56" width="10" height="14" rx="2"/>'}
];
function photoTile(ph, i){
  return '<div class="photo"><div class="frame"><svg viewBox="0 0 100 100" aria-hidden="true">'+
    '<defs><linearGradient id="ph'+i+'" x1="0" y1="0" x2="1" y2="1">'+
    '<stop offset="0" stop-color="#FBFBF9"/><stop offset="1" stop-color="#D9D9D5"/></linearGradient></defs>'+
    '<rect width="100" height="100" fill="url(#ph'+i+')"/>'+
    '<g fill="none" stroke="rgba(10,10,11,.62)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+ph.body+'</g>'+
    '</svg></div><span>'+ph.label+'</span></div>';
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ================= shared pieces ================= */
/* مين يقدر يكتب بوست؟ نفس المصدر للزراير كلها:
   جلسة حقيقية (SH.me.profile) أو حساب محلي في وضع التجربة */
function postMe(){
  return (window.SH && SH.me && SH.me.profile) || (state.user && state.user.profile) || null;
}
function canPost(){ return !!postMe(); }

/* مين بيشوف زرار «إنشاء بوست» في الهيدر؟
   حساب المطوّر دايماً، والشركة بس لما اشتراكها ساري. */
/* عدد البوستات اللي الشركة نشرتها · بيتحسب على السيرفر */
const FREE_POSTS_COMPANY = 3;
function postsUsedByMe(){
  return (window.SH && typeof SH.myPosts === 'number') ? SH.myPosts : 0;
}
/* الشركة: 3 بوستات مجانية الأول، وبعدهم لازم اشتراك ساري.
   وحساب الشركة لازم يكون متوافق عليه الأول — الموافقة يدوية من صاحب التطبيق. */
function companyApproved(){ const u = state.user || {}; return u.role !== 'company' || u.approved !== false; }
function companyCanPost(){ return companyApproved() && (subsOpen() || isSub() || postsUsedByMe() < FREE_POSTS_COMPANY); }

function postHeaderCta(){
  const p = postMe();
  if (!p) return false;
  if (p.role === 'admin') return true;
  return p.role === 'company' && companyCanPost();
}
/* مين يقدر ينشر أصلاً؟ الباحث دايماً، والشركة (٣ مجاني أو اشتراك)، والمطوّر دايماً. */
function postAllowed(){
  const p = postMe();
  if (!p) return false;
  if (p.role === 'admin') return true;
  if (p.role === 'company') return companyCanPost();
  return true;
}

function notifUnread(){ return (window.SH && SH.notifs && SH.notifs.unread) || 0; }

/* ================= مشاهدات البوستات ================= */
/* الزائر بياخد مفتاح عشوائي محفوظ على جهازه — بيتحسب في العدد من غير هوية */
function visitorKey(){
  try {
    let k = localStorage.getItem('shoghlana-visitor');
    if (!k) { k = 'v' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('shoghlana-visitor', k); }
    return k;
  } catch (e) { return 'vanon'; }
}
/* مين يشوف مشاهدات البوست: صاحب البوست والأدمن بس */
function canSeeViews(p){
  const u = state.user || {};
  if (!p || !p.id) return false;
  if (u.role === 'admin') return true;
  return !!(u.id && p.author_id && p.author_id === u.id);
}
function viewCountOf(id){ return (window.SH && SH.viewCount && SH.viewCount[id]) || 0; }
/* بنسجل المشاهدة لما الكارت يبان فعلاً في الشاشة، مرة واحدة في اليوم للسيرفر */
function markPostViews(){
  const cards = document.querySelectorAll('#view .post[data-post]');
  if (!cards.length || typeof IntersectionObserver !== 'function') return;
  const seen = {};
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      const id = en.target.getAttribute('data-post');
      if (!id || seen[id]) return;
      seen[id] = 1;
      io.unobserve(en.target);
      try { API.recordPostView(id, visitorKey()).catch(function () {}); } catch (e) {}
    });
  }, { threshold: 0.5 });
  Array.prototype.forEach.call(cards, function (c) { io.observe(c); });
}
/* زرار المشاهدات: قفل الحدث في مرحلة الـcapture قبل أي معترض تاني */
document.addEventListener('click', function (ev) {
  const b = ev.target && ev.target.closest ? ev.target.closest('[data-views]') : null;
  if (!b) return;
  ev.preventDefault(); ev.stopPropagation();
  openViewsSheet(b.getAttribute('data-views'));
}, true);
async function openViewsSheet(postId){
  let rows = [];
  try { rows = await API.postViews(postId); } catch (e) { rows = []; }
  const list = rows.length
    ? rows.map(function (r) {
        const v = r.viewer || null;
        const nm = (v && v.name) ? v.name : 'زائر';
        const ar = v ? (v.district || 'من غير منطقة') : 'من غير حساب';
        return '<div class="viewrow"><div class="vw"><b>' + esc(nm) + '</b><span>' + esc(ar) + '</span></div>' +
          '<span class="vwt">' + esc(relTime(r.created_at)) + '</span></div>';
      }).join('')
    : '<p class="sheetp">لسه محدش شاف البوست ده.</p>';
  showSheet(
    '<div class="sheeth">' + ic('eye', 18) + '<b>' + rows.length + ' مشاهدة</b></div>' +
    '<p class="sheetp">كل واحد بيتحسب مرة واحدة في اليوم. اللي مش داخل بحساب بيظهر باسم «زائر» من غير هوية.</p>' +
    '<div class="sheetlist">' + list + '</div>' +
    '<button class="btn ghost" data-close style="margin-top:12px">تمام</button>'
  );
}
function topbar(title, opts){
  opts = opts || {};
  const back = opts.back ? '<button class="iconbtn" data-back>'+ic('back',18)+'</button>' : '';
  const nbad = (opts.badge > 0)
    ? '<span class="nbadge">'+(opts.badge > 9 ? '9+' : opts.badge)+'</span>' : '';
  const act = opts.action
    ? (opts.actionText
        ? '<button class="topcta"'+(opts.actionAttr||'')+'>'+ic(opts.action,16,2.2)+'<span>'+esc(opts.actionText)+'</span></button>'
        : '<button class="iconbtn '+(opts.solid?'solid':'')+'"'+(opts.actionAttr||'')+'>'+ic(opts.action,19)+nbad+'</button>')
    : '';
  if (opts.big) {
    return '<header class="topbar">'+
      '<div style="flex:1;min-width:0">'+
        '<div class="brand">'+(opts.brand?('<i></i>'+esc(opts.brand)):'<img src="'+LOGO+'" alt="شغلانة ليك">')+
          (opts.hello?'<span class="hello">'+esc(opts.hello)+'</span>':'')+'</div>'+
        '<h1 class="h1">'+esc(title)+'</h1>'+
        (opts.sub?'<p class="sub">'+opts.sub+'</p>':'')+
      '</div>'+act+'</header>';
  }
  return '<header class="topbar compact">'+back+'<div style="flex:1;min-width:0"><h2 class="h2c">'+esc(title)+'</h2></div>'+act+'</header>';
}
function seg(active){
  return '<div class="seg">'+
    '<a href="#/board" class="'+(active==='jobs'?'on':'')+'">فرص</a>'+
    '<a href="#/posts" class="'+(active==='posts'?'on':'')+'">منشورات</a></div>';
}
function boardLocText(){
  const f = state.filters || {};
  if (f.area && f.area !== 'الكل') return SHOGHLANA_AREAS.label(f.area, (f.gov && f.gov !== 'الكل') ? f.gov : null);
  if (f.gov && f.gov !== 'الكل') return 'محافظة ' + f.gov;
  if (state.area) return SHOGHLANA_AREAS.label(state.area, state.gov);
  return 'كل المحافظات';
}
function locChip(){
  const f = state.filters;
  const on = f.gov !== 'الكل' || f.area !== 'الكل';
  if (on) {
    const label = (f.gov !== 'الكل' && f.area === 'الكل') ? ('كل ' + f.gov) : boardLocText();
    return '<button class="locchip on" data-loc>'+ic('pin',14)+'<span>بتشوف:</span> <b>'+esc(label)+'</b>'+
      '<span class="ch">تغيير</span></button>';
  }
  if (!state.area) return '<button class="locchip" data-loc>'+ic('pin',14)+'<span>بتشوف:</span> <b>كل المحافظات</b>'+
    '<span class="ch">اختار منطقتك</span></button>';
  return '<button class="locchip" data-loc>'+ic('pin',14)+'<span>قريب منك:</span> <b>'+esc(SHOGHLANA_AREAS.label(state.area, state.gov))+'</b>'+
    '<span class="ch">تغيير</span></button>';
}

/* ================= screens ================= */
function scrBoard(id){
  const f = state.filters, list = visibleJobs();
  const pill = (k, label) => {
    const on = f[k] !== 'الكل';
    return '<button class="pill '+(on?'on':'')+'" data-filter="'+k+'">'+esc(on?f[k]:label)+
      '<span class="car">'+ic('chevD',15,2)+'</span></button>';
  };
  const hello = (state.user && state.user.signed)
    ? ('أهلاً ' + String(state.user.name||'').split(' ')[0] + ' · ' + boardLocText())
    : '';
  const anyFilter = Object.keys(f).some(k=>f[k]!=='الكل') || !!state.q;
  const totalN = (window.SH && SH.totalJobs) || list.length;
  const shownN = state.todayOnly ? todayGigs().length : list.length;
  const countTxt = (shownN < totalN) ? ('بيظهر ' + shownN + ' من ' + totalN + ' وظيفة') : (shownN + ' وظيفة');
  const guest = !(state.user && state.user.signed);
  let html = (guest
      ? topbar('الفرص', {big:true, action:'user', actionText:'دخول', actionAttr:' data-tologin',
          sub: countTxt + ' · ' + boardLocText()})
      : topbar('الفرص', {big:true, action:'bell', hello: hello, badge: notifUnread(),
          actionAttr: ' data-notifs aria-label="الإشعارات"',
          sub: countTxt + ' · ' + boardLocText()})) + (guest ? '' : seg('jobs')) +
    '<div class="scroll">' + locChip() +
    '<div class="jobsearch">'+ic('search',17)+
      '<input id="job-q" class="qin" type="search" placeholder="دوّر على وظيفة أو شركة" value="'+esc(state.q||'')+'">'+
      (state.q?'<button class="qclr" data-qclr aria-label="مسح">×</button>':'')+
    '</div>'+
    '<div class="filters">'+'<button class="pill todaypill '+(state.todayOnly?'on':'')+'" data-today>'+ic('clock',15)+'متاح النهاردة'+(todayGigs().length?' <b>'+todayGigs().length+'</b>':'')+'</button>'+
      pill('sector','المجال')+pill('area','المنطقة')+pill('type','نوع الدوام')+pill('pay','المرتب')+
      '<button class="pill '+(state.sort!=='الأحدث'?'on':'')+'" data-filter="sort">'+ic('filter',15)+
      (state.sort==='الأحدث'?'ترتيب':esc(state.sort))+'</button></div>';
  if (guest) {
    html += '<div class="card guestnote" style="padding:12px 14px;margin-top:10px;display:flex;align-items:center;gap:10px">'+
      '<div class="grow" style="font-size:11.5px;line-height:1.8;color:var(--ink2)">شايف الفرص من غير حساب · عشان تقدّم على وظيفة محتاج حساب دقيقة واحدة</div>'+
      '<a class="btn sm" href="#/signup" style="width:auto;height:34px;padding:0 14px;flex:0 0 auto">اعمل حساب</a></div>';
  }
  if (state.todayOnly) {
    const gs = todayGigs();
    html += '<div class="sec"><h3>متاح النهاردة</h3><span class="link">'+(gs.length?gs.length+' فرصة':'مفيش')+'</span></div>';
    html += gs.length ? gs.map(jobCard).join('') : emptyToday();
  } else if (!list.length) {
    html += '<div class="card" style="padding:26px 18px;text-align:center;margin-top:14px">'+
      '<div class="tile" style="margin:0 auto 12px">'+ic('search',20)+'</div>'+
      '<b style="font-size:14px">مفيش وظايف بالفلتر ده</b>'+
      '<p style="margin-top:6px;font-size:12px;color:var(--ink2)">جرّب تشيل فلتر أو توسّع المجال والمنطقة.</p></div>';
  } else {
    html += todayStrip();
    html += '<div class="sec"><h3>'+(anyFilter?'نتايج البحث':'وظايف الشركات')+'</h3>'+
      '<span class="link">'+list.length+' وظيفة</span></div>';
    html += list.map(jobCard).join('');
    const moreN = ((window.SH && SH.totalJobs) || 0) - JOBS.length;
    if (moreN > 0) html += '<button class="btn ghost" data-morejobs style="width:100%;margin:18px 0 26px">شوف ' + moreN + ' وظيفة كمان</button>';
  }
  return html + (jobPublishAllowed()
    ? '<a class="pubfab" href="#/biz" aria-label="انشر وظيفة">'+ic('plus',18,2.4)+'<span>انشر وظيفة</span></a>'
    : '') + '</div>';
}

/* شارة «مثال» اتشالت: مفيش بيانات وهمية في التطبيق */
function demoBadge(){ return ''; }
function coMark(key, s){
  const c = COMPANIES[key] || {n:'شركة'};
  const TYPE = /^(كافيه|قهوة|مطعم|محل|سوبر ماركت|شركة|مركز|ورشة|استوديو|مدرسة|حضانة|سنتر|معمل|صالون|أوفيس|أجنسي|صيانة|قاعة)\s+/;
  const name = String(c.n||'شركة').trim();
  let w = name.split(/\s+/)[0];
  if (TYPE.test(name)) w = name.replace(TYPE,'').split(/\s+/)[0];
  w = w.replace(/^ال/,'');
  return '<span class="comark" style="width:'+s+'px;height:'+s+'px;font-size:'+Math.round(s*0.44)+'px">'+
    esc(w.charAt(0)||'ش')+'</span>';
}

function jobCard(j){
  const coOwner = (COMPANIES[j.co] || {}).owner;
  return '<a class="card job'+(j.vip?' vipcard':'')+'" href="#/job/'+j.id+'">'+
    '<div class="jr1">'+coMark(j.co,38)+
      '<div class="grow"><h3 class="jt">'+esc(j.t)+(j.vip?' <span class="vippill">'+ic('star',11)+' VIP</span>':'')+'</h3>'+
      '<p class="jb">'+esc(j.b)+(isVipCo(j.co)?vipBadge('sm'):'')+(hasBadge(coOwner)?badgeChip('sm'):'')+' · '+esc(SHOGHLANA_AREAS.label(j.area, j.gov))+'</p></div>'+
      '<span class="chev">'+ic('chevL',17)+'</span></div>'+
    '<div class="jmeta">'+
      '<span class="tag">'+esc(j.mode)+'</span>'+
      '<span class="meta">'+ic('clock',14)+esc(j.posted)+'</span>'+
      (j.apps==null?'':'<span class="meta">'+ic('user',14)+j.apps+' متقدم</span>')+'</div>'+
    '<div class="jpay"><div class="money"><b>'+esc(j.pay)+(j.pay2?' – '+esc(j.pay2):'')+'</b><span>'+esc(j.unit)+'</span></div>'+
      ((Number(j.reviews)>0&&j.rate)?'<div class="rate">'+starFill(12)+esc(j.rate)+'</div>':'')+'</div></a>';
}

function scrJob(id){
  const j = state.jobs.find(x=>x.id===id) || state.jobs[0];
  const applied = !!state.applied[j.id];
  const loading = j.__full === false;
  const reqs = (j.reqs||[]).map(r=>'<div class="req"><i>'+ic('check',13,2.4)+'</i>'+esc(r)+'</div>').join('');
  return topbar('الفرصة', {back:true, action:'share'})+
    '<div class="scroll hasdock">'+
      '<section class="card hero">'+
        '<div style="display:flex;align-items:center;gap:11px">'+coMark(j.co,44)+
          '<div style="flex:1;min-width:0">'+
            '<h1 class="h1 sm">'+esc(j.t)+'</h1>'+
            '<p class="bizline">'+esc(j.b)+' · '+esc(j.cat)+'</p></div></div>'+
        ((Number(j.reviews)>0&&j.rate)
          ? '<div class="rate-row">'+stars(j.rate,12)+'<b>'+esc(j.rate)+'</b><span>('+j.reviews+' تقييم)</span>'+
            '<span class="tag" style="margin-inline-start:auto">'+esc(j.mode)+'</span></div>'
          : '<div class="rate-row"><span class="tag">'+esc(j.mode)+'</span></div>')+
        '<div class="herostats">'+
          (j.apps==null?'':'<div><b>'+j.apps+'</b><span>متقدم</span></div>')+
          '<div><b>'+esc(j.posted)+'</b><span>وقت النشر</span></div>'+
          '<div><b>'+esc(SHOGHLANA_AREAS.label(j.area, j.gov))+'</b><span>المنطقة</span></div>'+
        '</div>'+
      '</section>'+
      '<div class="facts">'+
        '<div class="card fact"><span class="fl">'+ic('money',13)+'الأجر</span><b>'+esc(j.pay)+(j.pay2?' – '+esc(j.pay2):'')+' <span class="fu">'+esc(j.unit)+'</span></b></div>'+
        (j.shift?'<div class="card fact"><span class="fl">'+ic('clock',13)+'الدوام</span><b>'+esc(j.shift)+'</b></div>':'')+
        '<div class="card fact"><span class="fl">'+ic('pin',13)+'المنطقة</span><b>'+esc(SHOGHLANA_AREAS.label(j.area, j.gov))+'</b><span class="fu">'+esc(nearLabel(j))+'</span></div>'+
        (j.start?'<div class="card fact"><span class="fl">'+ic('trend',13)+'البدء</span><b>'+esc(j.start)+'</b></div>':'')+
      '</div>'+
      '<section class="card block"><h3>عن الفرصة</h3><p>'+(loading?'بنجيب التفاصيل…':(esc(j.desc)||'الشركة مكتبتش وصف للفرصة دي — كلّمها على واتساب واسألها.'))+'</p></section>'+
      '<section class="card block"><h3>المطلوب</h3><div class="reqs">'+
        (loading?'<p style="font-size:12.5px;color:var(--ink2)">بنجيب التفاصيل…</p>'
          :(reqs||'<p class="reqempty">الشركة مكتبتش متطلبات محددة — كلّمها على واتساب واسألها عن التفاصيل.</p>'))+
      '</div></section>'+
      '<a class="card bizcard" href="#/company/'+j.co+'">'+coMark(j.co,40)+
        '<div class="grow"><b>'+esc(j.b)+(isVipCo(j.co)?vipBadge('sm'):'')+'</b>'+
        '<div class="bs">'+esc(j.cat)+' · '+state.jobs.filter(x=>x.co===j.co).length+' وظيفة مفتوحة</div></div>'+
        '<span class="chev">'+ic('chevL',16)+'</span></a>'+
    '</div>'+
    '<div class="dock">'+
      (applied
        ? '<div class="btn done" style="cursor:default">'+ic('check',18,2.4)+'اتقدّمت · الشركة عندها بياناتك</div>'
        : '<button class="btn" data-apply="'+j.id+'">قدّم على الوظيفة</button>')+
      '<p class="docknote">'+(applied?'الشركة بتشوف اسمك وتقديمك · لو اشتراكها ساري بتشوف رقمك وتكلمك على واتساب':'التقديم مجاني · مش محتاج سيرة عشان تقدّم، تقدر ترفعها بعدين من حسابي · رقمك هيظهر للشركة لو اشتراكها ساري وهي اللي بتكلمك')+'</p>'+
    '</div>';
}

function cvCard(){
  const has = !!(state.user && state.user.cv_path);
  return '<section class="card block"><h3>سيرتك الذاتية (ملف)</h3>'+
    (has
      ? '<div class="cvline"><div class="tile sm">'+ic('book',17)+'</div>'+
          '<div class="grow"><b>السيرة مرفوعة</b><div class="rs">صاحب الشركة بيشوفها لما تقدّم على فرصة</div></div>'+
          '<button class="mini" data-cvview>عرض</button>'+
          '<button class="mini" data-cvup>تغيير</button></div>'
      : '<p class="cvtxt">ارفع سيرتك مرة واحدة، وتبقى معاك في كل تقديم.</p>'+
        '<button class="btn ghost" data-cvup>ارفع السيرة (PDF أو صورة)</button>')+
    '<input type="file" id="cv-file" accept=".pdf,image/*" style="display:none">'+
    '<div class="fhint">الصور بنضغطها لوحدنا قبل الرفع · PDF لحد ٢ ميجا.</div></section>';
}

function scrProfile(key, mode){
  const p = PEOPLE[key];
  const mine = mode !== 'viewer';
  if (!p) {
    return topbar(mine ? 'حسابي' : 'بروفايل المتقدم', {back:!mine})+
      '<div class="scroll"><div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
      '<div style="font-size:14px;font-weight:700">البروفايل مش موجود</div>'+
      '<p style="font-size:12px;color:var(--ink2);margin-top:6px;line-height:1.9">البروفايلات بتتفتح من تقديمات الشركات، مش من لينك مباشر.</p></div></div>';
  }
  const muted = function(t){ return '<p style="font-size:12px;color:var(--ink2);margin:0;line-height:1.9">'+t+'</p>'; };
  const age = p.age ? p.age : null;
  const rating = (Number(p.reviews) > 0 && p.rating) ? p.rating : null;
  const certs = certsOf(key);
  const stats = (p.stats||[]).map(s=>'<div class="stat"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>').join('');
  const exp = (p.exp||[]).map(e=>'<div class="exp"><div class="tile sm">'+ic('brief',17)+'</div>'+
    '<div class="grow"><b>'+esc(e.r)+' · '+esc(e.b)+'</b><div class="es">'+esc(e.s)+'</div>'+
    '<div class="ed">'+esc(e.d)+'</div></div></div>').join('');

  const head = mine
    ? topbar('حسابي', {big:true, action:'gear', sub:'بروفايلك ظاهر للشركات اللي بتشوف تقديماتك'})
    : topbar('بروفايل المتقدم', {back:true, action:'share'});

  const dock = mine ? '' :
    '<div class="dock" style="display:flex;gap:8px;align-items:center">'+
      '<button class="btn ghost" style="flex:0 0 44%" data-toast="اتحفظ في قايمة المرشحين">حفظ</button>'+
      ((state.user && state.user.role==='company' && !accessOpen())
        ? '<a class="btn" href="#/chat/t1" style="gap:6px">'+ic('lock',15)+'ابدأ شات</a>'
        : '<a class="btn" href="#/chat/t1">ابدأ شات</a>')+'</div>';

  return head+
    '<div class="scroll'+(mine?'':' hasdock')+'">'+
      '<section class="card phead">'+
        '<div class="prow">'+avatar(key,'lg')+
          '<div class="grow"><div class="pname">'+esc(p.name||'من غير اسم')+(isVipPerson(key)?vipBadge():'')+'</div>'+
            (p.head?'<div class="head">'+esc(p.head)+'</div>':'')+
            '<div class="head" style="margin-top:3px;color:var(--ink3)">'+(p.area?esc(p.area):'المنطقة مش متسجلة')+(age?' · '+age+' سنة':'')+'</div></div>'+
        '</div>'+
        (rating
          ? '<div style="display:flex;align-items:center;gap:7px;margin-top:13px">'+
              '<b style="font-size:20px;font-weight:700">'+esc(rating)+'</b>'+stars(rating,13)+
              '<span style="font-size:11.5px;color:var(--ink2)">'+p.reviews+' تقييم من شركات</span></div>'
          : '<div style="margin-top:13px;font-size:11.5px;color:var(--ink2)">لسه مفيش تقييمات من شركات</div>')+
        (stats?'<div class="stats">'+stats+'</div>':'')+
        (mine ? '' : '<div class="contactbox">'+
          '<div class="cbhead">'+ic('user',14)+'<span>بيانات التواصل</span>'+
          (accessOpen()?'<b class="cbok">'+(isSub()?'مفتوح · مشترك':'مفتوح')+'</b>':'<b class="cblock">'+ic('lock',11)+'مقفول</b>')+'</div>'+
          phoneLine(key, true)+'</div>')+
        (mine ? '<div class="linkrow">'+ic('link',15)+
          '<span class="lk">'+esc(p.link)+'</span>'+
          '<button class="mini" data-toast="اتنسخ رابط بروفايلك">'+ic('copy',14)+'نسخ</button></div>' : '')+
      '</section>'+
      (mine ? vipStrip() : '')+
      '<section class="card block"><h3>المهارات</h3>'+
        ((p.skills||[]).length
          ? '<div class="chips">'+p.skills.map(s=>'<span class="chip">'+esc(s)+'</span>').join('')+'</div>'
          : muted('لسه مضفتش مهارات · دي أول حاجة الشركة بتدور عليها'))+'</section>'+
      '<section class="card block"><h3>الخبرة</h3>'+(exp||muted('لسه مضفتش خبرة'))+'</section>'+
      '<section class="card block"><h3>صور من شغلي</h3>'+muted('لسه مفيش صور على حسابك')+'</section>'+
      '<section class="card block"><h3>شهادات الخبرة</h3>'+
        (certs.length
          ? certs.slice(0,2).map(certRow).join('')+'<a class="cvmore" href="#/certs/'+key+'">شوف الـ'+certs.length+' شهادات كلهم</a>'
          : muted('لسه مفيش شهادات · بتتنزلك لما شغل يخلص والشركة تأكده'))+'</section>'+
      '<section class="card block"><h3>التقييمات</h3>'+muted('لسه مفيش تقييمات من شركات')+'</section>'+
      (mine && state.user && state.user.role !== 'company' ? cvCard() : '')+
      (mine ? '<div class="card" style="margin-top:10px;padding:4px 0">'+
        '<div class="row" style="cursor:default">'+'<div class="tile sm">'+ic('user',17)+'</div>'+
        '<div class="grow"><b>حساب باحث عن شغل</b><div class="rs">مفيش نشر فرص على حسابك · تقديم بس</div></div>'+
        '<span class="tag">مفعّل</span></div>'+
        '<a class="row" href="#/cv"><div class="tile sm">'+ic('copy',17)+'</div>'+
        '<div class="grow"><b>سيرتك الذاتية</b><div class="rs">جاهزة من بياناتك · نزّلها PDF</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/certs"><div class="tile sm">'+ic('star',17)+'</div>'+
        '<div class="grow"><b>شهادات الخبرة</b><div class="rs">'+(certs.length?certs.length+' شهادات موثّقة من شغلانة ليك':'لسه مفيش شهادات')+'</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/vip"><div class="tile sm">'+ic('star',17)+'</div>'+
        '<div class="grow"><b>كارت VIP</b><div class="rs">'+
          (isVipUser()?'المميزات مفتوحة · '+invCount()+' دعوة':'وصّل ١٠ دعوات · '+invCount()+' من '+VIP_TARGET)+
        '</div></div><span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/invite"><div class="tile sm">'+ic('share',17)+'</div>'+
        '<div class="grow"><b>ادعي أصحابك</b><div class="rs">'+invCount()+' من '+VIP_TARGET+' · '+(invLeft()?'فاضل '+invLeft():'كملت')+'</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/searches">'+'<div class="tile sm">'+ic('bell',17)+'</div>'+
        '<div class="grow"><b>تنبيهات البحث</b><div class="rs">لسه مفيش عمليات بحث محفوظة</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/support">'+'<div class="tile sm">'+ic('help',17)+'</div>'+
        '<div class="grow"><b>الدعم والمساعدة</b><div class="rs">واتساب، إيميل، وأسئلة متكررة</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<div class="row" data-logout style="cursor:pointer">'+'<div class="tile sm">'+ic('back',17)+'</div>'+
        '<div class="grow"><b>تسجيل الخروج</b><div class="rs">ترجع لشاشة الدخول</div></div></div></div>' : '')+
      (mine ? '<section class="card block" style="margin-top:10px"><h3>عن التطبيق</h3>'+
        '<p style="font-size:12px;line-height:1.85;color:var(--ink2);margin:0">شغلانة ليك · الإصدار '+APP_VERSION+'<br>'+
        'بيساعد الناس في مصر يلاقوا شغل قريب منهم، وبيساعد أصحاب الشغل يلاقوا ناس تشتغل.</p>'+
        '<div class="freebar">'+ic('check',13,2.6)+'<span>مجاني بالكامل للباحثين عن عمل — مفيش رسوم ومفيش اشتراك</span></div>'+
        '<a class="row" href="'+SUP_MAIL_LINK+'" style="padding:6px 0"><div class="tile sm">'+ic('mail',17)+'</div>'+
          '<div class="grow"><b>كلّمنا على الإيميل</b><div class="rs" dir="ltr" style="text-align:right">'+SUP_MAIL+'</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/terms"><div class="tile sm">'+ic('book',17)+'</div>'+
          '<div class="grow"><b>شروط الاستخدام وقواعد البرنامج</b><div class="rs">المسموح والممنوع · المجاني والمدفوع</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/privacy"><div class="tile sm">'+ic('lock',17)+'</div>'+
          '<div class="grow"><b>سياسة الخصوصية</b><div class="rs">بياناتك ومين بيشوفها</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<div class="apexblock sm">'+
          '<img class="apxe" src="'+APEX_EMBLEM+'" alt="APEX SYSTEMS">'+
          '<div class="apxt"><b>APEX SYSTEMS</b><span>مطوّر تطبيق شغلانة ليك</span></div>'+
        '</div></section>' : '')+
    '</div>'+dock;
}

function scrPosts(){
  const cards = state.posts.map(p0=>{
    // المنشورات الحقيقية جاية من الداتابيز بحقول مختلفة — بنوحّدها هنا بدل ما تطلع undefined
    const p = Object.assign({}, p0);
    if (!p.x) p.x = p0.body || '';
    if (p.replies == null) p.replies = p0.comments || 0;
    if (p.src == null) p.src = '';
    if (p.type == null) p.type = '';
    if (p.pay == null) p.pay = '';
    const who = p.key ? avatar(p.key,'sm') : initialAvatar(p.who,'sm');
    return '<article class="card post'+(p.vip?' vipcard':'')+'" data-post="'+esc(p.id||'')+'" data-author="'+esc(p.author_id||'')+'">'+
      '<div class="ph">'+who+
        '<div class="grow"><div class="pn">'+esc(p.who)+(p.badge?badgeChip():'')+'</div>'+
          '<div class="pt">'+esc(p.area)+' · '+esc(p.time)+'</div></div>'+
        (p.vip?'<span class="vippill">'+ic('star',11)+' VIP</span>':'')+
        (p.type?'<span class="ptype '+(p.type==='عرض شغلانة صغيرة'?'job':'')+'">'+esc(p.type)+'</span>':'')+'</div>'+
      '<p class="ptext">'+esc(p.x)+'</p>'+
      '<div class="pf">'+(distLabel(p)?'<span class="meta">'+ic('pin',13)+esc(distLabel(p))+'</span>':'')+
        (p.src?'<span class="src">'+esc(p.src)+'</span>':'')+
        (p.pay?'<span class="money" style="gap:3px"><b style="font-size:13px">'+esc(p.pay)+'</b></span>':'')+
        '<span class="grow"></span>'+
        (canSeeViews(p) ? '<button class="viewsbtn" data-views="'+esc(p.id)+'">'+ic('eye',13)+' <b>'+viewCountOf(p.id)+'</b> مشاهدة</button>' : '')+
        '<button class="reply" data-toast="اتفتح شات مع '+esc(p.who)+'">'+ic('chat',13)+p.replies+' ردود</button></div>'+
      '</article>';
  }).join('');
  const headerCta = postHeaderCta();
  const canWrite = postAllowed();
  const uNow = state.user || {};
  const underReview = uNow.role === 'company' && uNow.approved === false;
  const reviewCard = underReview
    ? '<section class="card lockinfo" style="margin:10px 0;padding:14px">'+ic('lock',18)+
      '<div><b>حساب شركتك تحت المراجعة</b>'+
      '<div class="rs">بنراجع بيانات الشركة قبل أول نشر. مش هتقدر تنشر منشورات لحد ما نوافق على الحساب، وعادة بتاخد أقل من 24 ساعة.</div></div></section>'
    : '';
  const composeRow = (canWrite && !headerCta)
    ? '<button class="pcompose" data-compose>'+ic('plus',17)+
        '<span>اكتب بوست… بيدور على شغل؟ عرض شغلانة صغيرة؟</span>'+
        '<i>انشر</i></button>'
    : '';
  return topbar('المنشورات', {big:true, sub:'منشورات قصيرة من ناس وشركات في مصر',
      action: headerCta ? 'plus' : null,
      actionText: headerCta ? 'إنشاء بوست' : null,
      actionAttr: ' data-compose'})+
    seg('posts')+
    '<div class="scroll">'+composeRow+reviewCard+locChip()+
      '<div class="sec"><h3>منشورات قريبة منك</h3><span class="link">'+state.posts.length+' منشور</span></div>'+
      cards+'</div>';
}

function scrBizPost(){
  const u = state.user || {};
  const approved = !!u.approved;
  const coName = u.company || 'كافيه الواحة';
  const coArea = u.district || 'مدينة نصر';
  return topbar('فرصة جديدة', {back:true, action:'eye'})+
    '<div class="scroll hasdock">'+
      '<section class="card" style="padding:14px">'+
        '<div style="display:flex;align-items:center;gap:11px">'+
          '<div class="tile">'+ic('cup',21)+'</div>'+
          '<div style="flex:1;min-width:0"><b style="font-size:14px">'+esc(coName)+'</b>'+
          '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px">حساب شركة · '+(approved?(subsOpen()?'النشر مفتوح':freeLine()):'مراجعة الحساب')+'</div></div>'+
          '<span class="tag">'+esc(coArea)+'</span></div></section>'+
      (approved ? '' :
      '<section class="card lockinfo" style="margin-top:10px;padding:14px">'+ic('lock',19)+
        '<div><b>النشر بيتفتح بعد ما نراجع حساب الشركة</b>'+
        '<div class="rs">إحنا بنتأكد إن الشركة حقيقية قبل أول فرصة تنزل. المراجعة عادة أقل من 24 ساعة، والفرصة اللي تحت محفوظة لحد ما تفتح.</div></div></section>')+
      '<section class="card'+(approved?'':' lockedform')+'" style="padding:16px;margin-top:10px">'+
        '<div class="field" style="margin-top:0"><label>المسمى الوظيفي</label>'+
          '<input class="input" id="f-title" value="كاشير"></div>'+
        '<div class="field"><label>المجال</label><div class="chips">'+
          SECTORS.map((c,i)=>'<span class="chip '+(i===0?'on':'')+'" data-pick="cat">'+c+'</span>').join('')+'</div></div>'+
        '<div class="field"><label>المحافظة والمنطقة</label>'+
          '<button class="pickbtn" data-locform>'+esc(SHOGHLANA_AREAS.label(state.draftDistrict || coArea, state.draftGov) || 'اختار المحافظة والمنطقة')+ic('chevD',15)+'</button></div>'+
        '<div class="field"><label>الأجر</label><div class="two">'+
          '<input class="input" id="f-pay" value="650">'+
          '<div class="input" style="display:flex;align-items:center;justify-content:center;color:var(--ink2)">ج.م / يوم</div></div></div>'+
        '<div class="field"><label>نوع الدوام</label><div class="chips">'+
          TYPES.map((m,i)=>'<span class="chip '+(i===0?'on':'')+'" data-pick="mode">'+m+'</span>').join('')+'</div></div>'+
        '<div class="field"><label>رقم التواصل</label>'+
          '<input class="input" id="f-phone" value="0100 000 0000" style="direction:ltr;text-align:right">'+
          '<div style="font-size:10.5px;color:var(--ink3);margin:6px 2px 0">بيظهر للي بيدور على شغل بعد ما يقدّم بس</div></div>'+
        '<div class="field"><label>وصف الفرصة</label>'+
          '<textarea class="area" id="f-desc">بنحتاج كاشير يقف على الكاشير الإلكتروني ويستقبل الطلبات. وردية مسائية من 4 العصر لـ 12 بالليل.</textarea></div>'+
        '<div class="note">'+ic('pin',16)+'<span id="f-note">هتظهر لكل اللي بيدور على شغل في '+esc(coArea)+' والمناطق اللي حواليها (داخل 5 كم من المكان).</span></div>'+
      '</section>'+
    '</div>'+
    '<div class="dock">'+
      (!approved
        ? '<button class="btn locked" disabled>'+ic('lock',17)+'انشر الفرصة · مقفول</button>'+
          '<p class="docknote">هيتفتح لوحده بعد مراجعة حساب الشركة</p>'
        : subsOpen()
          ? '<button class="btn" data-post>انشر الفرصة</button>'+
            '<p class="docknote">النشر مفتوح · الفرصة ظاهرة 30 يوم</p>'
        : isSub()
          ? '<button class="btn" data-post>انشر الفرصة</button>'+
            '<p class="docknote">اشتراكك شغال · الفرصة ظاهرة 30 يوم</p>'
          : freeLeft() > 0
            ? '<button class="btn" data-post>انشر الفرصة · مجانًا</button>'+
              '<p class="docknote">'+(freeLeft()===3?'3 فرص مجانية':'فاضل لك '+freeLeft()+' من 3 فرص مجانية')+' · بعدها الاشتراك بيفتح النشر</p>'
            : '<a class="btn" href="#/subscribe">'+ic('lock',16)+'اشترك علشان تنشر</a>'+
              '<p class="docknote">خلصت الفرص المجانية الـ3 · الاشتراك بيفتح النشر وأرقام المتقدمين</p>')+
    '</div>';
}

function scrApplicants(){
  const keyOf = p => Object.keys(PEOPLE).find(k=>PEOPLE[k]===p);
  const order = APPLICANTS.slice().sort(function(a,b){
    return (isVipPerson(keyOf(b))?1:0) - (isVipPerson(keyOf(a))?1:0);
  });
  const cards = order.map(p=>{
    const key = keyOf(p);
    return '<div class="card" style="padding:14px;margin-bottom:10px">'+
      '<div style="display:flex;align-items:center;gap:11px">'+avatar(key,'')+
        '<div style="flex:1;min-width:0"><b style="font-size:14.5px;font-weight:700">'+esc(p.name)+
          (isVipPerson(key)?vipBadge():'')+'</b>'+
          '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px">'+esc(p.head)+'</div>'+
          '<div class="meta" style="margin-top:5px">'+starFill(11)+esc(p.rating)+
            '<span style="color:var(--ink3)">·</span><span>'+esc(p.area.split('،')[0])+'</span></div></div>'+
        '<span class="tag">جديد</span></div>'+
      '<div class="chips" style="margin-top:11px">'+p.skills.slice(0,3).map(s=>'<span class="chip">'+esc(s)+'</span>').join('')+'</div>'+
      phoneLine(key)+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
        (isSub()
          ? '<a class="btn sm" href="#/chat/t1" style="flex:1;height:38px;display:flex;width:auto">شات</a>'
          : '<a class="btn sm ghost" href="#/chat/t1" style="flex:1;height:38px;display:flex;width:auto;gap:5px">'+ic('lock',12)+'شات</a>')+
        '<a class="btn sm ghost" href="#/person/'+key+'" style="flex:1;height:38px;display:flex;width:auto">البروفايل</a>'+
        '<a class="btn sm ghost" href="#/cv/'+key+'" style="flex:1;height:38px;display:flex;width:auto;gap:5px">'+ic(isSub()?'book':'lock',12)+'السيرة</a>'+
      '</div></div>';
  }).join('');
  return topbar('المتقدمين', {back:true, action:'filter'})+
    '<div class="scroll">'+
      '<div class="card" style="padding:12px 14px;display:flex;align-items:center;gap:10px">'+
        '<div class="tile sm">'+ic('brief',17)+'</div>'+
        '<div style="flex:1;min-width:0"><b style="font-size:13px">كاشير</b>'+
        '<div style="font-size:11px;color:var(--ink2);margin-top:2px">مدينة نصر · اتنشرت من ساعتين</div></div>'+
        '<span class="rate">'+ic('eye',15)+'312</span></div>'+
      '<div class="sec"><h3>4 متقدمين</h3><span class="link">الأحدث</span></div>'+cards+
    '</div>';
}

function scrThreads(){
  return topbar('الرسايل', {big:true, sub:'التواصل بقى على واتساب'})+
    '<div class="scroll">'+
      '<div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
        '<div class="tile" style="margin:0 auto 12px">'+ic('chat',20)+'</div>'+
        '<b style="font-size:15px">الشات جوه التطبيق اتشال</b>'+
        '<p style="margin-top:8px;font-size:12.5px;color:var(--ink2);line-height:1.95">تقديمك على أي فرصة بيفضل محفوظ في التطبيق. لما الشركة تشوف تقديمك، بتكلّمك على واتساب على الرقم اللي في حسابك — بس لو اشتراكها ساري. الشركة من غير اشتراك بتشوف إن فيه متقدمين من غير رقمك.</p>'+
        '<a class="btn ghost" href="#/board" style="margin-top:16px;display:flex">شوف الفرص</a>'+
      '</div>'+
    '</div>';
}
function scrThreadsOld(){
  const rows = THREADS.map(t=>{
    const key = t.id==='t1'?'p1':'p2';
    return '<a class="row" href="#/chat/'+t.id+'">'+avatar(key,'sm')+
      '<div class="grow"><b>'+esc(t.biz)+'</b><div class="rs">'+esc(t.last)+'</div></div>'+
      '<div style="text-align:center"><div class="rt">'+esc(t.time)+'</div>'+
      (t.unread?'<span class="dot" style="display:inline-block;margin-top:7px"></span>':'')+'</div></a>';
  }).join('');
  return topbar('الرسايل', {big:true, action:'plus', sub:'محادثات مفتوحة مع الشركات اللي قدّمت عندها'})+
    '<div class="scroll"><div class="card" style="padding:4px 0;margin-top:2px">'+rows+'</div>'+
    '<div class="note" style="margin-top:12px">'+ic('chat',16)+'<span>أي تقديم بيفتح شات مباشر مع الشركة. مفيش وسيط.</span></div></div>';
}

function scrChat(id){
  if (state.user && state.user.role === 'company' && !isSub()) {
    return subGate('الرسايل', 'الشات مع المتقدمين للمشتركين', '');
  }
  const t = THREADS.find(x=>x.id===id) || THREADS.find(x=>x.id===state.thread) || null;
  if (!t) {
    return topbar('المحادثة', {back:true})+
      '<div class="scroll"><div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
        '<div class="tile" style="margin:0 auto 12px">'+ic('chat',20)+'</div>'+
        '<b style="font-size:14px">مفيش محادثة مفتوحة</b>'+
        '<p style="margin-top:6px;font-size:12px;color:var(--ink2);line-height:1.9">قدّم على فرصة أو افتح محادثة من صفحة الشركة، وهتلاقي الشات هنا.</p></div></div>';
  }
  state.thread = t.id;
  const list = (window.MSGS && MSGS[t.id]) || [];
  const msgs = list.map(m=>'<div class="msg '+(m.me?'out':'in')+'">'+esc(m.t)+
    (m.time?'<span class="mt">'+esc(m.time)+'</span>':'')+'</div>').join('');
  return topbar(t.biz, {back:true, action:'gear'})+
    '<div class="scroll" style="padding-bottom:78px">'+
      '<div class="ctx"><div class="tile sm">'+ic('brief',16)+'</div>'+
        '<div style="flex:1;min-width:0"><span>بخصوص</span> <b>'+esc(t.job)+'</b></div>'+
        '<span class="chev">'+ic('chevL',15)+'</span></div>'+
      '<div class="chatwrap"><div class="daysep">النهاردة</div>'+
        (msgs || '<div class="msg in">مفيش رسايل لسه · اكتب أول رسالة</div>')+'</div>'+
    '</div>'+
    '<div class="composer">'+
      '<button class="iconbtn" style="width:44px;height:44px;border-radius:15px">'+ic('plus',18)+'</button>'+
      '<input class="inp" id="msg" placeholder="اكتب رسالة…">'+
      '<button class="send" data-send>'+ic('send',19)+'</button></div>';
}

const WAG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2zm0 1.8a8.1 8.1 0 1 1-4.1 15.1l-.4-.2-2.9.8.8-2.8-.2-.4A8.1 8.1 0 0 1 12 3.8zm-3.1 3.6c-.2 0-.5.1-.7.4-.3.3-.8.9-.8 1.9s.7 2.2.8 2.4c.1.2 1.4 2.4 3.6 3.4 1.8.8 2.2.7 2.6.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3l-1.6-.8c-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3.2-.5 0-.1 0-.3-.1-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.6z"/></svg>';
const FAQ = [
  {q:'إزاي أقدم على فرصة؟',
   a:'افتح الفرصة من تاب الفرص واضغط «قدّم على الفرصة». لو رقمك مش متسجل، التطبيق هيطلبه منك مرة واحدة بس، وبعدها اسمك ورقمك بيروحوا للشركة على طول وتقدر تكلّمها.'},
  {q:'إزاي أعرف إن الشركة حقيقية؟',
   a:'كل حساب شركة بيتفتح بعد مراجعة مننا: بنتأكد من اسم المكان، والمنطقة، وإيميل الشركة. والحساب مش بينشر ولا فرصة غير لما يتراجع. لو حسّيت إن حاجة مش مظبوطة، ابعتلنا من «بلّغ عن مشكلة» وهنشوفها.'},
  {q:'حساب الشركة بيتفتح إمتى؟',
   a:'بعد المراجعة، وبتاخد عادة أقل من 24 ساعة. لحد ما الحساب يتفتح، زرار النشر مقفول والفرصة اللي كتبتها بتفضل محفوظة زي ما هي.'},
  {q:'رقمي بيظهر لمين؟',
   a:'رقمك بيظهر بس للشركة اللي قدّمت على فرصتها. مش بيظهر في بروفايلك العام، ومش بيظهر لأي حد تاني بيدور على شغل.'}
];
function scrSupport(){
  const rows =
    '<div class="card" style="margin-top:10px;padding:4px 0">'+
      '<a class="row" href="'+SUP_MAIL_LINK+'">'+
        '<div class="tile sm">'+ic('mail',17)+'</div>'+
        '<div class="grow"><b>الإيميل</b><div class="rs" dir="ltr" style="text-align:right">'+SUP_MAIL+'</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></a>'+
      '<div class="row" style="cursor:pointer" data-toast="استلمنا البلاغ · هنرجعلك على حسابك">'+
        '<div class="tile sm">'+ic('flag',17)+'</div>'+
        '<div class="grow"><b>بلّغ عن مشكلة</b><div class="rs">حاجة مش شغالة، أو حساب مش مظبوط</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></div>'+
    '</div>';
  const faq = FAQ.map((f,i)=>'<div class="faq" data-faq="'+i+'">'+
      '<button class="q">'+esc(f.q)+'<span class="ic">'+ic('chevD',16)+'</span></button>'+
      '<div class="a"><p>'+esc(f.a)+'</p></div></div>').join('');
  return topbar('الدعم والمساعدة', {back:true})+
    '<div class="scroll">'+
      '<section class="card" style="padding:16px">'+
        '<div class="suphero"><div class="tile lg">'+ic('help',22)+'</div>'+
          '<div class="grow"><b style="font-size:15px">إحنا معاك</b>'+
            '<div class="rs" style="font-size:12px;color:var(--ink2);line-height:1.8;margin-top:5px">لو حاجة وقفتك، كلّمنا. بنرد من السبت للخميس، من 10 الصبح لـ 6 بالليل.</div></div></div>'+
      '</section>'+
      '<a class="btn wa" style="margin-top:12px" href="'+SUP_WA_LINK+'" target="_blank" rel="noopener">'+WAG+'<span>كلّمنا على واتساب</span></a>'+
      '<div class="supnote">رقم الواتساب: <b dir="ltr">'+SUP_WA_SHOW+'</b></div>'+
      (isVipUser()?'<div class="supnote">'+ic('star',13)+' <b>أولوية VIP</b> في الرد مفعّلة على حسابك</div>':'')+
      rows+
      '<section class="card block" style="margin-top:10px"><h3>أسئلة متكررة</h3>'+faq+'</section>'+
      '<div class="devline"><img src="'+APEX_A+'" alt="">من APEX SYSTEMS</div>'+
    '</div>';
}
function scrSearches(){
  const rows = SAVED.map(s=>'<div class="card" style="padding:14px;margin-bottom:10px">'+
    '<div style="display:flex;align-items:center;gap:10px">'+
      '<div class="tile sm">'+ic('search',17)+'</div>'+
      '<div style="flex:1;min-width:0"><b style="font-size:13.5px">'+esc(s.q)+'</b>'+
      '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px">'+esc(s.n)+'</div></div>'+
      '<span class="tag" style="'+(s.on?'background:var(--ink);color:#fff;border-color:var(--ink)':'')+'">'+(s.on?('تنبيه مفعّل'+(isVipUser()?' · VIP':'')):'تنبيه مقفول')+'</span>'+
    '</div></div>').join('');
  return topbar('بحثي', {big:true, sub:'عمليات البحث المحفوظة والتنبيهات'})+
    '<div class="scroll">'+
      '<div class="input" style="display:flex;align-items:center;gap:9px;color:var(--ink3);margin-top:2px">'+
        ic('search',17)+'<span style="font-size:13px">دوّر على شغل، محل، أو مهارة</span></div>'+
      (SAVED.length
        ? '<div class="sec"><h3>محفوظ</h3><span class="link">'+SAVED.length+'</span></div>'+rows
        : '<div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
            '<div class="tile" style="margin:0 auto 12px">'+ic('search',20)+'</div>'+
            '<b style="font-size:14px">لسه مفيش عمليات بحث محفوظة</b>'+
            '<p style="margin-top:6px;font-size:12px;color:var(--ink2);line-height:1.9">حفظ البحث والتنبيهات لسه مش متاحين في النسخة دي. تقدر تدوّر على الفرص من تاب الفرص.</p></div>')+
    '</div>';
}

/* ================= الإشعارات ================= */
const NOTIF_ICON = {signup:'user', company:'brief', application:'flag', message:'chat',
                    subscription:'star', application_status:'trend'};
function notifRow(n){
  return '<button class="card nrow'+(n.read?'':' unread')+'" data-notif="'+esc(n.id)+'">'+
    '<div class="tile sm">'+ic(NOTIF_ICON[n.kind]||'bell',17)+'</div>'+
    '<div class="ngrow">'+
      '<b>'+esc(n.title||'')+'</b>'+
      (n.body ? '<div class="nbody">'+esc(n.body)+'</div>' : '')+
      '<div class="ntime">'+esc(relTime(n.created_at))+'</div>'+
    '</div>'+
    (n.read ? '' : '<span class="ndot"></span>')+
  '</button>';
}
function scrNotifs(){
  const N = (window.SH && SH.notifs) || {rows:[], unread:0};
  const rows = N.rows || [], unread = N.unread || 0;
  const head = '<div class="sec"><h3>آخر الإشعارات</h3>'+
    (unread ? '<button class="nall" data-notif-all>تحديد الكل كمقروء</button>'
            : (rows.length ? '<span class="link">'+rows.length+'</span>' : ''))+'</div>';
  const body = rows.length
    ? rows.map(notifRow).join('')
    : '<div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
        '<div class="tile" style="margin:0 auto 12px">'+ic('bell',20)+'</div>'+
        '<b style="font-size:14px">مفيش إشعارات لسه</b>'+
        '<p style="margin-top:6px;font-size:12px;color:var(--ink2);line-height:1.9">لما يحصل حاجة على حسابك — رد من شركة، أو تغيّر في حالة تقديمك — هتلاقيها هنا.</p></div>';
  return topbar('الإشعارات', {back:true})+
    '<div class="scroll">'+
      (unread ? '<div class="nbar">عندك '+unread+(unread===1?' إشعار جديد':' إشعارات جديدة')+'</div>' : '')+
      head + body +
    '</div>';
}

/* ================= auth + onboarding ================= */
const GGL='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.5 2.4 30.1 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-2.8-.4-4.1H24v8.5h12.5c-.3 2.1-1.6 5.2-4.6 7.3l7.6 5.9c4.4-4.1 6.6-10.1 6.6-17.6z"/><path fill="#FBBC05" d="M10.4 28.7a14.6 14.6 0 0 1 0.9.8l-7.8-6.1a24 24 0 0 0 0 21.6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2 1.4-4.7 2.4-8.3 2.4-6.4 0-11.7-3.7-13.6-8.9l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function saveUser(u){
  state.user = u;
  try { localStorage.setItem('app-user', JSON.stringify(u)); } catch(e){}
}
function googleSheet(){
  showSheet(
    '<div class="sheeth">'+GGL+'<b>دخول جوجل</b></div>'+
    '<p class="sheetp">النسخة دي شغالة من غير سيرفر، فمفيش دخول حقيقي بحساب جوجل فيها. لو كمّلت، هتدخل بحساب تجريبي جاهز عشان تشوف التطبيق — الدخول الحقيقي بجوجل بييجي مع نسخة السيرفر.</p>'+
    '<div class="sheetlist">'+
      '<div class="req"><i>'+ic('check',13,2.4)+'</i>الحساب التجريبي: أحمد سمير</div>'+
      '<div class="req"><i>'+ic('lock',13)+'</i>مش دخول حقيقي · مفيش أي بيانات من جوجل بتتقرأ</div>'+
    '</div>'+
    '<button class="btn" data-gdemo style="margin-top:12px">كمّل بحساب تجريبي</button>'+
    '<button class="btn ghost" data-close style="margin-top:8px">إلغاء</button>'
  );
}
function googleSignIn(){
  saveUser({signed:true, role:null, name:'أحمد سمير', email:'ahmed.samir@gmail.com',
            phone:'', district:null, approved:false, company:null});
  state.google = {name:'أحمد سمير', email:'ahmed.samir@gmail.com'};
  closeSheet();
  location.hash = '#/role'; render();
  toast('دخلت بحساب تجريبي · مش دخول جوجل حقيقي');
}
function signOut(){
  state.user = null; state.google = null; state.draftDistrict = null;
  try { localStorage.removeItem('app-user'); } catch(e){}
  location.hash = '#/welcome'; render();
  toast('خرجت من الحساب');
}
function accounts(){ try { return JSON.parse(localStorage.getItem('app-accounts')||'[]'); } catch(e){ return []; } }
function saveAccounts(a){ try { localStorage.setItem('app-accounts', JSON.stringify(a)); } catch(e){} }
function seedAccounts(){
  if (accounts().length) return;
  saveAccounts([{name:'أحمد سمير', email:'ahmed.samir@gmail.com', pass:'shoghlana123', phone:'01114765699',
                 role:'seeker', district:'المعادي', want:'كاشير', approved:false}]);
}
function setErr(id, msg){
  const e = document.getElementById(id); if (!e) return;
  if (msg) { e.textContent = msg; e.style.display = 'block'; } else { e.style.display = 'none'; }
}
function fieldBad(id, bad){ const i = document.getElementById(id); if (i) i.classList.toggle('bad', !!bad); }
function mailOk(m){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m); }
function passScore(p){
  if (!p || p.length < 6) return 0;
  const hasNum = /[0-9]/.test(p), hasAlpha = /[^\W\d_]/.test(p), hasSym = /[^A-Za-z0-9\u0600-\u06FF]/.test(p);
  if (p.length >= 10 && hasNum && hasAlpha && (hasSym || /[A-Z]/.test(p))) return 3;
  if (p.length >= 8 && hasNum && hasAlpha) return 2;
  return 1;
}
function updateStrength(v){
  const bar = document.getElementById('su-str'), txt = document.getElementById('su-strtxt');
  if (!bar || !txt) return;
  const s = passScore(v);
  bar.className = 'strbar s' + s;
  txt.textContent = s===0 ? 'كلمة السر ضعيفة · خليها 6 حروف على الأقل'
    : s===1 ? 'كلمة السر متوسطة · ضيف رقم أو رمز'
    : s===2 ? 'كلمة السر كويسة · ضيف رمز تبقى أقوى'
    : 'كلمة السر قوية';
}
function doLogin(){
  const mail = String((document.getElementById('lg-mail')||{}).value||'').trim();
  const pass = String((document.getElementById('lg-pass')||{}).value||'');
  setErr('lg-mail-err',''); setErr('lg-pass-err',''); fieldBad('lg-mail',false); fieldBad('lg-pass',false);
  const asPhone = !/@/.test(mail) && mail.replace(/[^0-9]/g,'').length >= 10;
  let bad = false;
  if (!mail) { setErr('lg-mail-err','اكتب إيميلك'); fieldBad('lg-mail',true); bad = true; }
  else if (!asPhone && !mailOk(mail)) { setErr('lg-mail-err','الإيميل مش مظبوط'); fieldBad('lg-mail',true); bad = true; }
  if (!pass) { setErr('lg-pass-err','اكتب كلمة السر'); fieldBad('lg-pass',true); bad = true; }
  if (bad) { toast('كمّل بيانات الدخول'); return; }
  const list = accounts();
  const ph = mail.replace(/[^0-9]/g,'');
  const a = asPhone
    ? list.find(x => String(x.phone||'').replace(/[^0-9]/g,'') === ph)
    : list.find(x => String(x.email||'').toLowerCase() === mail.toLowerCase());
  if (!a) { setErr('lg-mail-err','مفيش حساب بالبيانات دي · اعمل حساب'); fieldBad('lg-mail',true); return; }
  if (a.pass !== pass) { setErr('lg-pass-err','كلمة السر غلط'); fieldBad('lg-pass',true); return; }
  saveUser(Object.assign({signed:true}, a));
  state.area = a.district || state.area || null;
  if (a.role) { location.hash = '#/board'; render(); toast('أهلاً بيك تاني · ' + (a.district||'القاهرة')); }
  else { location.hash = '#/role'; render(); toast('اختار إنت بتدور على إيه'); }
}
function doSignup(){
  if (!state.signupRole) { toast('اختار الأول إنت بتدور على إيه'); const b=document.querySelector('.rolepick'); if(b) b.classList.add('warn'); return; }
  const name = String((document.getElementById('su-name')||{}).value||'').trim();
  const mail = String((document.getElementById('su-mail')||{}).value||'').trim();
  const pass = String((document.getElementById('su-pass')||{}).value||'');
  const phone = String((document.getElementById('su-phone')||{}).value||'').replace(/[^0-9]/g,'');
  ['su-name','su-mail','su-pass','su-phone'].forEach(id=>{ setErr(id+'-err',''); fieldBad(id,false); });
  let bad = false;
  if (!name) { setErr('su-name-err','اكتب اسمك'); fieldBad('su-name',true); bad = true; }
  if (!mail) { setErr('su-mail-err','اكتب إيميلك'); fieldBad('su-mail',true); bad = true; }
  else if (!mailOk(mail)) { setErr('su-mail-err','الإيميل مش مظبوط'); fieldBad('su-mail',true); bad = true; }
  else if (accounts().some(x => String(x.email||'').toLowerCase() === mail.toLowerCase())) {
    setErr('su-mail-err','الإيميل ده متسجل قبل كده · ادخل بيه'); fieldBad('su-mail',true); bad = true; }
  if (pass.length < 6) { setErr('su-pass-err','كلمة السر 6 حروف على الأقل'); fieldBad('su-pass',true); bad = true; }
  if (phone.length < 10) { setErr('su-phone-err','رقم الموبايل مطلوب · الشركة بتكلمك عليه'); fieldBad('su-phone',true); bad = true; }
  if (bad) { toast('فيه بيانات ناقصة تحت'); return; }
  const acc = {name:name, email:mail, pass:pass, phone:phone, role:null, district:null, want:null, approved:false};
  saveAccounts(accounts().concat([acc]));
  saveUser(Object.assign({signed:true}, acc));
  location.hash = state.signupRole==='company' ? '#/join/company' : (state.signupRole==='client' ? '#/join/client' : '#/join/seeker');
  render();
  toast('حسابك اتعمل · كمّل بياناتك');
}
/* كروت نوع الحساب — بتظهر من أول شاشة ومن شاشة التسجيل */
const ROLES = [
  {k:'seeker',  icn:'user',  t:'بدور على شغل',            s:'فرص ومنشورات في منطقتك، وتقديم بضغطة'},
  {k:'company', icn:'brief', t:'بدور على ناس تشتغل',       s:'انشر فرصة وشوف اللي بيقدموا'},
  {k:'client',  icn:'tools', t:'بدور على حد يعمل حاجة',    s:'اكتب محتاج إيه، وأي حد يرد عليك بعرضه'}
];
function roleCardHtml(r, cur, attr){
  const a = attr || 'data-srole';
  return '<button class="rolecard sm'+(cur===r.k?' sel':'')+'" '+a+'="'+r.k+'">'+
    '<div class="tile lg">'+ic(r.icn,20)+'</div>'+
    '<div class="grow" style="text-align:right"><b>'+r.t+'</b>'+
      '<div class="rs">'+r.s+'</div></div>'+
    '<span class="rcheck">'+ic('check',14,2.6)+'</span></button>';
}
function rolePickBlock(cur, attr){
  return '<div class="rolepick">'+ROLES.map(function(r){ return roleCardHtml(r, cur, attr); }).join('')+'</div>';
}
function roleTitle(k){ const r = ROLES.find(function(x){return x.k===k;}); return r ? r.t : ''; }

function scrWelcome(){
  return '<div class="welcome">'+
    '<div class="wlogo"><img src="'+LOGO_LG+'" alt="شغلانة ليك"></div>'+
    '<h1 class="wh1">شغل في مصر، من غير وسيط</h1>'+
    '<p class="wsub">فرص شغل ومنشورات من كل محافظات مصر، من الجروبات اللي الشغل بيتوه فيها. دوّر، قدّم، وكلّم صاحب الشغل على طول.</p>'+
    '<div class="wfree">'+ic('check',13,2.6)+'<span>مجاني بالكامل للباحثين عن عمل · مفيش رسوم ومفيش اشتراك</span></div>'+
    '<p class="rph">إنت بتدور على إيه؟</p>'+
    '<p class="rps">اختار مرة واحدة، وإحنا نظبّط باقي الشاشات على اختيارك.</p>'+
    rolePickBlock(state.signupRole, 'data-wrole')+
    '<a class="btn ghost browseguest" href="#/board" style="margin-top:12px;height:48px">شوف الفرص من غير حساب</a>'+
    '<div class="orpick"><span>أو ادخل على حسابك</span></div>'+
    '<button class="gbtn" data-google>'+GGL+'<span>ادخل بحساب جوجل</span></button>'+
    '<button class="btn ghost" data-tologin style="margin-top:10px;height:54px">تسجيل الدخول بالإيميل</button>'+
    '<p class="wterms">الدخول بجوجل أو بالإيميل، من غير رسايل تحقق بتتكلف.<br>'+
      'بالدخول إنت موافق على <a href="#/terms">الشروط</a> و<a href="#/privacy">سياسة الخصوصية</a>.</p>'+
    '<div class="botlink">معندكش حساب؟ <b data-tosignup>اعمل حساب</b></div>'+
    '<div class="apexblock">'+
      '<img class="apxe" src="'+APEX_EMBLEM+'" alt="APEX SYSTEMS">'+
      '<div class="apxt"><b>APEX SYSTEMS</b><span>مطوّر تطبيق شغلانة ليك</span></div>'+
      '<button class="apxgear" data-admin aria-label="لوحة APEX">'+ic('gear',15)+'</button>'+
    '</div>'+
    '<div class="verline">الإصدار '+APP_VERSION+'</div>'+
  '</div>';
}
function authbar(){
  return '<header class="topbar">'+
    '<button class="iconbtn" data-back>'+ic('back',18)+'</button>'+
    '<div style="flex:1;display:flex;justify-content:center"><img src="'+LOGO+'" alt="شغلانة ليك" style="height:22px;width:auto"></div>'+
    '<span class="apexmark"><img src="'+APEX_A+'" alt="APEX SYSTEMS"></span></header>';
}
function scrLogin(){
  return authbar()+
    '<div class="scroll">'+
      '<h1 class="authh1">تسجيل الدخول</h1>'+
      '<p class="authsub">ادخل بحسابك وكمّل من مكانك.</p>'+
      '<div class="field"><label>الإيميل أو رقم الموبايل</label>'+
        '<input class="input" id="lg-mail" dir="ltr" placeholder="name@example.com أو 01xxxxxxxxx">'+
        '<div class="err" id="lg-mail-err" style="display:none"></div></div>'+
      '<div class="field"><label>كلمة السر</label>'+
        '<div class="pwwrap"><input class="input" id="lg-pass" type="password" dir="ltr" placeholder="••••••••">'+
          '<button class="eye" data-eye="lg-pass" aria-label="ورّي كلمة السر">'+ic('eye',18)+'</button></div>'+
        '<div class="err" id="lg-pass-err" style="display:none"></div></div>'+
      '<button class="forgot" data-forgot>نسيت كلمة السر؟</button>'+
      '<div style="height:18px"></div>'+
      '<button class="btn" data-login>دخول</button>'+
      '<div class="divider">أو</div>'+
      '<button class="gbtn flat" data-google>'+GGL+'<span>الدخول بجوجل</span></button>'+
      '<div class="botlink">معندكش حساب؟ <b data-tosignup>اعمل حساب</b></div>'+
    '</div>';
}
function scrSignup(){
  const fromJob = !!pendingJobId();
  const rp = state.signupRole || (fromJob ? 'seeker' : '');
  const top = rp
    ? ('<div class="rolechosen"><span class="rcl">حسابك:</span><b>'+roleTitle(rp)+'</b>'+
        '<button class="rchg" data-rolechange>تغيير</button></div>')
    : ('<p class="authsub">اختار إنت بتدور على إيه الأول، وبعدها كمّل بياناتك.</p>'+ rolePickBlock(''));
  return authbar()+
    '<div class="scroll">'+
      '<h1 class="authh1">اعمل حساب</h1>'+
      (fromJob ? '<p class="authsub">دقيقة واحدة، وبعدها تقديمك بيتبعت على طول للوظيفة اللي كنت فيها. مفيش خطوة تانية.</p>' : '')+
      top+
      '<div class="orpick"><span>بياناتك</span></div>'+
      '<div class="field"><label>الاسم بالكامل</label>'+
        '<input class="input" id="su-name" placeholder="أحمد سمير">'+
        '<div class="err" id="su-name-err" style="display:none"></div></div>'+
      '<div class="field"><label>الإيميل أو رقم الموبايل</label>'+
        '<input class="input" id="su-mail" inputmode="email" dir="ltr" placeholder="name@example.com">'+
        '<div class="err" id="su-mail-err" style="display:none"></div></div>'+
      '<div class="field"><label>كلمة السر</label>'+
        '<div class="pwwrap"><input class="input" id="su-pass" type="password" dir="ltr" placeholder="8 حروف على الأقل">'+
          '<button class="eye" data-eye="su-pass" aria-label="ورّي كلمة السر">'+ic('eye',18)+'</button></div>'+
        '<div class="strbar s0" id="su-str"><i></i><i></i><i></i></div>'+
        '<div class="strtxt" id="su-strtxt">كلمة السر ضعيفة · خليها 6 حروف على الأقل</div>'+
        '<div class="err" id="su-pass-err" style="display:none"></div></div>'+
      '<div class="field"><label>رقم الموبايل <span class="must">مطلوب</span></label>'+
        '<input class="input" id="su-phone" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx">'+
        '<div class="fhint">الشركة بتكلمك على الرقم ده، ومش بيظهر لحد غير لما تقدّم.</div>'+
        '<div class="err" id="su-phone-err" style="display:none"></div></div>'+
      '<div style="height:16px"></div>'+
      '<button class="btn" data-signup>إنشاء الحساب</button>'+
      '<p class="wterms" style="text-align:center;margin-top:12px">بإنشاء الحساب إنت موافق على <a href="#/terms">الشروط</a> و<a href="#/privacy">سياسة الخصوصية</a>.</p>'+
      '<div class="botlink">عندك حساب؟ <b data-tologin>ادخل</b></div>'+
    '</div>';
}
function scrRole(){
  return '<header class="topbar"><div style="flex:1;min-width:0">'+
      '<div class="brand"><img src="'+LOGO+'" alt="شغلانة ليك"></div>'+
      '<h1 class="h1 sm">إنت بتدور على إيه؟</h1>'+
      '<p class="sub">ده بيحدد اللي هتشوفه، ومين يقدر ينشر.</p></div></header>'+
    '<div class="scroll">'+
      '<button class="rolecard" data-role="seeker">'+
        '<div class="tile lg">'+ic('user',22)+'</div>'+
        '<div class="grow" style="text-align:right"><b>بدور على شغل</b>'+
          '<div class="rs">فرص ومنشورات في منطقتك، وتقديم بضغطة</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></button>'+
      '<button class="rolecard" data-role="company">'+
        '<div class="tile lg">'+ic('brief',22)+'</div>'+
        '<div class="grow" style="text-align:right"><b>بدور على ناس تشتغل</b>'+
          '<div class="rs">انشر فرصة وشوف اللي بيقدموا</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></button>'+
      '<button class="rolecard" data-role="client">'+
        '<div class="tile lg">'+ic('tools',22)+'</div>'+
        '<div class="grow" style="text-align:right"><b>بدور على حد يعمل حاجة</b>'+
          '<div class="rs">اكتب محتاج إيه، وأي حد يرد عليك بعرضه</div></div>'+
        '<span class="chev">'+ic('chevL',17)+'</span></button>'+
      '<p class="hint">حساب الشركة بيتفتح بعد مراجعة. اللي مسجل باحث عن شغل مش هيلاقي زرار نشر في التطبيق خالص.</p>'+
    '</div>';
}
function scrJoinSeeker(){
  const g = state.google || {name:(state.user&&state.user.name)||'أحمد سمير', email:(state.user&&state.user.email)||'ahmed.samir@gmail.com'};
  const d = state.draftDistrict || '';
  const govPick = state.draftGov || '';
  const locLabel = d ? SHOGHLANA_AREAS.label(d, govPick) : (govPick || '');
  const wants = ['كاشير','باريستا','توصيل','مخزن','مبيعات','تصميم'];
  return topbar('بياناتك', {back:true})+
    '<div class="scroll hasdock">'+
      '<section class="card" style="padding:14px">'+
        '<div style="display:flex;align-items:center;gap:11px">'+avatar('p1','')+
          '<div style="flex:1;min-width:0"><b style="font-size:14px">'+esc(g.name)+'</b>'+
            '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px;direction:ltr;text-align:right">'+esc(g.email)+'</div></div>'+
          '<span class="tag ok">جوجل</span></div></section>'+
      '<section class="card" style="padding:16px;margin-top:10px">'+
        '<div class="field" style="margin-top:0"><label>رقم الموبايل <span class="must">مطلوب</span></label>'+
          '<input class="input" id="j-phone" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx" style="text-align:right" value="'+esc((state.user&&state.user.phone)||'')+'">'+
          '<div class="fhint" id="j-phone-err" style="display:none;color:#C4320A;font-weight:600">رقم الموبايل مطلوب · الشركة بتكلمك عليه</div>'+
          '<div class="fhint">بيظهر للشركة اللي بتقدّم عليها بس، ومش بيظهر في بروفايلك العام.</div></div>'+
        '<div class="field"><label>محافظتك</label>'+
          '<button class="pickbtn" data-locform>'+(locLabel?esc(locLabel):'اختار محافظتك')+ic('chevD',15)+'</button>'+
          '<div class="fhint">المحافظة كفاية — المنطقة اختياري لو عايز ترتيب أدق.</div></div>'+
        '<div class="field"><label>بتدور على إيه</label>'+
          '<input class="input" id="j-want" placeholder="اكتب اللي بتدور عليه بكلامك — مثال: كاشير أو باريستا في كافيه" value="'+esc(state.draftWant||'')+'">'+
          '<div class="chips" style="margin-top:8px">'+
          wants.map(function(w){return '<span class="chip" data-pick="want">'+w+'</span>';}).join('')+'</div>'+
          '<div class="fhint">تقدر تكتب أي حاجة، أو تدوس على واحدة من الاقتراحات.</div></div>'+
      '</section>'+
      '<p class="hint">البيانات دي بتبني بروفايلك، والشركة بتشوفه أول ما تقدّم.</p>'+
    '</div>'+
    '<div class="dock"><button class="btn" data-join="seeker">يلا نشوف الشغل</button>'+
      '<p class="docknote">مفيش رسوم · التقديم مجاني على طول</p></div>';
}
function scrJoinClient(){
  const g = state.google || {name:(state.user&&state.user.name)||'أحمد سمير', email:(state.user&&state.user.email)||'ahmed.samir@gmail.com'};
  const govPick = state.draftGov || '';
  const d = state.draftDistrict || '';
  const locLabel = d ? SHOGHLANA_AREAS.label(d, govPick) : (govPick || '');
  return topbar('اطلب حد يعمل حاجة', {back:true})+
    '<div class="scroll hasdock">'+
      '<section class="card" style="padding:14px">'+
        '<div style="display:flex;align-items:center;gap:11px">'+avatar('p1','')+
          '<div style="flex:1;min-width:0"><b style="font-size:14px">'+esc(g.name)+'</b>'+
            '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px;direction:ltr;text-align:right">'+esc(g.email)+'</div></div>'+
          '<span class="tag ok">جوجل</span></div></section>'+
      '<section class="card" style="padding:16px;margin-top:10px">'+
        '<div class="field" style="margin-top:0"><label>رقم الموبايل <span class="must">مطلوب</span></label>'+
          '<input class="input" id="j-phone" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx" style="text-align:right" value="'+esc((state.user&&state.user.phone)||'')+'">'+
          '<div class="fhint">اللي هيرد عليك بيكلمك عليه.</div></div>'+
        '<div class="field"><label>محافظتك</label>'+
          '<button class="pickbtn" data-locform>'+(locLabel?esc(locLabel):'اختار محافظتك')+ic('chevD',15)+'</button>'+
          '<div class="fhint">المحافظة كفاية — المنطقة اختياري.</div></div>'+
        '<div class="field"><label>محتاج حد يعمل إيه؟</label>'+
          '<input class="input" id="j-want" placeholder="مثال: سباك، مصمم لوجو، حد يوصّل طلب" value="'+esc(state.draftWant||'')+'"></div>'+
      '</section>'+
      '<p class="hint">هنفتحلك المنشورات على طول، تكتب تفاصيل طلبك وتنشره، وأي حد يقدر يرد عليك.</p>'+
    '</div>'+
    '<div class="dock"><button class="btn" data-join="client">يلا نكتب الطلب</button>'+
      '<p class="docknote">مجاني · مفيش رسوم على الطلبات</p></div>';
}
function scrJoinCompany(){
  const d = state.draftDistrict || '';
  return topbar('بيانات الشركة', {back:true})+
    '<div class="scroll hasdock">'+
      '<section class="card" style="padding:16px">'+
        '<div class="field" style="margin-top:0"><label>اسم الشركة أو المحل</label>'+
          '<input class="input" id="c-name" value="كافيه الواحة"></div>'+
        '<div class="field"><label>إيميل الشركة</label>'+
          '<input class="input" id="c-mail" dir="ltr" value="oasis.cafe@gmail.com" style="text-align:right">'+
          '<div class="fhint">بنبعت عليه نتيجة المراجعة.</div></div>'+
        '<div class="field"><label>منطقة المكان</label>'+
          '<button class="pickbtn" data-locform>'+(d?esc(d):'اختار منطقة المكان')+ic('chevD',15)+'</button></div>'+
      '</section>'+
      '<section class="card lockinfo" style="margin-top:10px;padding:14px">'+ic('lock',19)+
        '<div><b>النشر بيتفتح بعد المراجعة</b>'+
        '<div class="rs">بنتأكد إن الشركة حقيقية قبل أول فرصة. عادة أقل من 24 ساعة.</div></div></section>'+
      '<p class="hint">عشان كده محدش يقدر يفتح حساب باحث عن شغل وينشر فرص من وراه.</p>'+
    '</div>'+
    '<div class="dock"><button class="btn" data-join="company">كمّل</button>'+
      '<p class="docknote">المراجعة مجانية · الدفع للنشر بس</p></div>';
}
function scrCompanyMe(){
  const u = state.user || {};
  const approved = !!u.approved;
  return topbar('حساب الشركة', {big:true, action:'gear'})+
    '<div class="scroll">'+
      '<section class="card phead">'+
        '<div class="prow"><div class="tile lg">'+ic('cup',24)+'</div>'+
          '<div class="grow"><div class="pname">'+esc(u.company||'من غير اسم')+(isVipUser()?vipBadge():'')+'</div>'+
            '<div class="head">'+esc(u.district||'المنطقة مش متسجلة')+' · حساب شركة</div>'+
            (u.email?'<div class="head" style="margin-top:3px;color:var(--ink3);direction:ltr;text-align:right">'+esc(u.email)+'</div>':'')+'</div></div>'+
        (approved
          ? '<div class="statusrow" style="background:rgba(16,16,20,.05);border-color:rgba(16,16,20,.10);color:var(--ink2)">'+ic('check',15,2.4)+'<b>الحساب متأكد</b><span>النشر مفتوح</span></div>'
          : '<div class="statusrow">'+ic('lock',15)+'<b>قيد المراجعة</b><span>النشر مقفول لحد ما نوافق</span></div>')+
      '</section>'+
      freeBlock()+
      vipStrip()+
      (subsOpen() ? '' :
      '<a class="offerbar" href="#/subscribe">'+
        '<span class="obdot">'+ic('megaphone',15)+'</span>'+
        '<span class="obt"><b>الباقات والعروض</b><span>أرقام المتقدمين، السير، الشات · السعر على واتساب</span></span>'+
        '<span class="chev">'+ic('chevL',15)+'</span></a>')+
      '<div class="card" style="margin-top:10px;padding:4px 0">'+
        '<a class="row" href="#/biz"><div class="tile sm">'+ic('plus',17)+'</div>'+
          '<div class="grow"><b>نشر فرصة</b><div class="rs">'+(approved
            ? (subsOpen() ? 'النشر مفتوح · انشر فرصتك من هنا'
                          : (isSub()?'اشتراكك شغال · النشر مفتوح'
                      : (freeLeft()===3 ? '3 فرص مجانية متاحة'
                        : (freeLeft()>0 ? 'فاضل لك '+freeLeft()+' من 3 فرص مجانية' : 'خلصت الفرص المجانية · اشترك علشان تنشر'))))
            : 'مقفول لحد المراجعة')+'</div></div>'+
          (approved?'<span class="chev">'+ic('chevL',17)+'</span>':'<span class="tag">مقفول</span>')+'</a>'+

        '<a class="row" href="#/applicants"><div class="tile sm">'+ic('user',17)+'</div>'+
          '<div class="grow"><b>المتقدمين</b><div class="rs">شوف المتقدمين على فرصك</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        (subsOpen() ? '' : (function(){
          const r = ctOf(u.company || 'كافيه الواحة');
          return '<a class="row" href="#/contract"><div class="tile sm">'+ic('book',17)+'</div>'+
            '<div class="grow"><b>عقد الاشتراك</b><div class="rs">'+
              (r ? 'موقّع · '+ctDay(r.at)+' · '+esc(r.rep) : 'لسه موقّعش · اقراه ووافق قبل الاشتراك')+
            '</div></div><span class="chev">'+ic('chevL',17)+'</span></a>';
        })())+
        '<a class="row" href="#/invite"><div class="tile sm">'+ic('share',17)+'</div>'+
          '<div class="grow"><b>ادعي شركات وخد VIP</b><div class="rs">'+invCount()+' من '+VIP_TARGET+' · '+(invLeft()?'فاضل '+invLeft():'كملت')+'</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/support"><div class="tile sm">'+ic('help',17)+'</div>'+
          '<div class="grow"><b>الدعم والمساعدة</b><div class="rs">واتساب، إيميل، وأسئلة متكررة</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<div class="row" data-logout style="cursor:pointer"><div class="tile sm">'+ic('back',17)+'</div>'+
          '<div class="grow"><b>تسجيل الخروج</b><div class="rs">ترجع لشاشة الدخول</div></div></div>'+
      '</div>'+
      '<section class="card block" style="margin-top:10px"><h3>عن التطبيق</h3>'+
        '<p style="font-size:12px;line-height:1.85;color:var(--ink2);margin:0">شغلانة ليك · الإصدار '+APP_VERSION+'<br>'+
        'بيساعد الناس في مصر يلاقوا شغل قريب منهم، وبيساعد أصحاب الشغل يلاقوا ناس تشتغل.</p>'+
        '<div class="freebar">'+ic(subsOpen()?'check':'lock',13)+'<span>'+(subsOpen()
          ? 'النشر والتواصل مفتوحين دلوقتي · أي شركة بتشوف أرقام المتقدمين وبتكلمهم على واتساب'
          : 'الاشتراك للشركات بس · هو اللي بيفتح أرقام المتقدمين وملفاتهم والشات معاهم')+'</span></div>'+
        '<a class="row" href="'+SUP_MAIL_LINK+'" style="padding:6px 0"><div class="tile sm">'+ic('mail',17)+'</div>'+
          '<div class="grow"><b>كلّمنا على الإيميل</b><div class="rs" dir="ltr" style="text-align:right">'+SUP_MAIL+'</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/terms"><div class="tile sm">'+ic('book',17)+'</div>'+
          '<div class="grow"><b>شروط الاستخدام وقواعد البرنامج</b><div class="rs">المسموح والممنوع · المجاني والمدفوع</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<a class="row" href="#/privacy"><div class="tile sm">'+ic('lock',17)+'</div>'+
          '<div class="grow"><b>سياسة الخصوصية</b><div class="rs">بياناتك ومين بيشوفها</div></div>'+
          '<span class="chev">'+ic('chevL',17)+'</span></a>'+
        '<div class="apexblock sm">'+
          '<img class="apxe" src="'+APEX_EMBLEM+'" alt="APEX SYSTEMS">'+
          '<div class="apxt"><b>APEX SYSTEMS</b><span>مطوّر تطبيق شغلانة ليك</span></div>'+
        '</div></section>'+
    '</div>';
}

/* ================= filtering ================= */
function inBand(m, band){
  if (band==='أقل من 8 آلاف') return m < 8000;
  if (band==='8 لـ 12 ألف') return m >= 8000 && m < 12000;
  if (band==='12 لـ 18 ألف') return m >= 12000 && m < 18000;
  if (band==='أكتر من 18 ألف') return m >= 18000;
  return true;
}
function norm(s){ return String(s||'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim(); }
function visibleJobs(){
  const f = state.filters, q = (window.SH && SH.searchActive) ? '' : norm(state.q);
  const govOf = j => j.gov || SHOGHLANA_AREAS.govOfDistrict(j.area) || null;
  const list = state.jobs.filter(j =>
    (f.sector==='الكل' || j.cat===f.sector) &&
    (!f.gov || f.gov==='الكل' || govOf(j)===f.gov) &&
    (f.area==='الكل' || j.area===f.area) &&
    (f.type==='الكل' || j.mode===f.type) &&
    (f.pay==='الكل' || inBand(j.mth, f.pay)) &&
    (!q || norm(j.t+' '+j.b+' '+j.cat+' '+(j.gov||'')+' '+(j.area||'')+' '+(j.desc||'')).indexOf(q) > -1));
  const money = j => Number(String(j.pay).replace(/[^0-9.]/g,'')) || 0;
  if (state.sort==='الأقرب') list.sort((a,b)=>{
    const ka=kmOf(a), kb=kmOf(b);
    if (ka==null && kb==null) return 0;
    if (ka==null) return 1;
    if (kb==null) return -1;
    return ka-kb;
  });
  else if (state.sort==='الأعلى أجر') list.sort((a,b)=>money(b)-money(a));
  if (state.sort==='الأحدث') list.sort(function(a,b){
    return (isVipCo(b.co)?1:0) - (isVipCo(a.co)?1:0);
  });
  /* VIP فوق الكل — الترتيب اللي المستخدم اختاره بيفضل زي ما هو جوه كل مجموعة */
  return list.filter(function(j){ return j.vip; }).concat(list.filter(function(j){ return !j.vip; }));
}

function scrCompany(key){
  const c = COMPANIES[key] || {n:'شركة', cat:'', area:'', about:'', rate:'4.5', reviews:0, since:'2023'};
  const jobs = state.jobs.filter(j=>j.co===key);
  return topbar('صفحة الشركة', {back:true, action:'share'})+
  '<div class="scroll">'+
    '<section class="card cohero">'+
      '<div class="cohead">'+coMark(key,58)+
        '<div class="grow"><h1 class="h1 sm">'+esc(c.n)+(isVipCo(key)?vipBadge():'')+(hasBadge(c.owner)?badgeChip():'')+'</h1>'+
          '<p class="bizline">'+esc(c.cat)+' · '+esc(c.area)+'</p></div></div>'+
      '<div class="costats">'+
        '<div><b>'+jobs.length+'</b><span>وظيفة مفتوحة</span></div>'+
        (Number(c.reviews)>0&&c.rate?'<div><b>'+esc(c.rate)+'</b><span>'+c.reviews+' تقييم</span></div>':'')+
        (c.since?'<div><b>'+esc(c.since)+'</b><span>على شغلانة ليك من</span></div>':'')+
      '</div>'+
      (c.about?'<p class="coabout">'+esc(c.about)+'</p>':'')+
    '</section>'+
    '<div class="sec"><h3>وظايف مفتوحة</h3><span class="link">'+jobs.length+'</span></div>'+
    (jobs.length ? jobs.map(jobCard).join('')
      : '<div class="card" style="padding:22px;text-align:center;font-size:12.5px;color:var(--ink2)">مفيش وظايف مفتوحة دلوقتي · تابع الشركة وهنبعتلك أول ما تنزل</div>')+
  '</div>';
}

/* ================= router ================= */
const TAB_OF = {board:'board', job:'board', posts:'board', locate:'board', me:'me', person:'me',
                biz:'me', applicants:'me', threads:'threads', chat:'threads', searches:'searches', support:'me',
                gig:'board', cv:'me', certs:'me', cert:'me', subscribe:'me', admin:'me', terms:'me', privacy:'me',
                notifs:'board',
                contract:'me', vip:'me', invite:'me'};
/* الوظيفة المحفوظة للزائر — من غير ما نمسحها */
function pendingJobId(){
  try { return state.pendingJob || localStorage.getItem('pending-job') || null; } catch (e) { return state.pendingJob || null; }
}
function hashPath(){
  const raw = (location.hash||'#/board').replace(/^#\/?/,'');
  try { return decodeURIComponent(raw); } catch(e) { return raw; }
}
function render(){
  if (window.__routeOverride && window.__routeOverride()) return;   /* شاشات لوحة المطور — admin.js */
  const hadHash = !!(location.hash && location.hash.replace(/^#\/?/,''));
  const h = hashPath();
  const parts = h.split('/');
  let name = parts[0] || 'board'; const id = parts[1];
  const signedIn = !!(state.user && state.user.signed);
  /* زائر بيفتح اللينك من غير أي هاش: شاشة اختيار الدور الأول، والبورد من زرار «شوف الفرص» */
  if (!signedIn && !hadHash) name = 'welcome';
  const isOnb = (name==='welcome' || name==='role' || name==='join' || name==='login' || name==='signup');
  const isPublic = (name==='terms' || name==='privacy' || name==='support' || name==='admin');
  /* البورد وصفحة الوظيفة وصفحة الشركة مفتوحين لأي زائر — التسجيل بس وقت التقديم */
  const isOpen = (name==='board' || name==='job' || name==='company' || name==='locate');
  if (!signedIn && !isOnb && !isPublic && !isOpen) name = 'welcome';
  if (signedIn && (name==='welcome' || name==='login' || name==='signup')) name = 'board';
  /* بعد ما الراوتينج بيصحّح الاسم — الأول كان بيحسب onb قبل التصحيح،
     فأول شاشة (ترحيب/تسجيل) كانت بتظهر وعليها تاب بار التطبيق */
  const onbNow = (name==='welcome' || name==='role' || name==='join' || name==='login' || name==='signup');
  document.body.classList.toggle('onb', onbNow);
  document.body.classList.toggle('is-guest', !signedIn);
  let html = '';
  if (name==='welcome') html = scrWelcome();
  else if (name==='login') html = scrLogin();
  else if (name==='signup') html = scrSignup();
  else if (name==='role') html = scrRole();
  else if (name==='join') html = (id==='company') ? scrJoinCompany() : (id==='client' ? scrJoinClient() : scrJoinSeeker());
  else if (name==='job') html = scrJob(id);
  else if (name==='posts') html = scrPosts();
  else if (name==='locate') html = scrBoard();
  else if (name==='me') html = (state.user && state.user.role==='company') ? scrCompanyMe() : scrProfile('p1','me');
  else if (name==='person') html = scrProfile(((state.user && id && id === state.user.invite_code) ? 'p1' : (id||'p1')),'viewer');
  else if (name==='company') html = scrCompany(id);
  else if (name==='biz') html = bizAccess() ? scrBizPost() : scrProfile('p1','me');
  else if (name==='applicants') html = scrApplicants();
  else if (name==='threads') html = scrThreads();
  else if (name==='chat') { state.thread = id || 't1'; html = scrChat(state.thread); }
  else if (name==='searches') html = scrSearches();
  else if (name==='notifs') html = scrNotifs();
  else if (name==='support') html = scrSupport();
  else if (name==='terms') html = scrTerms();
  else if (name==='privacy') html = scrPrivacy();
  else if (name==='gig') html = scrGig(id);
  else if (name==='cv') html = scrCV();
  else if (name==='certs') html = scrCerts(id);
  else if (name==='cert') html = scrCert(id);
  else if (name==='subscribe') html = scrSubscribe();
  else if (name==='contract') html = (id==='print') ? scrContractPrint() : scrContract();
  else if (name==='vip') html = scrVip();
  else if (name==='invite') html = scrInvite();
  else if (name==='admin') html = !state.adminOk ? scrAdminLogin() : (id==='add' ? scrAdminAdd() : scrAdmin());
  else if (name==='cv') html = scrCV(id);
  else html = scrBoard();
  const view = document.getElementById('view');
  view.innerHTML = html;
  const tb = view.querySelector('.topbar');
  if (tb && !tb.querySelector('.apexmark')) {
    const mk = document.createElement('span');
    mk.className = 'apexmark';
    mk.innerHTML = '<img src="' + APEX_A + '" alt="APEX SYSTEMS">';
    const act = tb.querySelector('.iconbtn:last-of-type');
    if (act && act.parentNode === tb) tb.insertBefore(mk, act); else tb.appendChild(mk);
  }
  const tab = TAB_OF[name] || 'board';
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on', t.dataset.tab===tab));
  const sc = view.querySelector('.scroll');
  if (sc) sc.scrollTop = 0;
  if (typeof updateScrollCtl === 'function') updateScrollCtl();
  if (typeof ctPadInit === 'function') setTimeout(ctPadInit, 30);
  if (name === 'posts') setTimeout(markPostViews, 150);
  if (name==='locate') setTimeout(()=>openLocSheet(), 120);
  else if (name==='board' && !state.area && !state.askedLoc && !/noprompt/.test(location.search)) { state.askedLoc = 1; setTimeout(()=>openLocSheet(), 200); }
}
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(window.__tt); window.__tt = setTimeout(()=>el.classList.remove('on'), 2400);
}
function setArea(a){
  if (!a || a==='__all' || a==='كل القاهرة') {
    state.area = null;
    try { localStorage.removeItem('app-area'); } catch(e){}
    state.sort = 'الأحدث';
    closeSheet(); render();
    toast('بتشوف كل القاهرة دلوقتي');
    return;
  }
  state.area = a;
  state.gov = state.locGov || SHOGHLANA_AREAS.govOfDistrict(a) || null;
  try { localStorage.setItem('app-area', a); } catch(e){}
  try { localStorage.setItem('app-gov', state.gov || ''); } catch(e){}
  state.sort = 'الأقرب';
  closeSheet(); render();
  toast('منطقتك: ' + SHOGHLANA_AREAS.label(a, state.gov) + ' · الفرص مرتبة بالأقرب');
}
function setAreaFilter(a){
  const gov = state.locGov || state.filters.gov || 'الكل';
  if (!a || a==='__all') { state.filters.gov='الكل'; state.filters.area='الكل'; }
  else if (a==='__gov') { state.filters.gov = gov; state.filters.area = 'الكل'; }
  else { state.filters.gov = gov; state.filters.area = a; }
  closeSheet(); render();
  if (window.SH && SH.refetchBoard) SH.refetchBoard();
}
function useMyLocation(){
  if (!navigator.geolocation) { toast('المتصفح مش بيسمح بتحديد الموقع · اختار منطقتك من القايمة'); return; }
  toast('بندور على موقعك…');
  navigator.geolocation.getCurrentPosition(function(pos){
    const la=pos.coords.latitude, lo=pos.coords.longitude;
    let best=null, bd=1e9;
    ZONES.forEach(function(z){
      const d=kmBetween({lat:la,lon:lo}, z);
      if (d<bd) { bd=d; best=z; }
    });
    if (best && bd<60) {
      if (state.locMode==='form') { state.draftDistrict = best.n; closeSheet(); render(); }
      else setArea(best.n);
    }
    else toast('موقعك بعيد عن القاهرة · اختار منطقتك من القايمة');
  }, function(){
    toast('مش قادر أوصل لموقعك · اختار منطقتك من القايمة');
  }, {timeout:8000, maximumAge:600000});
}

/* ================= sheets ================= */
const SHEETS = {
  sort:{title:'ترتيب', opts:['الأحدث','الأقرب','الأعلى أجر']},
  sector:{title:'المجال', opts:['الكل'].concat(SECTORS)},
  area:{title:'المنطقة', opts:['الكل'].concat(AREAS)},
  type:{title:'نوع الدوام', opts:['الكل'].concat(TYPES)},
  pay:{title:'المرتب', opts:['الكل'].concat(PAYBANDS)}
};
function openSheet(kind){
  if (!SHEETS[kind]) return;
  const s = SHEETS[kind], cur = kind==='sort' ? state.sort : state.filters[kind];
  const body = s.opts.map(o=>'<div class="opt '+(o===cur?'sel':'')+'" data-set="'+kind+'" data-val="'+esc(o)+'">'+
      esc(o==='الكل'?'كل '+s.title:o)+'<span class="ok">'+ic('check',12,2.6)+'</span></div>').join('');
  showSheet('<h4>'+s.title+'</h4>'+body);
}
function openLocSheet(mode){
  state.locMode = (mode==='filter' || mode==='form') ? mode : 'area';
  const g = (mode==='filter') ? state.filters.gov : (mode==='form' ? state.draftGov : state.gov);
  if (g && g!=='الكل') { openLocStep2(g); return; }
  openLocStep1();
}
function openLocStep1(){
  const isFilter = state.locMode==='filter';
  const isForm = state.locMode==='form';
  const curGov = isFilter ? state.filters.gov : (isForm ? state.draftGov : state.gov);
  const chips = SHOGHLANA_AREAS.govs.map(function(g){
    return '<span class="chip zc'+(g.n===curGov?' on':'')+'" data-gov="'+esc(g.n)+'" data-name="'+esc(g.n)+'">'+esc(g.n)+'</span>';
  }).join('');
  const allOn = isFilter ? (state.filters.area==='الكل' && state.filters.gov==='الكل') : (!isForm && !state.area);
  showSheet(
    '<div class="hd"><h4>'+(isFilter?'المحافظة':(isForm?'محافظتك':'حدد محافظتك'))+'</h4><span class="skip" data-close>'+(isFilter?'إلغاء':(isForm?'إلغاء':'بعدين'))+'</span></div>'+
    '<p class="lead">'+(isFilter?'اختار المحافظة الأول، وبعدين المنطقة جواها. أو سيبها كل المحافظات.':(isForm?'اختار المحافظة الأول، وبعدين المنطقة جواها.':(isForm?'':'اختار محافظتك، وبعدين منطقتك، عشان نرتب الفرص بالأقرب.')))+'</p>'+
    '<div class="zsearch">'+ic('search',16)+'<input id="zq" placeholder="دوّر على محافظة…" autocomplete="off"></div>'+
    (isForm?'':'<div class="grid" style="margin-top:10px"><span class="chip zc wide'+(allOn?' on':'')+'" data-zone="__all">كل المحافظات</span></div>')+
    '<div class="zlist"><div class="zgroup"><div class="grid">'+chips+'</div></div></div>');
  const q = document.getElementById('zq');
  if (q) q.addEventListener('input', function(){ filterZones(q.value); });
}
function openLocStep2(gov){
  const isFilter = state.locMode==='filter';
  const isForm = state.locMode==='form';
  const cur = isFilter ? state.filters.area : (isForm ? state.draftDistrict : state.area);
  const ds = SHOGHLANA_AREAS.districtsOf(gov);
  const chips = ds.map(function(d){
    return '<span class="chip zc'+(d===cur?' on':'')+'" data-zone="'+esc(d)+'" data-name="'+esc(d)+'">'+esc(d)+'</span>';
  }).join('');
  showSheet(
    '<div class="hd"><h4>'+esc(gov)+'</h4><span class="skip" data-govback>غيّر المحافظة</span></div>'+
    '<p class="lead">'+(isFilter?'اختار المنطقة اللي عايز تشوف فرصها في '+esc(gov)+'.':'اختار منطقتك في '+esc(gov)+'.')+'</p>'+
    '<div class="zsearch">'+ic('search',16)+'<input id="zq" placeholder="دوّر على منطقة…" autocomplete="off"></div>'+
    (isFilter||isForm?'<div class="grid" style="margin-top:10px"><span class="chip zc wide" data-zone="__gov" data-govname="'+esc(gov)+'">كل '+esc(gov)+'</span></div>':'')+
    (isForm?'':'<button class="btn ghost big" data-useloc style="margin-top:10px">'+ic('pin',17)+'استخدم موقعي</button>')+
    '<div class="zlist"><div class="zgroup"><div class="grid">'+chips+'</div></div></div>');
  const q = document.getElementById('zq');
  if (q) q.addEventListener('input', function(){ filterZones(q.value); });
}
function filterZones(v){
  const q = (v||'').trim();
  const root = document.querySelector('#sheet .zlist');
  if (!root) return;
  Array.prototype.forEach.call(root.querySelectorAll('.zgroup'), function(g){
    let shown = 0;
    Array.prototype.forEach.call(g.querySelectorAll('.zc'), function(c){
      const hit = !q || (c.getAttribute('data-name')||'').indexOf(q) > -1;
      c.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    g.style.display = shown ? '' : 'none';
  });
}
function openCompose(){
  showSheet(
    '<h4>منشور جديد</h4>'+
    '<div class="chips" style="margin-bottom:10px">'+
      ['بيدور على شغل','بيدور على حد يعمل حاجة','عرض شغلانة صغيرة']
      .map((t,i)=>'<span class="chip '+(i===0?'on':'')+'" data-pick="ptype">'+t+'</span>').join('')+'</div>'+
    '<textarea class="area" id="p-text" placeholder="اكتب اللي محتاجه في سطرين…"></textarea>'+
    '<button class="btn big" style="margin-top:10px" data-publish>انشر</button>');
}
function showSheet(inner){
  const el = document.getElementById('sheet');
  el.innerHTML = '<div class="scrim" data-close></div><div class="sheet"><div class="handle"></div>'+inner+'</div>';
  el.classList.add('on');
  if (typeof updateScrollCtl === 'function') updateScrollCtl();
}
function closeSheet(){ document.getElementById('sheet').classList.remove('on'); if (typeof updateScrollCtl === 'function') updateScrollCtl(); }

/* ================= APEX: add a company by hand ================= */
function addCompany(){
  const g = id => String((document.getElementById(id)||{}).value||'').trim();
  const n = g('co-name'), area = g('co-area'), person = g('co-person');
  const phone = g('co-phone').replace(/[^0-9]/g,'');
  const mail = g('co-mail'), note = g('co-note');
  if (!n) { toast('اكتب اسم الشركة'); return; }
  if (newCos().some(function(c){ return c.n === n; }) || adminRows().some(function(r){ return r.n === n; })) {
    toast('الشركة دي موجودة في اللوحة'); return;
  }
  if (phone.length < 10) { toast('رقم الموبايل ناقص · الدعوة بتتبعت عليه'); return; }
  if (mail && !mailOk(mail)) { toast('الإيميل مش مظبوط'); return; }
  const pw = String(100000 + Math.floor(Math.random()*900000));
  const rec = {n:n, cat:state.addSector||SECTORS[0], area:area||'القاهرة', person:person,
               phone:phone, mail:mail, note:note, pw:pw, approved:false,
               at:new Date().toISOString().slice(0,10)};
  saveNewCos(newCos().concat([rec]));
  saveAccounts(accounts().concat([{name:person||n, email:mail, pass:pw, phone:phone,
    role:'company', company:n, district:rec.area, approved:false}]));
  location.hash = '#/admin'; render();
  toast('الشركة اتضافت · '+n);
}
function toggleApproval(i){
  const r = adminRows()[i];
  const list = newCos().map(function(c){
    return c.n === r.n ? Object.assign({}, c, {approved: !r.approved}) : c;
  });
  saveNewCos(list);
  saveAccounts(accounts().map(function(a){
    const hit = (r.mail && String(a.email||'').toLowerCase() === String(r.mail).toLowerCase()) ||
                (String(a.phone||'').replace(/[^0-9]/g,'') === String(r.phone||'').replace(/[^0-9]/g,'') && a.role==='company');
    return hit ? Object.assign({}, a, {approved: !r.approved}) : a;
  }));
  closeSheet(); render();
  toast(r.approved ? ('الحساب اتوقف · '+r.n) : ('الحساب اتفعّل · '+r.n+' يقدر ينشر'));
}

/* ================= events ================= */
document.addEventListener('input', function(e){
  if (!e.target || e.target.id !== 'job-q') return;
  state.q = e.target.value;
  const pos = e.target.selectionStart;
  render();
  if (window.SH && SH.refetchBoard) SH.refetchBoard();
  const el = document.getElementById('job-q');
  if (el) { el.focus(); try { el.setSelectionRange(pos,pos); } catch(err){} }
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-filter],[data-set],[data-close],[data-apply],[data-post],[data-send],[data-back],[data-toast],[data-pick],[data-loc],[data-area],[data-useloc],[data-zone],[data-gov],[data-govback],[data-compose],[data-publish],[data-google],[data-gdemo],[data-role],[data-srole],[data-wrole],[data-rolechange],[data-cvup],[data-cvview],[data-join],[data-logout],[data-locform],[data-tologin],[data-tosignup],[data-login],[data-signup],[data-eye],[data-forgot],[data-faq],[data-today],[data-gig],[data-qclr],[data-print],[data-sub],[data-plan],[data-adm-login],[data-adm-edit],[data-adm-set],[data-adm-off],[data-adm-appr],[data-addco],[data-addco-open],[data-addsector],[data-reveal],[data-admin],[data-ct-tick],[data-ct-accept],[data-ct-print],[data-ct-clearpad],[data-copy],[data-inv-demo],[data-notifs],[data-notif],[data-notif-all],[data-views]');
  if (!el) return;
  if (el.hasAttribute('data-notifs')) { location.hash = '#/notifs'; render(); return; }
  if (el.hasAttribute('data-notif-all')) { if (typeof notifReadAll === 'function') notifReadAll(); return; }
  if (el.getAttribute('data-notif')) { if (typeof notifOpen === 'function') notifOpen(el.getAttribute('data-notif')); return; }
  if (el.dataset.views) { openViewsSheet(el.dataset.views); return; }
  if (el.hasAttribute('data-sub')) { subSheet(); return; }
  if (el.hasAttribute('data-ct-tick')) {
    el.classList.toggle('on');
    el.setAttribute('aria-checked', el.classList.contains('on') ? 'true' : 'false');
    ctSyncBtn(); return;
  }
  if (el.hasAttribute('data-ct-accept')) { ctAccept(); return; }
  if (el.hasAttribute('data-ct-clearpad')) { ctPadClear(); return; }
  if (el.hasAttribute('data-copy')) { copyText(el.getAttribute('data-copy')); return; }
  if (el.hasAttribute('data-inv-demo')) {
    invBump(); render();
    toast('اتسجلت دعوة · '+invCount()+' من '+VIP_TARGET+(vipFromInvites()?' · كارت VIP اتفعّل':''));
    return;
  }
  if (el.getAttribute('data-ct-print') !== null) {
    state.ctPrint = el.getAttribute('data-ct-print') || null;
    location.hash = '#/contract/print'; render(); return;
  }
  if (el.dataset.plan) { state.payPlan = el.dataset.plan; render(); return; }
  if (el.hasAttribute('data-addco-open')) { state.addSector = state.addSector || SECTORS[0]; location.hash = '#/admin/add'; render(); return; }
  if (el.getAttribute('data-addsector') !== null) { state.addSector = el.getAttribute('data-addsector'); render(); return; }
  if (el.hasAttribute('data-addco')) { addCompany(); return; }
  if (el.getAttribute('data-adm-appr') !== null) { toggleApproval(Number(el.getAttribute('data-adm-appr'))); return; }
  if (el.getAttribute('data-adm-edit') !== null) { adminSubSheet(Number(el.getAttribute('data-adm-edit'))); return; }
  if (el.getAttribute('data-adm-set') !== null) {
    const parts = el.getAttribute('data-adm-set').split(':');
    const i = Number(parts[0]), pl = PLANS[parts[1]];
    state.adminSubs = state.adminSubs || {};
    const rowN = adminRows()[i].n;
    state.adminSubs[rowN] = {plan:pl.id, until:addMonths(pl.months)};
    closeSheet(); render();
    toast('الاشتراك اتفعّل · '+rowN);
    return;
  }
  if (el.getAttribute('data-adm-off') !== null) {
    const i2 = Number(el.getAttribute('data-adm-off'));
    state.adminSubs = state.adminSubs || {};
    const rowN2 = adminRows()[i2].n;
    state.adminSubs[rowN2] = null;
    closeSheet(); render();
    toast('الاشتراك اتوقف · '+rowN2);
    return;
  }
  if (el.hasAttribute('data-reveal')) { if (isSub()) state.reveals = (state.reveals||0) + 1; return; }
  if (el.hasAttribute('data-admin')) { location.hash = '#/admin'; render(); return; }
  if (el.hasAttribute('data-adm-login')) {
    const pin = ((document.getElementById('adm-pin')||{}).value||'').trim();
    if (pin === '1234') { state.adminOk = true; location.hash = '#/admin'; render(); toast('أهلاً يا صاحب التطبيق'); }
    else { const e2 = document.getElementById('adm-err'); if (e2) e2.style.display = 'block'; }
    return;
  }
  if (el.hasAttribute('data-cvup')) {
    const inp = document.getElementById('cv-file');
    if (inp) inp.click();
    return;
  }
  if (el.hasAttribute('data-cvview')) {
    if (!(state.user && state.user.cv_path)) { toast('مفيش سيرة مرفوعة'); return; }
    API.signedUrl('cvs', state.user.cv_path).then(function (url) {
      if (url) window.open(url, '_blank'); else toast('مش قادر أفتح السيرة دلوقتي');
    }).catch(function (e) { toast('مش قادر أفتح السيرة: ' + (e && e.message || e)); });
    return;
  }
  if (el.hasAttribute('data-qclr')) { state.q=''; render(); return; }
  if (el.hasAttribute('data-today')) { state.todayOnly = !state.todayOnly; render(); return; }
  if (el.hasAttribute('data-print')) { window.print(); return; }
  if (el.dataset.gig) {
    state.gigApplied = state.gigApplied || {};
    if (state.gigApplied[el.dataset.gig]) { toast('تقديمك وصل · الشركة هتكلّمك على رقمك'); return; }
    state.gigApplied[el.dataset.gig] = true;
    render();
    toast('اتقدّمت · الشركة هتكلّمك على رقمك');
    return;
  }
  if (el.hasAttribute('data-google')) { googleSheet(); return; }
  if (el.hasAttribute('data-gdemo')) { googleSignIn(); return; }
  if (el.hasAttribute('data-tologin')) { location.hash = '#/login'; render(); return; }
  if (el.hasAttribute('data-tosignup')) { location.hash = '#/signup'; render(); return; }
  if (el.hasAttribute('data-forgot')) { toast('بنبعت لينك تغيير كلمة السر على إيميلك'); return; }
  if (el.hasAttribute('data-faq')) { el.classList.toggle('on'); return; }
  if (el.dataset.eye) {
    const inp = document.getElementById(el.dataset.eye);
    if (inp) {
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      el.classList.toggle('on', show);
      el.innerHTML = ic(show ? 'eyeOff' : 'eye', 18);
      el.setAttribute('aria-label', show ? 'اخفي كلمة السر' : 'ورّي كلمة السر');
    }
    return;
  }
  if (el.hasAttribute('data-login')) { doLogin(); return; }
  if (el.hasAttribute('data-signup')) { doSignup(); return; }
  if (el.dataset.srole || el.dataset.wrole) {
    state.signupRole = el.dataset.srole || el.dataset.wrole;
    document.querySelectorAll('.rolepick .rolecard').forEach(function(c){
      const k = c.dataset.srole || c.dataset.wrole;
      c.classList.toggle('sel', k === state.signupRole);
    });
    const box = document.querySelector('.rolepick'); if (box) box.classList.remove('warn');
    /* من أول شاشة: الاختيار بيدخّله على التسجيل بنوعه متحدد */
    if (el.dataset.wrole) { location.hash = '#/signup'; render(); }
    return;
  }
  if (el.hasAttribute('data-rolechange')) {
    state.signupRole = ''; location.hash = '#/welcome'; render(); return;
  }
  if (el.dataset.role) {
    const pickRole = el.dataset.role;
    saveUser(Object.assign({}, state.user||{}, {signed:true, role:pickRole==='client'?'seeker':pickRole, intent:pickRole}));
    location.hash = (pickRole==='company') ? '#/join/company' : (pickRole==='client' ? '#/join/client' : '#/join/seeker');
    render(); return;
  }
  if (el.dataset.join) {
    if (el.dataset.join==='seeker') {
      const ph = String((document.getElementById('j-phone')||{}).value||'').replace(/[^0-9]/g,'');
      const err = document.getElementById('j-phone-err');
      if (ph.length < 10) { if (err) err.style.display='block'; toast('رقم الموبايل مطلوب · الشركة بتكلمك عليه'); return; }
      if (!state.draftDistrict) { toast('اختار منطقتك الأول'); openLocSheet('form'); return; }
      const wantEl = document.querySelector('[data-pick="want"].on');
      saveUser(Object.assign({}, state.user||{}, {signed:true, role:'seeker', phone:ph,
        district:state.draftDistrict, want:(wantEl&&wantEl.textContent)||'كاشير'}));
      state.area = state.draftDistrict; state.sort = 'الأقرب';
      try { localStorage.setItem('app-area', state.draftDistrict); } catch(e){}
      location.hash = '#/board'; render();
      toast('حسابك جاهز · ' + state.draftDistrict);
      return;
    }
    const co = (document.getElementById('c-name')||{}).value || 'كافيه الواحة';
    const mail = (document.getElementById('c-mail')||{}).value || '';
    if (!state.draftDistrict) { toast('اختار منطقة المكان'); openLocSheet('form'); return; }
    saveUser(Object.assign({}, state.user||{}, {signed:true, role:'company', company:co,
      email2:mail, district:state.draftDistrict, approved:false}));
    state.area = state.draftDistrict; state.sort = 'الأقرب';
    try { localStorage.setItem('app-area', state.draftDistrict); } catch(e){}
    location.hash = '#/biz'; render();
    toast('حساب الشركة اتعمل · النشر بيفتح بعد المراجعة');
    return;
  }
  if (el.hasAttribute('data-logout')) { signOut(); return; }
  if (el.dataset.filter) {
    e.preventDefault();
    if (el.dataset.filter==='area') { openLocSheet('filter'); return; }
    openSheet(el.dataset.filter); return;
  }
  if (el.dataset.set) {
    if (el.dataset.set==='sort') state.sort = el.dataset.val;
    else state.filters[el.dataset.set] = el.dataset.val;
    closeSheet(); render();
    if (window.SH && SH.refetchBoard) SH.refetchBoard();
    return;
  }
  if (el.hasAttribute('data-close')) { closeSheet(); return; }
  if (el.hasAttribute('data-loc')) { openLocSheet(); return; }
  if (el.hasAttribute('data-locform')) { openLocSheet('form'); return; }
  if (el.dataset.zone) {
    if (state.locMode==='filter') setAreaFilter(el.dataset.zone);
    else if (state.locMode==='form') {
      if (el.dataset.zone==='__all') { state.draftDistrict = null; state.draftGov = null; }
      else if (el.dataset.zone==='__gov') { state.draftDistrict = null; state.draftGov = el.dataset.govname || state.locGov || null; }
      else { state.draftDistrict = el.dataset.zone; state.draftGov = state.locGov || null; }
      closeSheet(); render();
    }
    else setArea(el.dataset.zone);
    return;
  }
  if (el.dataset.gov) {
    state.locGov = el.dataset.gov;
    if (state.locMode==='filter') state.filters.gov = el.dataset.gov;
    openLocStep2(el.dataset.gov);
    return;
  }
  if (el.hasAttribute('data-govback')) {
    state.locGov = '';
    openLocStep1();
    return;
  }
  if (el.hasAttribute('data-useloc')) { useMyLocation(); return; }
  if (el.hasAttribute('data-compose')) { openCompose(); return; }
  if (el.hasAttribute('data-publish')) {
    const ta = document.getElementById('p-text');
    const v = (ta && ta.value || '').trim();
    if (!v) { toast('اكتب المنشور الأول'); return; }
    const picked = document.querySelector('#sheet [data-pick="ptype"].on');
    publishPostReal(v, picked?picked.textContent:''); return;
  }
  if (el.dataset.apply) {
    state.applied[el.dataset.apply] = true; render();
    toast('تم التقديم · الشركة هتشوف بروفايلك'); return;
  }
  if (el.hasAttribute('data-post')) {
    if (!isSub() && freeLeft() <= 0) {
      location.hash = '#/subscribe';
      setTimeout(()=>toast('خلصت الفرص المجانية · اشترك علشان تنشر'), 260);
      return;
    }
    const title = (document.getElementById('f-title')||{}).value || 'كاشير';
    const pay = (document.getElementById('f-pay')||{}).value || '650';
    const desc = (document.getElementById('f-desc')||{}).value || '';
    const areaEl = null;
    const area = state.draftDistrict || state.area || 'وسط البلد';
    const gov = state.draftGov || SHOGHLANA_AREAS.govOfDistrict(area) || null;
    const modeEl = document.querySelector('[data-pick="mode"].on');
    const catEl = document.querySelector('[data-pick="cat"].on');
    if (!isSub()) bumpFreePost();
    state.jobs.unshift({id:'n1', t:title, b:coName(), cat:(catEl&&catEl.textContent)||'مطاعم وكافيهات', area:area, zone:area,
      pay:pay, unit:'ج.م / يوم', period:'يومي', posted:'من دلوقتي',
      rate:'4.6', reviews:38, mode:(modeEl&&modeEl.textContent)||'دوام كامل', shift:'8 ساعات · مسائي', start:'بكرة',
      desc:desc, reqs:['خبرة سنة على الأقل','سكن قريب من '+area]});
    location.hash = '#/board';
    setTimeout(()=>toast('الفرصة اتنشرت · ظاهرة للي بيدور في '+area), 260);
    return;
  }
  if (el.hasAttribute('data-send')) {
    if (typeof sendMessageReal === 'function') { sendMessageReal(); return; }
    const inp = document.getElementById('msg');
    const v = (inp.value||'').trim();
    if (!v) { toast('اكتب رسالة الأول'); return; }
    return;
  }
  if (el.hasAttribute('data-back')) { history.length>1 ? history.back() : (location.hash='#/board'); return; }
  if (el.dataset.toast) { toast(el.dataset.toast); return; }
  if (el.dataset.pick==='want') {
    const w = document.getElementById('j-want');
    if (w) { w.value = el.textContent.trim(); state.draftWant = w.value; }
    document.querySelectorAll('[data-pick="want"]').forEach(function(c){ c.classList.remove('on'); });
    el.classList.add('on');
    return;
  }
  if (el.dataset.pick) {
    const sibs = el.parentNode.querySelectorAll('[data-pick="'+el.dataset.pick+'"]');
    sibs.forEach(s=>s.classList.remove('on')); el.classList.add('on');
    if (el.dataset.pick==='area') {
      const note = document.getElementById('f-note');
      if (note) note.textContent = 'هتظهر لكل اللي بيدور على شغل في ' + el.textContent + ' والمناطق اللي حواليها (داخل 5 كم من المكان).';
    }
    return;
  }
});
document.addEventListener('keydown', e => {
  if (e.key==='Enter' && e.target.id==='msg') { e.preventDefault(); document.querySelector('[data-send]').click(); }
});
document.addEventListener('input', e => {
  if (e.target && e.target.id === 'su-pass') updateStrength(e.target.value);
});
window.addEventListener('hashchange', render);
if (/[?&]today=empty/.test(location.search)) state.todayEmpty = true;
window.addEventListener('DOMContentLoaded', function(){ seedAccounts(); seedContracts(); render(); });

/* ================= شغلانة النهاردة · السيرة الذاتية · شهادات الخبرة ================= */

const GIGS = [
  {id:'g1', t:'مروّج لفعالية', biz:'إيفنت لايف', zone:'مدينة نصر', pay:'350', need:4,
   start:'٤ العصر', dur:'٣ ساعات', icon:'megaphone',
   x:'بنفتح فرع جديد في سيتي ستارز ومحتاجين ٤ شباب أو بنات يوزّعوا فلايرات ويستقبلوا الناس عند البوابة. الشغل ٣ ساعات بس، والدفع كاش آخر اليوم ومعاه ساندوتش وعصير.',
   reqs:['هتستلم تيشيرت الفريق قبل البداية بـ نص ساعة','الدفع كاش آخر الوردية على طول','الوقفة كلها ٣ ساعات، مفيش وقت إضافي']},
  {id:'g2', t:'ويتر لفرح', biz:'قاعة النخبة', zone:'المعادي', pay:'400', need:6,
   start:'٧ بالليل', dur:'٥ ساعات', icon:'cup',
   x:'فرح كبير في قاعة النخبة، محتاجين ٦ ويتر يخدموا الطرابيزة ويلمّوا بعد العشا. اللبس أسود وأبيض والقاعة بتوفر يونيفورم.',
   reqs:['اللبس أسود وأبيض · اليونيفورم من القاعة','العشا بتاع الفريق على حساب القاعة','الدفع آخر الوردية كاش']},
  {id:'g3', t:'عدّاد مخزون', biz:'سوبرماركت الواحة', zone:'مصر الجديدة', pay:'300', need:3,
   start:'٩ الصبح', dur:'٤ ساعات', icon:'box',
   x:'جرد رفوف القسم الجاف قبل افتتاح الفرع الجديد. شغل بالورقة والقلم على الرفوف، مش محتاج خبرة كبيرة، بس محتاج تكون دقيق في العد.',
   reqs:['البداية ٩ الصبح بالظبط','مش محتاج خبرة · هيتدرب معاك مسؤول المخزن','الدفع كاش آخر اليوم']},
  {id:'g4', t:'مساعد نقل عفش', biz:'نقل السريع', zone:'شبرا', pay:'450', need:2,
   start:'١١ الصبح', dur:'٦ ساعات', icon:'truck',
   x:'نقل شقة من شبرا للعبور، محتاجين ٢ شباب يساعدوا العمال في تنزيل وتحميل العفش. العربية والفريق موجودين، والشغل بدني.',
   reqs:['شغل بدني · تنزيل وتحميل','العربية والونش من الشركة','الدفع كاش آخر اليوم']},
  {id:'g5', t:'سامبلر في سوبر ماركت', biz:'أطعمة الشرق', zone:'الدقي', pay:'280', need:5,
   start:'٥ العصر', dur:'٣ ساعات', icon:'cup',
   x:'توزيع سامبلز على الزباين عند مدخل الفرع وتعريفهم بالمنتجات الجديدة. محتاجين ٥ أشخاص بشوشين ويحبوا الكلام مع الناس.',
   reqs:['هتستلم مكان السامبلينج والمنتجات','التعامل مع الزباين بلطف · دي أهم حاجة','الدفع كاش آخر الوردية']}
];

const CERTS = [
  {id:'c1', who:'p1', biz:'كافيه سُلطان', role:'كاشير', period:'من مارس 2024 لـ سبتمبر 2025', rating:5,
   by:'محمود الشريف · مدير الفرع', code:'2026-0412',
   comment:'أحمد من أكتر الناس اللي اشتغلوا معانا التزاماً. الكاش كان مظبوط كل يوم والتقفيل ما اتأخرش مرة، والزباين كانت بتطلبه بالاسم.'},
  {id:'c2', who:'p1', biz:'إيفنت لايف', role:'مروّج فعاليات', period:'من يونيو 2025 لـ أغسطس 2025', rating:5,
   by:'نورا فتحي · مسؤولة الفعاليات', code:'2026-0388',
   comment:'اشتغل معانا ٣ فعاليات، ودايماً أول واحد يوصل وآخر واحد يمشي. بيعرف يكلّم الناس بسهولة وده اللي محتاجينه في الشغل ده.'},
  {id:'c3', who:'p1', biz:'سوبر ماركت الأمانة', role:'بائع قسم جاف', period:'من 2022 لـ 2024', rating:4,
   by:'سامي عبد الرحمن · مشرف القسم', code:'2025-0219',
   comment:'شغل مرتب ومحترم مع الزباين، واتعلم الجرد بسرعة. محتاج بس يظبط مواعيد التقفيل.'}
];


/* ---------- كل شهادة بتاعة صاحبها ---------- */
const CERT_COMMENTS = [
  'التزام في المواعيد، والشغل كان مظبوط طول الفترة.',
  'تعلّم الشغل بسرعة، والتعامل مع الزباين كان كويس.',
  'شغل مرتب ومحترم، ومفيش يوم اتأخر.',
  'سرعة في التنفيذ، وشغل كويس تحت الضغط مع الفريق.'
];
function certsOf(key){
  const k = key || 'p1';
  const own = CERTS.filter(function(c){ return (c.who || 'p1') === k; });
  if (own.length) return own;
  const p = PEOPLE[k];
  if (!p) return [];
  const base = (k.charCodeAt(1) || 65);
  return p.exp.map(function(e, i){
    return {id:k+'-c'+(i+1), who:k, biz:e.b, role:e.r, period:e.d,
      rating: Math.min(5, Math.max(3, Math.round(Number(p.rating)) || 4)),
      by:'مسؤول في '+e.b,
      code:'2026-'+String(1000 + (base*37 + i*613) % 9000),
      comment: CERT_COMMENTS[(base + i) % CERT_COMMENTS.length]};
  });
}
function allCerts(){
  const out = CERTS.slice();
  Object.keys(PEOPLE).forEach(function(k){
    certsOf(k).forEach(function(c){
      if (!out.some(function(x){ return x.id === c.id; })) out.push(c);
    });
  });
  return out;
}
function arCount(n, one, two, few, many){
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return n + ' ' + few;
  return n + ' ' + many;
}
function certOwnerName(c){
  const who = (c && c.who) || 'p1';
  const p = PEOPLE[who] || {name:'—'};
  if (who === 'p1' && state.user && state.user.name) return state.user.name;
  return p.name;
}

function todayGigs(){ return state.todayEmpty ? [] : GIGS; }

function emptyToday(){
  return '<div class="tempty">'+
    '<div class="teic">'+ic('clock',18)+'</div>'+
    '<div class="grow"><b>مفيش شغلانه النهاردة</b>'+
    '<span>لسه محدش نزّل شغل بيبدأ النهاردة. نزّل تنبيه وهنقولك أول ما ينزل.</span></div>'+
    '<button class="tbtn" data-toast="هيوصلك تنبيه أول ما تنزل شغلانة النهاردة">نبّهني</button></div>';
}

function gigCard(g){
  return '<a class="gig" href="#/gig/'+g.id+'">'+
    '<div class="gtop"><span class="gbadge">النهاردة</span>'+
      '<span class="gneed">مطلوب '+g.need+' أفراد</span></div>'+
    '<div class="gpay"><b>'+g.pay+'</b><i>ج.م</i></div>'+
    '<div class="gt">'+esc(g.t)+'</div>'+
    '<div class="gm">'+ic('clock',12)+esc(g.dur+' · من '+g.start)+'</div>'+
    '<div class="gm">'+ic('pin',12)+esc(g.zone)+'</div>'+
    '<div class="gfoot"><span class="gbiz">'+esc(g.biz)+'</span>'+
      '<span class="gsm">الدفع كاش</span></div></a>';
}

function gigWide(g){
  return '<a class="gig wide" href="#/gig/'+g.id+'">'+
    '<div class="gtop"><span class="gbadge">النهاردة</span>'+
      '<span class="gneed">مطلوب '+g.need+' أفراد</span></div>'+
    '<div class="gpay"><b>'+g.pay+'</b><i>ج.م</i></div>'+
    '<div class="gt">'+esc(g.t)+'</div>'+
    '<div class="gm">'+ic('clock',12)+esc(g.dur+' · من '+g.start)+'</div>'+
    '<div class="gm">'+ic('pin',12)+esc(g.zone)+' · '+esc(g.biz)+'</div></a>';
}

function todayStrip(){
  const gs = todayGigs();
  return '<section class="todaysec">'+
    '<div class="thead"><div class="grow"><b>شغلانة النهاردة</b>'+
      '<span>'+(gs.length ? gs.length+' فرص بتدفع آخر اليوم' : 'مفيش فرص النهاردة')+'</span></div>'+
      '<span class="tlive"><i></i>محدّث النهاردة</span></div>'+
    (gs.length ? '<div class="tstrip">'+gs.map(gigCard).join('')+'</div>' : emptyToday())+
    '</section>';
}

function scrGig(id){
  if (state.jobs && state.jobs.some(function(j){ return j.id === id; })) return scrJob(id);
  return topbar('شغلانة النهاردة', {back:true})+
    '<div class="scroll"><div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
    '<div style="font-size:14px;font-weight:700">الشغلانة مش موجودة</div>'+
    '<p style="font-size:12px;color:var(--ink2);margin-top:6px">يمكن تكون اتقفلت أو اتشالت. شوف الفرص المتاحة من تاب الفرص.</p></div></div>';
}

/* ---------- السيرة الذاتية ---------- */
const PERSON_MAIL = {};
function cvPhone(){
  const u = state.user || {};
  return u.phone ? String(u.phone) : '';
}
function cvMail(){
  const u = state.user || {};
  return u.email || u.mail || '';
}
function scrCV(key){
  const k = key || 'p1';
  const p = PEOPLE[k];
  const companyView = !!(state.user && state.user.role === 'company');
  const open = companyView ? accessOpen() : true;
  if (!p) {
    return topbar(companyView ? 'سيرة المتقدم' : 'سيرتك الذاتية', {back:true})+
      '<div class="scroll"><div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
      '<div style="font-size:14px;font-weight:700">مفيش سيرة على الحساب ده</div>'+
      '<p style="font-size:12px;color:var(--ink2);margin-top:6px">السيرة بتتعمل لوحدها من بيانات البروفايل.</p></div></div>';
  }
  if (companyView && !open) {
    return subGate('ملف المتقدم', 'ملف المتقدم متاح للمشتركين',
      '<div class="gwho">'+avatar(k,'sm')+'<div><b>'+esc(p.name)+'</b>'+
      '<span>'+esc(p.head)+' · '+esc(String(p.area).split('،')[0])+'</span></div></div>');
  }
  const ph = personPhone(k);
  const mail = (k === 'p1') ? cvMail() : '';
  const share = 'سيرة ' + p.name + (p.head?' — '+p.head:'') + (p.area?'، '+String(p.area).split('،')[0]:'') +
    '. شوفها على شغلانة ليك: ' + p.link;
  const exp = (p.exp||[]).map(e=>'<div class="cvexp"><b>'+esc(e.r)+' · '+esc(e.b)+'</b>'+
    '<span>'+esc(e.d)+'</span><i>'+esc(e.s)+'</i></div>').join('');
  const phoneCell = !ph ? '<b>مش متسجل</b>' : (open
    ? '<b dir="ltr">'+esc(ph)+'</b>'
    : '<b dir="ltr" class="cvlocked">'+esc(maskPhone(ph))+' '+ic('lock',10)+'</b>');
  const note = companyView
    ? '<div class="cvnote">'+ic(open?'check':'lock',13,2.4)+
      '<span>'+(open ? 'السيرة كاملة لأن اشتراك الشركة شغال.'
        : 'السيرة متولدة من بروفايل المتقدم. رقم الموبايل مقفول لحد ما تشترك.')+'</span></div>'
    : '<div class="cvnote">'+ic('check',13,2.4)+
      '<span>السيرة دي بتتعمل لوحدها من بيانات بروفايلك. عدّل بياناتك من حسابي وهيبتدي يتحدّث هنا.</span></div>';
  const dock = companyView
    ? '<div class="dock"><button class="btn ghost" data-print>نزّل PDF</button>'+
      (open && ph
        ? '<a class="btn" href="https://wa.me/2'+digitsOf(ph)+'" target="_blank" rel="noopener" data-reveal>واتساب للمتقدم</a>'
        : '<button class="btn" data-sub>افتح رقم المتقدم</button>')+'</div>'
    : '<div class="dock"><button class="btn ghost" data-print>نزّل PDF</button>'+
      '<a class="btn" href="https://wa.me/?text='+encodeURIComponent(share)+'" target="_blank" rel="noopener">ابعتها واتساب</a>'+
      '<div class="docknote">حاجة مش مظبوطة في سيرتك؟ <a href="'+SUP_WA_LINK+'" target="_blank" rel="noopener">كلّمنا على واتساب شغلانة ليك</a> · <span dir="ltr">'+SUP_WA_SHOW+'</span></div></div>';
  return topbar(companyView ? 'سيرة المتقدم' : 'سيرتك الذاتية', {back:true})+
  '<div class="scroll hasdock">'+
    note+
    '<div class="cvpaper">'+
      '<div class="cvhead"><img src="'+LOGO+'" alt="شغلانة ليك">'+(isVipPerson(k)?'<span class="cvseal">VIP</span>':'')+
        '<div class="cvt"><b>'+esc(p.name)+'</b>'+(p.head?'<span>'+esc(p.head)+'</span>':'')+'</div></div>'+
      '<div class="cvmeta">'+
        '<div><span>المنطقة</span><b>'+(p.area?esc(p.area):'مش متسجلة')+'</b></div>'+
        '<div><span>الموبايل</span>'+phoneCell+'</div>'+
        (mail?'<div><span>الإيميل</span><b dir="ltr" class="small">'+esc(mail)+'</b></div>':'')+
        (p.age?'<div><span>السن</span><b>'+p.age+' سنة</b></div>':'')+
      '</div>'+
      '<div class="cvsec"><h4>بدور على</h4><p>'+(p.head?esc(p.head):'لسه مش متسجل')+'</p></div>'+
      '<div class="cvsec"><h4>الخبرة</h4>'+(exp||'<p style="font-size:12px;color:var(--ink2);margin:0">لسه مفيش خبرة متسجلة</p>')+'</div>'+
      '<div class="cvsec"><h4>المهارات</h4>'+((p.skills||[]).length
        ? '<div class="cvchips">'+p.skills.map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>'
        : '<p style="font-size:12px;color:var(--ink2);margin:0">لسه مفيش مهارات متسجلة</p>')+'</div>'+
      ((Number(p.reviews)>0&&p.rating)
        ? '<div class="cvsec"><h4>التقييم</h4><div class="cvrate">'+stars(p.rating,13)+
          '<b>'+esc(p.rating)+'</b><span>'+p.reviews+' تقييم من شركات</span></div></div>'
        : '')+
      (certsOf(k).length
        ? '<div class="cvsec"><h4>شهادات الخبرة</h4><div class="cvrate">'+ic('star',13)+
          '<b>'+certsOf(k).length+' شهادات</b><span>موثّقة من شغلانة ليك</span></div></div>'
        : '')+
      '<div class="cvfoot"><span>اتعملت بشغلانة ليك</span><i></i><span class="mk"><img src="'+APEX_A+'" alt="">من APEX SYSTEMS</span></div>'+
    '</div>'+
  '</div>'+
  dock;
}

/* ---------- شهادات الخبرة ---------- */
function certRow(c){
  return '<a class="certrow" href="#/cert/'+c.id+'">'+
    '<div class="seal sm">'+ic('star',15)+'</div>'+
    '<div class="grow"><b>'+esc(c.role)+' · '+esc(c.biz)+'</b>'+
      '<span>'+esc(c.period)+'</span>'+
      '<div class="crrate">'+stars(c.rating,10)+'<i>'+c.rating+' من 5</i></div></div>'+
    '<span class="chev">'+ic('chevL',16)+'</span></a>';
}
function scrCerts(key){
  const k = key || 'p1';
  const list = certsOf(k);
  const who = certOwnerName({who:k});
  const bizCount = new Set(list.map(c=>c.biz)).size;
  return topbar('شهادات الخبرة', {back:true, action:'share'})+
  '<div class="scroll">'+
    (list.length ? '<section class="card certsum">'+
      '<div class="csumtop"><div class="seal lg">'+ic('star',22)+'</div>'+
        '<div class="grow"><b>'+arCount(list.length,'شهادة واحدة موثّقة','شهادتين موثّقتين','شهادات موثّقة','شهادة موثّقة')+'</b>'+
        '<span>لـ '+esc(who)+' · من '+arCount(bizCount,'شركة واحدة','شركتين','شركات','شركة')+'</span></div></div>'+
      '<p>كل شهادة بتتأكد من شغلانة ليك إن الشغل خلص فعلاً وإن الشركة قيّمتك. أي شركة بتفتحها بتعرف إنها حقيقية من الكود اللي عليها.</p>'+
    '</section>' : '')+
    (list.length ? list.map(certRow).join('')
      : '<div class="card" style="padding:22px;text-align:center;font-size:12.5px;color:var(--ink2);margin-top:10px;line-height:1.9">لسه مفيش شهادات خبرة على الحساب</div>')+
    '<section class="card block" style="margin-top:12px"><h3>إزاي بتاخد شهادة؟</h3>'+
      '<div class="howto"><b>1</b><span>بتقدّم على شغلانة ليك وتتفق مع الشركة.</span></div>'+
      '<div class="howto"><b>2</b><span>لما الشغل يخلص، الشركة بتأكد إنك خلّصته.</span></div>'+
      '<div class="howto"><b>3</b><span>بتقيّمك بالنجوم وتكتب رأيها، والشهادة بتنزل على بروفايلك على طول.</span></div>'+
    '</section>'+
  '</div>';
}
function scrCert(id){
  const c = allCerts().find(x=>x.id===id);
  if (!c) {
    return topbar('الشهادة', {back:true})+
      '<div class="scroll"><div class="card" style="padding:26px;text-align:center;margin-top:14px">'+
      '<div style="font-size:14px;font-weight:700">الشهادة مش موجودة</div>'+
      '<p style="font-size:12px;color:var(--ink2);margin-top:6px">الكود اللي في اللينك مش متسجل عندنا.</p></div></div>';
  }
  return topbar('الشهادة', {back:true, action:'share'})+
  '<div class="scroll hasdock">'+
    '<div class="certdoc">'+
      '<div class="cdhead"><img src="'+LOGO+'" alt="شغلانة ليك">'+
        '<span class="cdcode">'+esc(c.code)+'</span></div>'+
      '<h3 class="cdtitle">شهادة خبرة</h3>'+
      '<p class="cdintro">تشهد شغلانة ليك إن</p>'+
      '<div class="cdname">'+esc(certOwnerName(c))+'</div>'+
      '<p class="cdbody">اشتغل <b>'+esc(c.role)+'</b> في <b>'+esc(c.biz)+'</b><br>'+esc(c.period)+'</p>'+
      '<div class="cdseal"><div class="seal">'+ic('check',20,2.6)+'</div>'+
        '<span>موثّقة من شغلانة ليك</span></div>'+
      '<div class="cdrate">'+stars(c.rating,15)+'<b>'+c.rating+' من 5</b></div>'+
      '<div class="cdquote">«'+esc(c.comment)+'»<span>'+esc(c.by)+'</span></div>'+
      '<div class="cdfoot"><span>شغلانة ليك · شهادة موثّقة</span><span dir="ltr">'+esc(c.code)+'</span></div>'+
      '<div class="cdfoot dev"><span class="mk"><img src="'+APEX_A+'" alt="">من APEX SYSTEMS</span></div>'+
    '</div>'+
    '<div class="certnote">'+ic('check',13,2.4)+
      '<span>أي شركة بتفتح الشهادة دي تقدر تتأكد منها بالكود '+esc(c.code)+'.</span></div>'+
  '</div>'+
  '<div class="dock"><button class="btn ghost" data-print>نزّل PDF</button>'+
    '<button class="btn" data-toast="اتنسخ لينك الشهادة · يتبعت مع سيرتك">شارك</button></div>';
}
/* ================= الاشتراك · الدفع · لوحة APEX ================= */

const PRICING_NOTE = 'السعر بيتحدد مع فريق شغلانة ليك';
const PLANS = {
  m: {id:'m', name:'شهري',   months:1,  price:1000, per:'كل شهر',
      feat:['أرقام كل المتقدمين على فرصك','السيرة الكاملة لكل متقدم','شات مباشر مع المتقدمين','كل فرصة ظاهرة 30 يوم']},
  q: {id:'q', name:'٣ شهور', months:3,  price:2700, per:'كل ٣ شهور',
      feat:['كل اللي في الشهري','أولوية في ترتيب نتايج البحث','رد على المتقدمين']},
  y: {id:'y', name:'سنوي',   months:12, price:9000, per:'كل سنة',
      feat:['كل اللي في الـ٣ شهور','شارة «شركة مشتركة» على صفحتك','دعم على واتساب طول السنة']}
};

/* عروض مبدئية · النصوص والقيم بتتحدد من APEX قبل الإطلاق */
const OFFERS = [];

/* ===== الفرص المجانية: 3 لكل شركة ===== */
const FREE_POSTS = 3;
function freeMap(){ try { return JSON.parse(localStorage.getItem('app-freeposts')||'{}') || {}; } catch(e){ return {}; } }
function saveFreeMap(m){ try { localStorage.setItem('app-freeposts', JSON.stringify(m)); } catch(e){} }
function freeUsedFor(name, fallback){
  const m = freeMap();
  if (typeof m[name] === 'number') return m[name];
  if (typeof fallback === 'number') return fallback;
  return state.jobs.filter(function(j){ return j.b === name; }).length;
}
function vipPostBonus(){ return (isVipUser() && !isSub()) ? 5 : 0; }
function freeTotal(){ return FREE_POSTS + vipPostBonus(); }
function freeUsed(){ return Math.min(freeTotal(), Math.max(0, freeUsedFor(coName()))); }
function freeLeft(){ return Math.max(0, freeTotal() - freeUsed()); }
function bumpFreePost(){
  const m = freeMap(), k = coName();
  m[k] = freeUsedFor(k) + 1; saveFreeMap(m);
}
function freeLine(){
  if (isSub()) return 'النشر مفتوح · اشتراكك شغال';
  const l = freeLeft();
  if (l === 0) return 'خلصت الفرص المجانية';
  if (l === 1) return 'عندك فرصة واحدة فاضلة';
  if (l === 2) return 'عندك فرصتين مجانيتين';
  return 'عندك ' + l + ' فرص مجانية';
}
function freePips(){
  if (isSub()) return '';
  const used = freeUsed(), tot = freeTotal();
  let o = '<div class="fpips">';
  for (let i=0;i<tot;i++) o += '<i class="fpip'+(i<used?' used':'')+'"></i>';
  return o + '<span>'+used+' من '+tot+' مستخدمة</span></div>';
}
function freeBlock(opts){
  if (subsOpen()) return '';   /* المنصة مفتوحة · مفيش عدّاد فرص مجانية ولا دعوة لاشتراك */
  const sub = isSub(), l = freeLeft();
  const noLink = !!(opts && opts.noLink);
  const cta = (opts && opts.cta) || 'اشترك وافتح أرقام المتقدمين';
  return '<section class="card freepost'+(sub?' sub':(l===0?' out':''))+'">'+
      '<div class="fptop">'+ic(sub?'check':'brief',17,sub?2.4:1.7)+'<b>'+freeLine()+'</b></div>'+
      freePips()+
      '<p class="fps">'+(sub
        ? 'اشتراكك شغال · أرقام المتقدمين وسيرهم والشات مفتوحين.'
        : '3 فرص مجانية تجرب بيها، وبعدها اشترك عشان تفتح أرقام المتقدمين وسيرهم والشات.')+'</p>'+
      (vipPostBonus()?'<div style="display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:var(--accent);margin-top:8px">'+
        ic('star',13)+'<span>+'+vipPostBonus()+' فرص زيادة من كارت VIP</span></div>':'')+
      (noLink || sub ? '' :
      '<a class="fplink" href="#/subscribe">'+cta+ic('chevL',14)+'</a>')+
    '</section>';
}
const MONTHS_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const ADMIN_ROWS = [
  {n:'كافيه الواحة',      d:'مدينة نصر',  plan:'y', rev:38, posts:3},
  {n:'قاعة النخبة',       d:'المعادي',    plan:'q', rev:31, posts:1},
  {n:'سوبرماركت الواحة',  d:'مصر الجديدة', plan:'m', rev:22, posts:2},
  {n:'أطعمة الشرق',       d:'الدقي',      plan:'y', rev:44, posts:3},
  {n:'كافيه سُلطان',      d:'مدينة نصر',  plan:'q', rev:27, posts:1},
  {n:'إيفنت لايف',        d:'مدينة نصر',  plan:'y', rev:53, posts:2},
  {n:'قهوة المعادي',      d:'المعادي',    plan:'m', rev:9,  posts:1},
  {n:'جيم باور',          d:'مصر الجديدة', plan:'m', rev:16, posts:2},
  {n:'مخبز الدقي',        d:'الدقي',      plan:null, rev:0, posts:1},
  {n:'نقل السريع',        d:'شبرا',       plan:null, rev:0, posts:2},
  {n:'محل الحسيني',       d:'شبرا',       plan:null, rev:0, posts:0},
  {n:'مطعم البركة',       d:'المعادي',    plan:null, rev:0, posts:1}
];

function fmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function arDate(iso){
  const d = new Date(iso + 'T12:00:00');
  return d.getDate() + ' ' + MONTHS_AR[d.getMonth()];
}
function addMonths(n, from){
  const d = from ? new Date(from + 'T12:00:00') : new Date();
  d.setMonth(d.getMonth() + n);
  return d.toISOString().slice(0,10);
}

/* ---- the phone: masked for companies that are not subscribed ---- */
function digitsOf(ph){ return String(ph||'').replace(/[^0-9]/g,''); }
function maskPhone(ph){
  const d = digitsOf(ph);
  if (d.length < 8) return '•••• ••••';
  return d.slice(0,3) + ' ••• ••••';
}
/* قفل: الرقم بيظهر لصاحبه بس. أي حد تاني بيشوف مقنّع — حتى لو الاشتراك مفتوح. */
function isMyProfile(key){
  if (key !== 'p1') return false;
  const u = state.user || {};
  return !!(u.signed && (u.role === 'seeker' || u.role === 'company' || u.role === 'admin'));
}
function personPhone(key){
  if (isMyProfile(key) && state.user && state.user.phone) return String(state.user.phone);
  return '';
}
function subOf(){ return (state.user || {}).sub || null; }
function isSub(){
  const s = subOf();
  if (!s || !s.until) return false;
  return new Date(s.until + 'T23:59:59') >= new Date();
}

/* ================= إعدادات المنصة (app_settings) =================
   subs_gate: 'on' يعني الاشتراك مفروض · 'off' يعني المنصة مفتوحة.
   لو الإعداد لسه مجاش من السيرفر بنتعامل كأنه مفروض لحد ما يوصل،
   عشان مفيش حاجة تتفتح بالغلط. */
function appSettings(){ return (state && state.settings) || {}; }
function subsEnforced(){
  const v = appSettings().subs_gate;
  if (v === undefined || v === null || v === '') return true;
  return ['on','true','1'].indexOf(String(v).toLowerCase()) >= 0;
}
/* المنصة مفتوحة: مفيش باقات ولا أسعار ولا أي عرض اشتراك */
function subsOpen(){ return !subsEnforced(); }
/* مين بيشوف أرقام المتقدمين وسيرهم: الشركة المشتركة، وأي شركة لما المنصة تكون مفتوحة */
function accessOpen(){ return subsOpen() || isSub(); }
/* مين يفتح فورم نشر الفرصة: المطوّر، أو أي حساب مالك شركة */
function bizAccess(){
  const u = state.user || {};
  if (!u.signed) return false;
  return u.role === 'admin' || u.role === 'company' || !!u.company_id;
}
/* مين يشوف زرار «انشر وظيفة» على البورد: المطوّر، أو شركة متوافق عليها
   ونفس شرط زرار البوست بالظبط */
function jobPublishAllowed(){
  if (!bizAccess()) return false;
  const u = state.user || {};
  if (u.role === 'admin') return true;
  return companyApproved() && (subsOpen() || isSub() || postsUsedByMe() < FREE_POSTS_COMPANY);
}
function setSub(plan, method){
  const sub = {plan:plan.id, name:plan.name, months:plan.months, price:plan.price,
               method:method, until:addMonths(plan.months)};
  saveUser(Object.assign({}, state.user || {}, {sub:sub}));
  state.sub = sub;
  return sub;
}

/* ---- the phone line used on applicant cards and the applicant profile ---- */
function phoneLine(key, wide){
  const ph = personPhone(key), d = digitsOf(ph), open = accessOpen() && isMyProfile(key);
  if (!ph) {
    return '<div class="phoneline'+(wide?' wide':'')+'"><span class="ph">الرقم مش متسجل</span></div>';
  }
  if (open) {
    return '<div class="phoneline on'+(wide?' wide':'')+'">'+
      '<span class="ph" dir="ltr">'+ph+'</span>'+
      '<a class="phbtn" href="tel:+2'+d+'" data-reveal>'+ic('user',13)+'اتصل</a>'+
      '<a class="phbtn wa" href="https://wa.me/2'+d+'" target="_blank" rel="noopener" data-reveal>واتساب</a>'+
    '</div>';
  }
  return '<button class="phoneline lock'+(wide?' wide':'')+'" data-sub>'+
    '<span class="ph" dir="ltr">'+maskPhone(ph)+'</span>'+
    '<span class="phcta">'+ic('lock',12)+'افتح الرقم</span>'+
  '</button>';
}


/* ---- one gate for the three locked things: number, file, chat ---- */
function subGate(title, sub, who){
  const items = [
    'رقم المتقدم وواتساب مباشر',
    'ملف المتقدم وسيرته كاملة',
    'شات مباشر مع المتقدمين'
  ].map(function(t){ return '<div class="req"><i>'+ic('check',13,2.4)+'</i>'+t+'</div>'; }).join('');
  return topbar(title, {back:true})+
  '<div class="scroll">'+
    '<div class="gatewrap">'+
      '<div class="seal lg">'+ic('lock',22)+'</div>'+
      (who?'<div class="gatewho">'+who+'</div>':'')+
      '<h1 class="authh1">'+esc(sub)+'</h1>'+
      '<p class="authsub">المتاح للمشتركين بس. اشتراك الشركة بيفتح التلاتة مع بعض.</p>'+
      '<div class="sheetlist gatelist">'+items+'</div>'+
    '</div>'+
  '</div>'+
  '<div class="dock">'+
    '<a class="btn" href="#/subscribe">شوف الاشتراك</a>'+
    '<a class="btn ghost" href="#/applicants" style="margin-top:8px">بعدين</a>'+
    '<div class="docknote">أرقام المتقدمين · ملفاتهم · الشات — كلهم في الاشتراك</div>'+
  '</div>';
}

/* ---- the lock sheet ---- */
function subSheet(){
  if (subsOpen()) return;   /* مفيش قفل ومفيش اشتراك والمنصة مفتوحة */
  showSheet(
    '<div class="sheeth">'+ic('lock',18)+'<b>رقم المتقدم متاح للمشتركين</b></div>'+
    '<p class="sheetp">الاشتراك بيفتح رقم كل متقدم على فرصتك، وواتساب مباشر، ومن غير أي وسيط. الرقم مش بيظهر في أي مكان تاني غير بعد الاشتراك.</p>'+
    '<div class="sheetlist">'+
      '<div class="req"><i>'+ic('check',13,2.4)+'</i>أرقام كل المتقدمين على فرصك</div>'+
      '<div class="req"><i>'+ic('check',13,2.4)+'</i>ملف كل متقدم وسيرته كاملة</div>'+
      '<div class="req"><i>'+ic('check',13,2.4)+'</i>شات مباشر مع أي متقدم</div>'+
    '</div>'+
    '<a class="btn" href="#/subscribe" data-close style="margin-top:12px">شوف الاشتراك</a>'+
    '<button class="btn ghost" data-close style="margin-top:8px">بعدين</button>'
  );
}

/* ---- subscribe: plans + a direct WhatsApp / email handoff to APEX ---- */
const SUB_WA = '201019133093';
const SUB_MAIL = 'alaaadelsaad88@gmail.com';
function coName(){ return (state.user && state.user.company) || 'كافيه الواحة'; }
function subMsg(p){
  return 'أنا من شركة ' + coName() + ' على شغلانة ليك وعايز أعرف سعر خطة ' + p.name;
}
/* ---- المنصة مفتوحة: شاشة الاشتراك من غير أي باقات أو أسعار أو عرض ---- */
function scrSubsOpen(){
  const waHref = 'https://wa.me/' + SUB_WA +
    '?text=' + encodeURIComponent('أنا من تطبيق شغلانة ليك وعايز أعرف أكتر عن النشر للشركات');
  return topbar('للشركات', {back:true})+
  '<div class="scroll">'+
    '<section class="card" style="padding:18px">'+
      '<b style="font-size:15px">النشر مفتوح دلوقتي</b>'+
      '<p style="margin-top:8px;font-size:12.5px;line-height:1.95;color:var(--ink2)">مفيش باقات ولا أسعار في التطبيق الفترة دي. أي شركة عندها حساب بتنشر فرصها، وبتشوف أرقام المتقدمين، وبتكلمهم على واتساب على طول.</p>'+
      '<a class="btn" href="'+waHref+'" target="_blank" rel="noopener" style="margin-top:14px;display:flex">كلّمنا على واتساب</a>'+
      '<div class="docknote">واتساب '+SUP_WA_SHOW+'</div>'+
    '</section>'+
  '</div>';
}
function scrSubscribe(){
  /* المنصة مفتوحة · مفيش باقات ولا أسعار */
  if (subsOpen()) return scrSubsOpen();
  const plan = PLANS[state.payPlan || 'm'];
  const planCard = p => '<div class="plan' + (p.id===plan.id?' on':'') + '" role="button" tabindex="0" data-plan="'+p.id+'">'+
      '<div class="pl"><b>'+p.name+'</b></div>'+
      '<div class="ppq">السعر حسب حجم الشركة وعدد الوظائف</div>'+
      '<ul class="pflist">'+p.feat.map(f=>'<li>'+ic('check',11,2.6)+'<span>'+f+'</span></li>').join('')+'</ul>'+
      (p.id===plan.id?'<span class="pcheck">'+ic('check',13,2.6)+'</span>':'')+
    '</div>';
  const msg = subMsg(plan);
  const waHref = 'https://wa.me/' + SUB_WA + '?text=' + encodeURIComponent(msg);
  const mailHref = 'mailto:' + SUB_MAIL +
    '?subject=' + encodeURIComponent('اشتراك شركة · شغلانة ليك') +
    '&body=' + encodeURIComponent(msg);

  return topbar('الباقات والعروض', {back:true})+
  '<div class="scroll hasdock hd2">'+
    '<section class="subhero">'+
      '<div class="gtop"><span class="gbadge lg">للشركات</span><span class="ghneed">أرقام المتقدمين</span></div>'+
      '<h1 class="gh1">افتح أرقام المتقدمين</h1>'+
      '<p class="ghb">من غير اشتراك بتشوف الاسم والخبرة والتقييم بس. الاشتراك بيفتح الرقم وملف المتقدم والشات معاه، وبيفتح النشر.</p>'+
      '<div class="wfree ondark">'+ic('check',13,2.6)+'<span>3 فرص مجانية تجرب بيها، وبعدها اشترك</span></div>'+
      '<div class="shlist">'+
        '<div><i>'+ic('check',12,2.6)+'</i>رقم كل متقدم على فرصك</div>'+
        '<div><i>'+ic('check',12,2.6)+'</i>ملف المتقدم وسيرته كاملة</div>'+
        '<div><i>'+ic('check',12,2.6)+'</i>شات مباشر مع المتقدمين</div>'+
      '</div>'+
    '</section>'+
    freeBlock({noLink:true})+
    ctCardFor(plan)+
    '<div class="sec"><h3>الباقات</h3><span class="link">'+PRICING_NOTE+'</span></div>'+
    Object.values(PLANS).map(planCard).join('')+
    '<div class="offnote">'+ic('help',13)+'<span>الأسعار حسب حجم الشركة وعدد الوظائف. مفيش سعر معلن في التطبيق — ابعتلنا على واتساب وبنبعتلك عرض سعر مكتوب.</span></div>'+

    '<div class="sec"><h3>إزاي الاشتراك بيتم؟</h3></div>'+
    '<div class="card steps">'+
      '<div class="step"><i>1</i><div><b>اختار الباقة</b><span>السعر بنتفق عليه مع بعض على واتساب.</span></div></div>'+
      '<div class="step"><i>2</i><div><b>اقرا عقد الاشتراك ووافق</b><span>تقرا العقد، وتحدد إنك موافق، وتكتب اسمك وصفك — والوقت بيتسجل.</span></div></div>'+
      '<div class="step"><i>3</i><div><b>ابعتلنا على واتساب</b><span>الرسالة بتكون جاهزة وفيها اسم شركتك والباقة اللي اخترتها.</span></div></div>'+
      '<div class="step"><i>4</i><div><b>بنفعّل الاشتراك</b><span>APEX بيرد عليك ويفعّل الاشتراك، والأرقام بتتفتح على طول.</span></div></div>'+
    '</div>'+
    '<div class="paysim">'+ic('help',14)+
      '<span>الزرارين بيفتحوا واتساب أو الإيميل بس · مفيش دفع جوه التطبيق</span></div>'+
  '</div>'+
  '<div class="dock">'+
    (ctSignedFor(plan.id)
      ? '<a class="btn" href="'+waHref+'" target="_blank" rel="noopener">اشترك · كلّمنا على واتساب</a>'+
        '<a class="dockmail" href="'+mailHref+'">أو ابعتلنا إيميل</a>'+
        '<div class="docknote">'+plan.name+' · السعر بيتحدد على واتساب · العقد موقّع</div>'
      : '<a class="btn" href="#/contract">اقرا العقد ووافق الأول</a>'+
        '<div class="docknote">قبل إرسال طلب الاشتراك لازم توافق على عقد الاشتراك الإلكتروني</div>')+
  '</div>';
}

/* ---- admin ---- */
function scrAdminLogin(){
  return topbar('APEX SYSTEMS', {back:true})+
  '<div class="scroll">'+
    '<div class="adminlock"><div class="seal lg">'+ic('lock',22)+'</div>'+
      '<h1 class="authh1">دخول لوحة APEX</h1>'+
      '<p class="authsub">الشاشة دي لصاحب التطبيق بس. مش ظاهرة لأي حساب عادي.</p></div>'+
    '<div class="field"><label>كود الدخول</label>'+
      '<input class="input" id="adm-pin" dir="ltr" inputmode="numeric" maxlength="4" placeholder="••••">'+
      '<div class="err" id="adm-err" style="display:none">الكود غلط، جرّب تاني</div></div>'+
    '<button class="btn" data-adm-login style="margin-top:10px">دخول</button>'+
    '<div class="paysim" style="margin-top:12px">'+ic('help',14)+
      '<span>كود النسخة التجريبية: 1234 · في النسخة الحقيقية الكود بيتحط من السيرفر</span></div>'+
  '</div>';
}

function newCos(){ try { return JSON.parse(localStorage.getItem('app-newcos')||'[]'); } catch(e){ return []; } }
function saveNewCos(a){ try { localStorage.setItem('app-newcos', JSON.stringify(a)); } catch(e){} }
function adminRows(){
  const today = new Date().toISOString().slice(0,10);
  const subs = state.adminSubs || {};
  const mk = function(n, d, plan0, until0, rev0, extra){
    const o = subs[n];
    let plan = plan0, until = until0;
    if (o !== undefined) { plan = o ? o.plan : null; until = o ? o.until : null; }
    const active = !!(plan && until && until >= today);
    return Object.assign({n:n, d:d, plan:active?plan:null, until:active?until:null, rev:active?(rev0||0):0}, extra||{});
  };
  const mine = newCos().map(function(c){
    return mk(c.n, c.area, null, null, 0, {extra:true, phone:c.phone, mail:c.mail, pw:c.pw,
      person:c.person, approved:!!c.approved, cat:c.cat, note:c.note});
  });
  const seeded = ADMIN_ROWS.map(function(r){
    return mk(r.n, r.d, r.plan, r.plan ? addMonths(PLANS[r.plan].months,'2026-11-20') : null, r.rev, {extra:false, posts:r.posts});
  });
  const selfReg = accounts().filter(function(a){ return a.role === 'company'; })
    .filter(function(a){ return !newCos().some(function(c){ return c.n === a.company; }); })
    .map(function(a){
      return mk(a.company || a.name, a.district || '', null, null, 0,
        {extra:false, selfReg:true, phone:a.phone, mail:a.email, approved:!!a.approved, person:a.name});
    });
  const rows = mine.concat(selfReg).concat(seeded);
  const co = state.user && state.user.company;
  if (co) rows.forEach(function(r){ if (r.n === co && r.plan) r.rev += (state.reveals||0); });
  rows.forEach(function(r,i){
    r.i = i;
    const used = Math.max(0, freeUsedFor(r.n, typeof r.posts === 'number' ? r.posts : 0));
    r.used = Math.min(FREE_POSTS, used);
    r.left = Math.max(0, FREE_POSTS - used);
    r.free = !r.plan;
    r.ct = ctOf(r.n);
  });
  return rows;
}
function inviteMsg(r){
  const login = r.mail || r.phone;
  return 'أنا من شغلانة ليك (APEX SYSTEMS).\n' +
    'سجّلت شركة ' + r.n + ' على التطبيق، وحسابكم جاهز.\n' +
    'الدخول: ' + login + '\nكلمة سر مؤقتة: ' + r.pw + '\n' +
    'من التطبيق تنشر أول وظيفة وتشوف المتقدمين عليها.\n' +
    'ولما تحب تشترك وتفتح أرقام المتقدمين، رد عليّ هنا وأنا بفعّلها في دقيقة.';
}
function adminSubSheet(i){
  const r = adminRows()[i];
  const opts = Object.values(PLANS).map(function(p){
    const until = addMonths(p.months);
    return '<button class="admrow" data-adm-set="'+i+':'+p.id+'">'+
      '<div class="grow"><b>'+p.name+'</b><span>لحد '+arDate(until)+'</span></div>'+
      '<span class="aprice">السعر على واتساب</span></button>';
  }).join('');
  let inv = '';
  if (r.extra) {
    const msg = inviteMsg(r);
    const waHref = 'https://wa.me/2' + digitsOf(r.phone) + '?text=' + encodeURIComponent(msg);
    const mailHref = r.mail ? ('mailto:' + r.mail + '?subject=' + encodeURIComponent('شغلانة ليك · حساب شركة ' + r.n) +
      '&body=' + encodeURIComponent(msg)) : '';
    inv =
      '<div class="invdoc">'+
        '<div class="invrow"><span>الدخول</span><b dir="ltr">'+esc(r.mail || r.phone)+'</b></div>'+
        '<div class="invrow"><span>كلمة السر المؤقتة</span><b dir="ltr">'+esc(r.pw)+'</b></div>'+
        '<div class="invrow"><span>الحساب</span><b>'+(r.approved?'مفعّل · يقدر ينشر':'مستني تفعيلك')+'</b></div>'+
      '</div>'+
      '<div class="invmsg">'+esc(msg)+'</div>'+
      '<a class="btn" href="'+waHref+'" target="_blank" rel="noopener" style="margin-top:10px">ابعت الدعوة · واتساب</a>'+
      (mailHref?'<a class="dockmail" href="'+mailHref+'">أو ابعت إيميل</a>':'')+
      '<button class="btn ghost" data-adm-appr="'+i+'" style="margin-top:8px">'+
        (r.approved?'أوقف الحساب':'فعّل الحساب · يقدر ينشر')+'</button>';
  } else if (r.selfReg) {
    inv = '<div class="invdoc">'+
        '<div class="invrow"><span>الحساب</span><b>'+(r.approved?'مفعّل · يقدر ينشر':'مستني تفعيلك')+'</b></div>'+
        '<div class="invrow"><span>سجّل نفسه</span><b dir="ltr">'+esc(r.mail || r.phone)+'</b></div>'+
      '</div>'+
      '<button class="btn" data-adm-appr="'+i+'" style="margin-top:10px">'+
        (r.approved?'أوقف الحساب':'فعّل الحساب · يقدر ينشر')+'</button>';
  }
  const ctRec = ctOf(r.n);
  const ctBlock = ctRec
    ? '<div class="invt">عقد الاشتراك</div>'+
      '<div class="ctsigmini">'+(ctRec.sig?'<img src="'+ctRec.sig+'" alt="توقيع">':ctPlaceholderSig())+'</div>'+
      '<div class="invdoc">'+
        '<div class="invrow"><span>الحالة</span><b style="color:#1a8a4a">موقّع ومقبول</b></div>'+
        '<div class="invrow"><span>اللي وقّع</span><b>'+esc(ctRec.rep)+'</b></div>'+
        '<div class="invrow"><span>الصفة</span><b>'+esc(ctRec.repTitle)+'</b></div>'+
        '<div class="invrow"><span>وقت القبول</span><b>'+ctTime(ctRec.at)+'</b></div>'+
        '<div class="invrow"><span>الباقة وقت التوقيع</span><b>'+esc(ctRec.planName)+' · '+fmt(ctRec.price)+' ج.م</b></div>'+
      '</div>'+
      '<button class="btn ghost" data-ct-print="'+esc(r.n)+'" style="margin-top:8px">افتح نسخة العقد · PDF</button>'
    : '<div class="invt">عقد الاشتراك</div>'+
      '<div class="invdoc"><div class="invrow"><span>الحالة</span><b>مش موقّع</b></div></div>'+
      '<div class="paysim" style="margin:8px 0 0">'+ic('help',13)+
        '<span>الشركة لازم توافق على العقد من التطبيق قبل ما الاشتراك يتفعّل.</span></div>';
  showSheet(
    '<div class="sheeth">'+ic('check',18,2.4)+'<b>'+esc(r.n)+'</b></div>'+
    (r.extra
      ? '<p class="sheetp">'+esc(r.d)+(r.person?' · '+esc(r.person):'')+'</p>'
      : '<p class="sheetp">ده اللي بتعمله بعد ما ترد على الشركة على واتساب: تفعّل الاشتراك وتحدد آخر يوم.</p>')+
    inv+
    ctBlock+
    '<div class="invt">الاشتراك</div>'+
    '<div class="sheetlist">'+opts+'</div>'+
    (r.plan ? '<button class="btn ghost" data-adm-off="'+i+'" style="margin-top:10px">أوقف الاشتراك</button>' : '')+
    '<button class="btn ghost" data-close style="margin-top:8px">قفل</button>'
  );
}
function scrAdminAdd(){
  const sel = state.addSector || SECTORS[0];
  return topbar('شركة جديدة', {back:true})+
  '<div class="scroll hasdock">'+
    '<section class="card" style="padding:16px">'+
      '<div class="field" style="margin-top:0"><label>اسم الشركة</label>'+
        '<input class="input" id="co-name" placeholder="مثال: مطعم الزيتونة"></div>'+
      '<div class="field"><label>المجال</label><div class="chips">'+
        SECTORS.map(function(c){ return '<span class="chip '+(c===sel?'on':'')+'" data-addsector="'+esc(c)+'">'+esc(c)+'</span>'; }).join('')+
      '</div></div>'+
      '<div class="field"><label>المنطقة</label>'+
        '<input class="input" id="co-area" placeholder="مثال: المعادي"></div>'+
      '<div class="field"><label>مسؤول التواصل</label>'+
        '<input class="input" id="co-person" placeholder="اسم اللي هتكلمه"></div>'+
      '<div class="field"><label>رقم الموبايل</label>'+
        '<input class="input" id="co-phone" dir="ltr" inputmode="numeric" placeholder="01xxxxxxxxx">'+
        '<div style="font-size:10.5px;color:var(--ink3);margin:6px 2px 0">الدعوة بتتبعت على الرقم ده</div></div>'+
      '<div class="field"><label>إيميل الشركة <span style="color:var(--ink3);font-weight:400">(اختياري)</span></label>'+
        '<input class="input" id="co-mail" dir="ltr" inputmode="email" placeholder="name@company.com"></div>'+
      '<div class="field"><label>ملاحظة <span style="color:var(--ink3);font-weight:400">(اختياري)</span></label>'+
        '<textarea class="area" id="co-note" placeholder="مثال: فتحوا فرع جديد وبيدوروا على 3 موظفين"></textarea></div>'+
    '</section>'+
    '<div class="paysim" style="margin:14px 2px 0">'+ic('help',14)+
      '<span>الشركة هتتضاف في اللوحة «مش مشترك»، وبعدها تبعتلها الدعوة من اللوحة نفسها</span></div>'+
  '</div>'+
  '<div class="dock"><button class="btn" data-addco>أضف الشركة</button>'+
    '<div class="docknote">هتتضاف باسمها ومجالها ومنطقتها</div></div>';
}
function scrAdmin(){
  const rows = adminRows();
  const subs = rows.filter(function(r){ return r.plan; }).length;
  const reveals = rows.reduce(function(a,r){ return a + (r.rev||0); }, 0);
  const income = rows.reduce(function(a,r){ return a + (r.plan ? PLANS[r.plan].price : 0); }, 0);
  const kpi = (v,l,extra) => '<div class="kpi"><b>'+v+'</b><span>'+l+'</span>'+(extra?'<i>'+extra+'</i>':'')+'</div>';
  const list = rows.map(function(r){
    return '<button class="crow" data-adm-edit="'+r.i+'">'+
      '<div class="grow"><b>'+esc(r.n)+'</b>'+
        '<span>'+esc(r.d)+' · '+r.rev+' رقم اتفتح</span>'+
        '<span class="fpline'+(r.plan?' sub':(r.left===0?' out':''))+'">'+
          (r.plan ? 'اشتراك ساري'
                  : 'فرص مجانية: '+r.used+' من '+FREE_POSTS+' · فاضل '+r.left)+
        '</span>'+
        '<span class="ctline'+(r.ct?' on':'')+'">'+
          (r.ct ? 'العقد موقّع · '+ctDay(r.ct.at) : 'العقد مش موقّع')+
        '</span></div>'+
      (r.plan
        ? '<div class="cstat on"><b>'+PLANS[r.plan].name+'</b><span>لحد '+arDate(r.until)+'</span></div>'
        : '<div class="cstat"><b>مش مشترك</b><span>'+(r.extra?'ابعت دعوة':(r.selfReg?(r.approved?'سجّل نفسه':'مستني تفعيلك'):'لسه مجرّب'))+'</span></div>')+
      '<span class="cedit">'+ic('chevL',12,2)+'</span>'+
    '</button>';
  }).join('');

  return topbar('لوحة APEX', {back:true, action:'gear'})+
  '<div class="scroll">'+
    '<section class="adminhero">'+
      '<div class="gtop"><span class="gbadge lg">APEX</span><span class="ghneed">نسخة تجريبية</span></div>'+
      '<h1 class="gh1">لوحة المتابعة</h1>'+
      '<p class="ghb">الشركات، الاشتراكات، والأرقام اللي اتفتحت. دوس على أي شركة عشان تفعّل اشتراكها.</p>'+
      '<button class="btn addco" data-addco-open>'+ic('plus',17,2.2)+'أضف شركة</button>'+
    '</section>'+
    '<div class="kpis">'+
      kpi(rows.length, 'شركة مسجّلة')+
      kpi(subs, 'مشتركة دلوقتي')+
      kpi(reveals, 'رقم اتفتح')+
      kpi(rows.filter(function(r){ return !r.plan; }).length, 'على الفرص المجانية')+
      kpi(fmt(income)+' ج.م', 'الدخل الكلي', 'أسعار مبدئية')+
    '</div>'+
    '<div class="sec"><h3>الشركات</h3><span class="link">'+rows.length+' · '+rows.filter(function(r){ return r.ct; }).length+' عقد موقّع</span></div>'+
    '<div class="card" style="padding:4px 0">'+list+'</div>'+
    '<div class="paysim" style="margin:14px 2px 0">'+ic('help',14)+
      '<span>الأرقام دي تجريبية للعرض · «رقم اتفتح» بيتحسب للشركات المشتركة بس · الأسعار مبدئية</span></div>'+
  '</div>';
}

/* ================= الشروط والخصوصية ================= */
function legalSec(title, body){
  return '<section class="card block legal"><h3>'+esc(title)+'</h3>'+body+'</section>';
}
function legalList(items){
  return '<div class="reqs legal-list">'+items.map(function(t){
    return '<div class="req"><i>'+ic('check',12,2.4)+'</i><span>'+esc(t)+'</span></div>';
  }).join('')+'</div>';
}
function legalNo(items){
  return '<div class="reqs legal-list">'+items.map(function(t){
    return '<div class="req"><i class="no">×</i><span>'+esc(t)+'</span></div>';
  }).join('')+'</div>';
}
function scrTerms(){
  return topbar('شروط الاستخدام', {back:true})+
  '<div class="scroll">'+
    '<section class="card legalhero"><b>قواعد شغلانة ليك</b>'+
      '<span>مكتوبة بالعامية عشان تبقى واضحة. استخدامك للتطبيق معناه إنك موافق عليها.</span></section>'+
    legalSec('شغلانة ليك إيه؟',
      '<p>شغلانة ليك بتوصل اللي بيدور على شغل في مصر بأصحاب الشغل. الشركة بتنشر الفرصة، والباحث بيقدّم، والشات بينهم جوه التطبيق. إحنا مش مكتب توظيف ومش طرف في الاتفاق اللي بينك وبين الشركة.</p>')+
    legalSec('مين يقدر يستخدمه؟',
      '<p>أي حد 18 سنة أو أكتر بيدور على شغل، وأي شركة أو محل أو مطعم أو ورشة ليها نشاط حقيقي. الحساب فردي: ممنوع تفتح حساب باسم حد تاني أو تبيع حسابك.</p>')+
    legalSec('الشركة مسموح لها',
      legalList(['تنشر فرص حقيقية موجودة فعلاً عندها',
        'تكتب المرتب والمتطلبات والشيفت بوضوح',
        'ترد على المتقدمين اللي قدموا على فرصها',
        'تطلب من المتقدم بيانات الشغل بس (خبرة، مواعيد، أوراق)']))+
    legalSec('الشركة ممنوعة من',
      legalNo(['فرصة وهمية أو «تدريب» بيدفع فيه المتقدم',
        'تطلب من المتقدم فلوس أو تأمين أو يشتري أدوات أو يدفع مقابل التقديم',
        'تكرار نفس الفرصة كل يوم عشان تفضل في الأول',
        'استخدام أرقام المتقدمين في تسويق أو رسايل جماعية أو سبام',
        'تنشر فرصة مش موجودة عشان تجمع أرقام',
        'تنشر رقم أو بيانات متقدم بره التطبيق']))+
    legalSec('الباحث مسموح له',
      legalList(['يقدّم على قد ما يحب، من غير أي فلوس',
        'يعمل سيرته الذاتية وشهادات خبرته من التطبيق',
        'يتكلم مع الشركة في الشات بعد ما يقدّم']))+
    legalSec('الباحث ممنوع من',
      legalNo(['بيانات كاذبة أو خبرة مش بتاعته',
        'رسايل جماعية أو إعلانات في الشات',
        'يطلب فلوس من الشركة عشان يقدّم أو يوصل حد']))+
    legalSec('المجاني والمدفوع',
      '<p><b>كل حاجة للباحث مجانية:</b> التسجيل، السيرة الذاتية، شهادات الخبرة، البحث، التقديم، والشات مع الشركة. مفيش رسوم ومفيش اشتراك على الباحث.</p>'+
      '<p style="margin-top:8px"><b>الشركة هي اللي بتدفع:</b> اشتراك شهري أو ٣ شهور أو سنوي، وهو اللي بيفتح أرقام المتقدمين وملفاتهم وسيرهم والشات معاهم. من غير اشتراك الشركة بتشوف الاسم والخبرة والتقييم بس.</p>'+
      '<p style="margin-top:8px">الأسعار الحالية مبدئية وهتتحدد قبل الإطلاق، وبتتفق عليها مع فريق شغلانة ليك على واتساب أو الإيميل.</p>')+
    legalSec('بياناتك ومين بيشوفها',
      '<p>الباحث: اسمه ومهاراته وخبرته وتقييماته ظاهرة للشركات في بروفايله. رقمه وإيميله وسيرته الكاملة مقفولين لحد ما الشركة تشترك.</p>'+
      '<p style="margin-top:8px">الشركة: اسمها ومجالها ومنطقتها ظاهرة للباحثين.</p>')+
    legalSec('إيقاف الحساب',
      '<p>بنوقف أي حساب بيخالف القواعد دي. لو شركة استخدمت أرقام المتقدمين في سبام، بنوقف الاشتراك فوراً من غير استرداد، والحساب بيتقفل.</p>')+
    legalSec('الخصوصية',
      '<p>بياناتك بتتعامل حسب <a href="#/privacy">سياسة الخصوصية</a>. النسخة دي تجريبية، وكل الشركات والوظايف والأرقام اللي فيها وهمية للعرض.</p>')+
    '<div class="verline" style="margin:18px 0 6px">الإصدار '+APP_VERSION+'</div>'+
    '<div class="apexblock sm" style="margin:0 0 20px">'+
      '<img class="apxe" src="'+APEX_EMBLEM+'" alt="APEX SYSTEMS">'+
      '<div class="apxt"><b>APEX SYSTEMS</b><span>مطوّر تطبيق شغلانة ليك</span></div>'+
    '</div>'+
  '</div>';
}
function scrPrivacy(){
  return topbar('سياسة الخصوصية', {back:true})+
  '<div class="scroll">'+
    '<section class="card legalhero"><b>بياناتك في إيد مين</b>'+
      '<span>إيه اللي بنجمعه، مين بيشوفه، وفين محفوظ.</span></section>'+
    legalSec('البيانات اللي بنجمعها',
      legalList(['بيانات الحساب: الاسم، رقم الموبايل، الإيميل',
        'بيانات السيرة: الخبرة، المهارات، المنطقة، صور الشغل',
        'بيانات الاستخدام: التقديمات، الشات، الفرص اللي فتحتها']))+
    legalSec('مين بيشوف إيه',
      '<p>الباحث بيشوف كل حاجة عن نفسه.</p>'+
      '<p style="margin-top:8px">الشركة من غير اشتراك: الاسم والمسمى والخبرة والتقييم بس — من غير رقم ولا إيميل ولا سيرة ولا شات.</p>'+
      '<p style="margin-top:8px">الشركة المشتركة: الرقم والإيميل والسيرة والشات، لأن ده اللي بتدفع فيه.</p>')+
    legalSec('محفوظة فين',
      '<p>النسخة التجريبية دي بتخزّن البيانات على جهازك في المتصفح بس، ومش بتبعت لأي سيرفر. النسخة الحقيقية هتخزّن على سيرفر مؤمّن مع صلاحيات محددة لكل نوع حساب.</p>')+
    legalSec('بنحتفظ بيها قد إيه',
      '<p>طول ما حسابك شغال. لو طلبت تحذف حسابك، بنشيل بياناتك خلال 30 يوم.</p>')+
    legalSec('حقوقك',
      legalList(['تطلب نسخة من بياناتك',
        'تصحح أي بيانات غلط',
        'تحذف حسابك — كلّمنا من «الدعم والمساعدة»']))+
    legalSec('مفيش بيع بيانات',
      '<p>مفيش بيع أو تأجير بيانات لأي طرف. أرقام المتقدمين مش بتستخدم في تسويق، وأي شركة تستخدمها في سبام بيتوقف اشتراكها.</p>')+
    legalSec('لو عندك سؤال',
      '<p>كلّمنا على واتساب <span dir="ltr">'+SUP_WA_SHOW+'</span> أو إيميل <span dir="ltr">'+SUP_MAIL+'</span>.</p>')+
    '<div class="verline" style="margin:18px 0 6px">الإصدار '+APP_VERSION+'</div>'+
    '<div class="apexblock sm" style="margin:0 0 20px">'+
      '<img class="apxe" src="'+APEX_EMBLEM+'" alt="APEX SYSTEMS">'+
      '<div class="apxt"><b>APEX SYSTEMS</b><span>مطوّر تطبيق شغلانة ليك</span></div>'+
    '</div>'+
  '</div>';
}

/* ================= page scroll: wheel, keys, floating control ================= */
function sheetIsOpen(){
  const sh = document.getElementById('sheet');
  return !!(sh && sh.classList.contains('on'));
}
function sheetScroller(){
  const sh = document.getElementById('sheet');
  const s = sh && sh.querySelector('.sheet');
  return (s && s.scrollHeight - s.clientHeight > 4) ? s : null;
}
function currentScroll(){
  if (sheetIsOpen()) return sheetScroller();
  const v = document.getElementById('view');
  if (!v) return null;
  const sc = v.querySelector('.scroll');
  if (sc) return sc;
  for (let i=0;i<v.children.length;i++){
    const k = v.children[i];
    const oy = getComputedStyle(k).overflowY;
    if ((oy==='auto'||oy==='scroll') && k.scrollHeight - k.clientHeight > 4) return k;
  }
  return null;
}
function vCanScroll(el, dy){
  if (!el || el.nodeType !== 1) return false;
  const oy = getComputedStyle(el).overflowY;
  if (oy !== 'auto' && oy !== 'scroll' && oy !== 'overlay') return false;
  const max = el.scrollHeight - el.clientHeight;
  if (max < 4) return false;
  if (dy > 0) return el.scrollTop < max - 1;
  if (dy < 0) return el.scrollTop > 1;
  return true;
}
function placeScrollCtl(sc){
  const ctl = document.getElementById('scrollctl');
  const app = document.querySelector('.app');
  if (!ctl || !app || !sc) return;
  const ar = app.getBoundingClientRect(), sr = sc.getBoundingClientRect();
  let bottom = Math.round(ar.bottom - sr.bottom) + 10;
  const dock = document.querySelector('#view .dock');
  if (dock) bottom += Math.round(dock.getBoundingClientRect().height);
  if (bottom < 14) bottom = 14;
  ctl.style.bottom = bottom + 'px';
}
function updateScrollCtl(){
  const ctl = document.getElementById('scrollctl');
  if (!ctl) return;
  const sc = currentScroll();
  const up = document.getElementById('sctl-up'), dn = document.getElementById('sctl-dn');
  if (!sc) { ctl.classList.remove('on'); ctl.setAttribute('aria-hidden','true'); return; }
  placeScrollCtl(sc);
  const max = sc.scrollHeight - sc.clientHeight;
  const can = max > 8;
  ctl.classList.toggle('on', can);
  ctl.setAttribute('aria-hidden', can ? 'false' : 'true');
  if (up) up.classList.toggle('off', !(can && sc.scrollTop > 6));
  if (dn) dn.classList.toggle('off', !(can && sc.scrollTop < max - 6));
}
function scrollPage(dir){
  const sc = currentScroll(); if (!sc) return;
  sc.scrollBy({top: dir * Math.round(sc.clientHeight * 0.82), behavior:'smooth'});
}
(function wireScroll(){
  const up = document.getElementById('sctl-up'), dn = document.getElementById('sctl-dn');
  if (up) up.addEventListener('click', function(){ scrollPage(-1); });
  if (dn) dn.addEventListener('click', function(){ scrollPage(1); });

  document.addEventListener('wheel', function(e){
    if (e.ctrlKey) return;
    const dy = e.deltaY || 0;
    if (!dy) return;
    let el = e.target;
    while (el && el.nodeType === 1 && el !== document.body && el !== document.documentElement){
      if (vCanScroll(el, dy)) return;
      el = el.parentElement;
    }
    const sc = currentScroll(); if (!sc) return;
    e.preventDefault();
    const step = e.deltaMode === 1 ? 16 : (e.deltaMode === 2 ? sc.clientHeight : 1);
    sc.scrollTop = sc.scrollTop + dy * step;
    updateScrollCtl();
  }, {passive:false});

  document.addEventListener('keydown', function(e){
    const t = e.target || {};
    const tag = (t.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const sc = currentScroll(); if (!sc) return;
    const page = Math.round(sc.clientHeight * 0.85);
    if (e.key === 'Home'){ e.preventDefault(); sc.scrollTo({top:0, behavior:'smooth'}); return; }
    if (e.key === 'End'){ e.preventDefault(); sc.scrollTo({top:sc.scrollHeight, behavior:'smooth'}); return; }
    let d = 0;
    if (e.key === 'PageDown') d = page;
    else if (e.key === 'PageUp') d = -page;
    else if (e.key === 'ArrowDown') d = 80;
    else if (e.key === 'ArrowUp') d = -80;
    else if (e.key === ' ' && !e.shiftKey && tag !== 'BUTTON' && tag !== 'A') d = page;
    else if (e.key === ' ' && e.shiftKey) d = -page;
    if (!d) return;
    e.preventDefault();
    sc.scrollBy({top:d, behavior:'smooth'});
  });

  document.addEventListener('scroll', function(){ updateScrollCtl(); }, true);
  window.addEventListener('resize', function(){ updateScrollCtl(); });
  window.addEventListener('load', function(){ updateScrollCtl(); });
  [60, 260, 700].forEach(function(ms){ setTimeout(updateScrollCtl, ms); });
  if (window.ResizeObserver){
    try {
      const ro = new ResizeObserver(function(){ updateScrollCtl(); });
      ro.observe(document.getElementById('view'));
    } catch(err){}
  }
})();

/* ================= عقد الاشتراك الإلكتروني ================= */
const CT_VER = '1.0';
const CT_BLANK = '<span class="cblank">…………………</span>';

function ctMap(){
  try { const o = JSON.parse(localStorage.getItem('app-contracts')||'{}'); return (o && o.rows) || {}; }
  catch(e){ return {}; }
}
function ctSave(rows){ try { localStorage.setItem('app-contracts', JSON.stringify({rows:rows})); } catch(e){} }
function ctOf(name){ const r = ctMap(); return r[name] || null; }
function ctDay(iso){
  const d = new Date(iso);
  return d.getDate() + ' ' + MONTHS_AR[d.getMonth()];
}
function ctTime(iso){
  const d = new Date(iso);
  let h = d.getHours(); const ap = h < 12 ? 'ص' : 'م'; h = h % 12 || 12;
  return d.getDate() + ' ' + MONTHS_AR[d.getMonth()] + ' ' + d.getFullYear() +
         ' · ' + h + ':' + String(d.getMinutes()).padStart(2,'0') + ' ' + ap;
}
function ctDraft(){
  const plan = PLANS[state.payPlan || 'm'];
  const u = state.user || {};
  const start = new Date().toISOString().slice(0,10);
  return {co: coName(), rep: (u.role === 'company' ? (u.person || '') : ''),
          repTitle:'', plan:plan.id, planName:plan.name, price:plan.price, months:plan.months,
          start:start, end:addMonths(plan.months, start), at:null, ver:CT_VER};
}
function ctSignedFor(planId){
  const r = ctOf(coName());
  return (r && r.plan === planId) ? r : null;
}
function seedContracts(){
  try {
    if (localStorage.getItem('app-contracts') !== null) return;
    const mk = function(co, rep, title, plan, at){
      const p = PLANS[plan];
      return {co:co, rep:rep, repTitle:title, plan:plan, planName:p.name, price:p.price,
              months:p.months, start:at.slice(0,10), end:addMonths(p.months, at.slice(0,10)),
              at:at, ver:CT_VER};
    };
    ctSave({
      'كافيه الواحة':     mk('كافيه الواحة','محمود عبد الله','صاحب الكافيه','y','2026-11-18T13:42:00'),
      'قاعة النخبة':      mk('قاعة النخبة','سارة فؤاد','مديرة القاعة','q','2026-11-20T11:05:00'),
      'أطعمة الشرق':      mk('أطعمة الشرق','كريم الشرقاوي','مدير التشغيل','y','2026-11-21T16:20:00'),
      'سوبرماركت الواحة': mk('سوبرماركت الواحة','هشام رمضان','مسؤول التوظيف','m','2026-12-02T10:15:00')
    });
  } catch(e){}
}

/* ---- بنود الجزاءات · كل الأرقام قيمة مبدئية ---- */
const CT_FINES = [
  ['إساءة استخدام بيانات المتقدمين أو استخدامها في غير التوظيف','10,000 ج.م'],
  ['تمرير أو مشاركة أو بيع بيانات المتقدمين لأي طرف تالت','10,000 ج.م'],
  ['نشر أو تصدير بيانات المتقدمين بره المنصة','10,000 ج.م'],
  ['التحايل على قفل الاشتراك أو الوصول للأرقام من غير اشتراك ساري','10,000 ج.م'],
  ['مشاركة الحساب مع شركة أو شخص تاني','5,000 ج.م'],
  ['طلب فلوس من المتقدمين (تأمين أو أدوات أو مقابل تقديم)','2,000 ج.م'],
  ['نشر فرصة وهمية أو مضللة','1,000 ج.م'],
  ['تأخير سداد الاشتراك','1% يوميًا بحد أقصى 20%']
];

/* ---- نص العقد ---- */
function ctSec(n, t, body){
  return '<section class="ccl"><h3><i>'+n+'</i><span>'+t+'</span></h3>'+body+'</section>';
}
function ctRows(pairs){
  return '<div class="ctrows">'+pairs.map(function(p){
    return '<div class="ctrow"><span>'+p[0]+'</span><b>'+(p[1]===null?CT_BLANK:p[1])+'</b></div>';
  }).join('')+'</div>';
}
function ctUl(items){
  return '<ul class="ctul">'+items.map(function(t){ return '<li>'+t+'</li>'; }).join('')+'</ul>';
}
function ctDoc(c, opts){
  const signed = !!c.at;
  const plan = PLANS[c.plan] || PLANS.m;
  const title = '<div class="cthead">'+
      '<div class="ctapx">APEX SYSTEMS</div>'+
      '<h1>عقد اشتراك إلكتروني</h1>'+
      '<p>منصة شغلانة ليك · نسخة الشركات</p>'+
      '<div class="ctmeta"><span>إصدار العقد '+CT_VER+'</span><span>'+fmt(plan.price)+' ج.م · '+esc(plan.name)+'</span></div>'+
    '</div>';

  const parties = ctSec('١','الطرفان',
    '<div class="ctparty"><b>الطرف الأول · المطوّر</b>'+
      ctRows([['الاسم','APEX SYSTEMS · مالكة ومطوّرة منصة شغلانة ليك'],
              ['العنوان',null],['السجل التجاري',null],['البطاقة الضريبية',null],['يمثلها',null],
              ['واتساب','0101 913 3093'],['الإيميل','alaaadelsaad88@gmail.com']])+
    '</div>'+
    '<div class="ctparty"><b>الطرف الثاني · الشركة المشتركة</b>'+
      ctRows([['اسم الشركة',esc(c.co)],['السجل التجاري',null],['العنوان',null],
              ['يمثلها',(c.rep?esc(c.rep):null)],['الصفة',(c.repTitle?esc(c.repTitle):null)],
              ['موبايل',null],['الإيميل',null]])+
    '</div>'+
    '<p class="ctnote">الفراغات دي بتتملى من واقع أوراق الشركة (السجل التجاري والعنوان) قبل التوقيع النهائي.</p>');

  const subject = ctSec('٢','موضوع العقد',
    '<p>APEX SYSTEMS بترخّص للشركة استخدام منصة شغلانة ليك (نسخة الشركات) للتوظيف عندها في مصر. الترخيص غير حصري، وغير قابل للتحويل أو إعادة الترخيص لحد تاني.</p>'+
    ctRows([['الباقة',esc(plan.name)],
            ['سعر الباقة',fmt(plan.price)+' ج.م · '+esc(plan.per)],
            ['مدة الاشتراك',c.months+' شهر'],
            ['تاريخ البداية',esc(c.start)],
            ['تاريخ النهاية',esc(c.end)],
            ['عدد فرص النشر',esc(plan.posts)]])+
    '<p class="ctsub">الباقة بتفتح للشركة:</p>'+
    ctUl(plan.feat.map(function(f){ return esc(f); }))+
    '<p class="ctnote">السعر المذكور مبدئي، والسعر النهائي بيتأكد على واتساب أو الإيميل قبل التفعيل. الاشتراك للشركة المذكورة بس، ومش بيشمل أي فرع أو شركة تانية غير باتفاق منفصل.</p>');

  const apex = ctSec('٣','التزامات APEX SYSTEMS',
    ctUl(['تشغيل المنصة وبندل الخدمة طول مدة الاشتراك، وإصلاح أي عطل يمنع استخدامها.',
          'حماية بيانات الشركة والمتقدمين، وصلاحيات وصول محددة لكل نوع حساب.',
          'الدعم على واتساب والإيميل في أيام العمل، والرد خلال 24 ساعة.',
          'إخطار الشركة بأي تغيير جوهري في الخدمة أو السعر قبل 30 يوم على الأقل من التجديد.',
          'الحفاظ على سرية بيانات الشركة اللي مش منشورة على المنصة.',
          'إتاحة سجل القبول بتاع العقد ده للشركة في أي وقت.']));

  const company = ctSec('٤','التزامات الشركة',
    ctUl(['إن بيانات الشركة اللي بتقدمها صحيحة ومحدثة، وإن اللي بيوقّع مفوّض بالتوقيع عنها.',
          'استخدام بيانات المتقدمين للتوظيف على منصة شغلانة ليك بس.',
          'عدم إعادة مشاركة أو بيع أو نشر أو تصدير بيانات المتقدمين بأي شكل.',
          'عدم مشاركة الحساب أو بيانات الدخول مع أي شركة أو شخص.',
          'عدم نشر فرص وهمية أو مضللة، أو «تدريب» بيدفع فيه المتقدم.',
          'عدم طلب أي مبلغ من المتقدمين، لا تأمين ولا أدوات ولا مقابل تقديم.',
          'الالتزام بقانون العمل المصري، وعدم التمييز بين المتقدمين.',
          'سداد قيمة الاشتراك في موعده.']));

  const banned = ctSec('٥','المحظورات',
    '<p>من غير ما يقلل من اللي فوق، دي محظورات صريحة في العقد ده:</p>'+
    ctUl(['أي جمع آلي أو جماعي لبيانات المتقدمين (scraping أو bulk collection)، أو سحب الأرقام أو الملفات من المنصة بأي طريقة.',
          'تمرير بيانات المتقدمين لأي طرف تالت: شركة توظيف، وسيط، وكالة، منصة تانية، أو أي حد بره الشركة.',
          'استخدام بيانات المتقدمين في تسويق أو رسايل جماعية أو بيع قواعد بيانات.',
          'التحايل على قفل الاشتراك: تعديل كود المنصة، أو استغلال ثغرة، أو فتح أكتر من حساب، أو الوصول للأرقام أو الملفات من غير اشتراك ساري.',
          'نشر فرص مش موجودة، أو فرصة للجمع أرقام بس.',
          'انتحال شخصية شركة تانية أو فتح حساب باسمها.']));

  const fines = ctSec('٦','الجزاءات',
    '<p>الغرامات دي بتتطبق على الشركة وممثلها المفوض اللي وقّع، عن كل واقعة، وبتمثل جزء أساسي من العقد:</p>'+
    '<div class="ctfines"><div class="ctfrow head"><span>المخالفة</span><span>الجزاء</span></div>'+
      CT_FINES.map(function(r){
        return '<div class="ctfrow"><span>'+r[0]+'</span><b>'+r[1]+'<i>قيمة مبدئية</i></b></div>';
      }).join('')+
    '</div>'+
    '<p class="ctnote">كل الأرقام دي قيمة مبدئية، وبتتحدد نهائيًا من APEX قبل الإطلاق.</p>'+
    ctUl(['APEX ليها الحق توقف الحساب أو الاشتراك فورًا في أي واقعة من اللي فوق، من غير إنذار مسبق.',
          'لو الاشتراك اتفسخ بسبب إخلال الشركة، الاشتراك المدفوع مش بيترد، والباقي من المدة بيتلغي.',
          'غرامة التأخير في السداد بتتحسب من أول يوم تأخير، ولو زاد التأخير عن 15 يوم APEX ليها الحق توقف الخدمة.',
          'الغرامات مش بتمنع APEX من المطالبة بتعويض عن أي ضرر فعلي إضافي.',
          'الشركة مسؤولة عن أي استخدام لحسابها، حتى لو حصل من موظف عندها.']));

  const data = ctSec('٧','حماية البيانات والسرية',
    ctUl(['كل طرف بيحافظ على سرية بيانات الطرف التاني، ومش بيستخدمها غير في حدود العقد ده.',
          'الشركة مسؤولة عن أي نسخة من بيانات المتقدمين بره المنصة، ولو حصل تسريب من ناحيتها بتتحمل المسؤولية الكاملة.',
          'APEX مش مسؤولة عن دقة بيانات المتقدمين، والشركة هي اللي بتتحقق منها قبل التوظيف.',
          'بعد انتهاء العقد أو فسخه: وصول الشركة لبيانات المتقدمين بيتقفل خلال 30 يوم، والشركة لازم تمسح أي نسخة عندها في نفس المدة، وبعدها استخدامها للبيانات ممنوع تمامًا.',
          'بيانات الشركة بتتحفظ طول مدة العقد و30 يوم بعدها لأغراض المحاسبة، وبعد كده بتتشال.']));

  const term = ctSec('٨','المدة والتجديد',
    ctUl(['العقد بيسري من '+esc(c.start)+' لحد '+esc(c.end)+'.',
          'التجديد بالاتفاق قبل آخر يوم بـ7 أيام على الأقل، بسعر الباقة وقت التجديد.',
          'مفيش تجديد تلقائي من غير موافقة الشركة.']));

  const end = ctSec('٩','الفسخ',
    ctUl(['الشركة تقدر تنسحب بإشعار 7 أيام قبل نهاية المدة، ومفيش استرداد عن المدة اللي استخدمتها.',
          'APEX تقدر توقف الخدمة كلها بإشعار 30 يوم، وترد نسبة الفترة المتبقية من الاشتراك.',
          'في حالة الإخلال ببنود العقد، الإيقاف فوري من غير استرداد.']));

  const law = ctSec('١٠','القانون والمحاكم',
    ctUl(['العقد ده خاضع لأحكام القانون المصري.',
          'أي نزاع بيتحل بالتفاهم، ولو مفيش تفاهم، المحاكم المصرية المختصة هي اللي بتنظر النزاع.',
          'نسخة الإيميل أو الواتساب من العقد ده معتمدة زي الأصل.']));

  const accept = ctSec('١١','القبول الإلكتروني',
    ctUl(['الشركة بتقر إن اللي بيوقّع مفوّض بالتوقيع عنها وملزم لها.',
          'التحديد على «موافق» مع كتابة الاسم والصفة وتسجيل وقت القبول بيعتبر توقيع إلكتروني صحيح وملزم للطرفين، وبيعادل التوقيع على الورق.',
          'APEX بتحتفظ بسجل القبول: الاسم، الصفة، التاريخ، الوقت، الباقة والسعر، وبتقدر تطلعه في أي وقت.',
          'الاسم المكتوب وقت القبول هو اللي بيمثل الشركة في العقد ده.']));

  const record = signed
    ? '<div class="ctrec"><div class="ctrech"><b>سجل القبول والتوقيع</b><span>موقّع</span></div>'+
        ctSigBlock(c)+
        ctRows([['الاسم',esc(c.rep)],['الصفة',esc(c.repTitle)],
                ['وقت القبول',ctTime(c.at)],['الباقة وقت التوقيع',esc(c.planName)+' · '+fmt(c.price)+' ج.م'],
                ['مدة العقد',c.months+' شهر · من '+esc(c.start)+' لـ '+esc(c.end)]])+
      '</div>'
    : '<div class="ctrec blank"><div class="ctrech"><b>سجل القبول</b><span>لسه موقّعش</span></div>'+
        '<p>الخانات دي بتتسجل أوتوماتيك وقت الموافقة: الاسم، الصفة، التاريخ، الوقت، الباقة والسعر.</p></div>';

  return '<article class="ctdoc'+(opts && opts.paper ? ' paper' : '')+'">'+
    title + parties + subject + apex + company + banned + fines + data + term + end + law + accept + record +
    '<div class="ctfoot"><span>شغلانة ليك · عقد اشتراك إلكتروني · إصدار '+CT_VER+'</span><span>APEX SYSTEMS</span></div>'+
  '</article>';
}

/* ---- شاشة العقد: قراءة + قبول ---- */
function ctSyncBtn(){
  const t = document.querySelector('[data-ct-tick]');
  const nm = ((document.getElementById('ct-name')||{}).value || '').trim();
  const tt = ((document.getElementById('ct-title')||{}).value || '').trim();
  const b = document.querySelector('[data-ct-accept]');
  if (!b) return;
  const ok = !!(t && t.classList.contains('on')) && nm.length >= 3 && tt.length >= 2 && !!window.ctPadDirty;
  b.classList.toggle('dis', !ok);
}
function ctAccept(){
  const t = document.querySelector('[data-ct-tick]');
  const nmEl = document.getElementById('ct-name');
  const ttEl = document.getElementById('ct-title');
  const nm = ((nmEl||{}).value || '').trim();
  const tt = ((ttEl||{}).value || '').trim();
  if (!(t && t.classList.contains('on'))) { toast('حدد الأول إنك قرأت العقد وموافق عليه'); return; }
  if (nm.length < 3) { toast('اكتب اسم اللي بيوقّع'); if (nmEl) nmEl.focus(); return; }
  if (tt.length < 2) { toast('اكتب صفته أو مسماه الوظيفي'); if (ttEl) ttEl.focus(); return; }
  if (!window.ctPadDirty) { toast('وقّع في المربع الأول · ارسم توقيعك'); return; }
  const pad = document.getElementById('ct-pad');
  let sig = '';
  try { sig = pad ? pad.toDataURL('image/png') : ''; } catch(e){ sig = ''; }
  const plan = PLANS[state.payPlan || 'm'];
  const start = new Date().toISOString().slice(0,10);
  const rec = {co:coName(), rep:nm, repTitle:tt, plan:plan.id, planName:plan.name,
               price:plan.price, months:plan.months, start:start, end:addMonths(plan.months, start),
               at:new Date().toISOString(), ver:CT_VER, sig:sig};
  const rows = ctMap(); rows[coName()] = rec; ctSave(rows);
  location.hash = '#/subscribe'; render();
  toast('العقد اتوقّع باسم '+nm+' · تقدر تكمل الاشتراك');
}
function scrContract(){
  if (subsOpen()) return scrSubsOpen();   /* مفيش عقد ولا أسعار والمنصة مفتوحة */
  const rec = ctOf(coName());
  const c = rec || ctDraft();
  const signed = !!rec;
  const dock = signed
    ? '<a class="btn" href="#/subscribe">رجعت للباقات</a>'+
      '<button class="btn ghost" data-ct-print="" style="margin-top:8px">نسخة PDF من العقد الموقّع</button>'+
      '<div class="docknote">موقّع باسم '+esc(rec.rep)+' · '+ctTime(rec.at)+'</div>'
    : '<button class="btn" data-ct-accept>أوافق على العقد وأوقّعه</button>'+
      '<div class="docknote">بالموافقة بتتفتح لك خطوة الاشتراك على واتساب</div>';
  const acceptCard = signed
    ? '<section class="card ctdone">'+ic('check',16,2.6)+
        '<div><b>العقد موقّع ومقبول</b>'+
        '<span>'+esc(rec.rep)+' · '+esc(rec.repTitle)+'</span>'+
        '<span>'+ctTime(rec.at)+'</span>'+
        '<span>باقة '+esc(rec.planName)+' · '+fmt(rec.price)+' ج.م</span></div></section>'
    : '<section class="card ctaccept">'+
        '<div class="ctah">'+ic('book',17)+'<b>الموافقة والتوقيع</b></div>'+
        '<p class="ctap">اقرأ العقد كله فوق، وبعدها حدد إنك موافق واكتب اسمك وصفك. الاسم والصفة والوقت بيتسجلوا في العقد.</p>'+
        '<button class="cttick" data-ct-tick role="checkbox" aria-checked="false">'+
          '<i>'+ic('check',12,2.8)+'</i>'+
          '<span>قرأت عقد الاشتراك كله، وموافق على كل بنوده بما فيها الجزاءات</span>'+
        '</button>'+
        '<div class="field"><label>اسم اللي بيوقّع</label>'+
          '<input class="input" id="ct-name" placeholder="مثال: محمود عبد الله" value="'+esc((state.user&&state.user.role==='company'&&state.user.person)||'')+'"></div>'+
        '<div class="field"><label>الصفة أو المسمى الوظيفي</label>'+
          '<input class="input" id="ct-title" placeholder="مثال: صاحب الشركة"></div>'+
        '<div class="ctpadwrap">'+
          '<div class="ctpadh"><b>توقيعك بإيدك</b>'+
            '<button type="button" class="ctpadclr" data-ct-clearpad>امسح وارسم تاني</button></div>'+
          '<canvas id="ct-pad" class="ctpad"></canvas>'+
          '<div class="ctpadhint">'+ic('user',12)+'<span>ارسم توقيعك بالصبع على الموبايل أو بالماوس على الكمبيوتر</span></div>'+
        '</div>'+
        '<div class="ctatime">'+ic('clock',13)+'<span>التاريخ والوقت بيتسجلوا أوتوماتيك وقت الموافقة</span></div>'+
      '</section>';
  return topbar('عقد الاشتراك', {back:true})+
  '<div class="scroll hasdock hd2">'+
    '<section class="subhero">'+
      '<div class="gtop"><span class="gbadge lg">عقد</span><span class="ghneed">'+(signed?'موقّع':'مستني توقيعك')+'</span></div>'+
      '<h1 class="gh1">عقد اشتراك إلكتروني</h1>'+
      '<p class="ghb">بين APEX SYSTEMS (مطوّر شغلانة ليك) وشركة '+esc(c.co)+'. اقرأه كله قبل ما توافق.</p>'+
    '</section>'+
    ctDoc(c)+
    acceptCard+
    '<div class="offnote">'+ic('help',13)+'<span>الفراغات (السجل التجاري والعنوان) بتتملى قبل التوقيع النهائي · الغرامات قيم مبدئية بتتحدد من APEX</span></div>'+
  '</div>'+
  '<div class="dock">'+dock+'</div>';
}

/* ---- نسخة الطباعة / PDF ---- */
function scrContractPrint(){
  if (subsOpen()) return scrSubsOpen();
  const name = state.ctPrint || coName();
  const rec = ctOf(name);
  if (!rec) {
    return topbar('نسخة العقد', {back:true})+
      '<div class="scroll"><div class="gatewrap">'+
        '<div class="seal lg">'+ic('book',22)+'</div>'+
        '<h1 class="authh1">مفيش عقد موقّع</h1>'+
        '<p class="authsub">'+esc(name)+' لسه موقّعتش عقد الاشتراك، فمفيش نسخة تتحفظ.</p>'+
      '</div></div>';
  }
  return '<div class="ctbar"><button class="iconbtn" data-back>'+ic('back',18)+'</button>'+
      '<b>نسخة العقد · '+esc(rec.co)+'</b></div>'+
    '<div class="scroll"><div class="ctprint">'+ctDoc(rec, {paper:true})+'</div></div>'+
    '<div class="dock">'+
      '<button class="btn" data-print>احفظها PDF</button>'+
      '<div class="docknote">بتفتح نافذة الطباعة · اختار «حفظ كـ PDF»</div>'+
    '</div>';
}

document.addEventListener('input', function(e){
  if (!e.target) return;
  if (e.target.id === 'ct-name' || e.target.id === 'ct-title') ctSyncBtn();
});

/* ---- كارت العقد في شاشة الباقات ---- */
function ctCardFor(plan){
  const rec = ctSignedFor(plan.id);
  if (rec) {
    return '<section class="card ctcard">'+
      '<div class="ctch on">'+ic('check',16,2.6)+'<b>عقد الاشتراك موقّع</b></div>'+
      '<p>'+esc(rec.rep)+' · '+esc(rec.repTitle)+' · '+ctTime(rec.at)+'</p>'+
      '<div class="ctcl"><a href="#/contract">شوف العقد</a>'+
      '<a class="solid" data-ct-print="">نسخة PDF</a></div></section>';
  }
  const other = ctOf(coName());
  const head = other
    ? 'العقد موقّع على باقة '+esc(other.planName)+' · وافق على باقة '+esc(plan.name)+' الأول'
    : 'لسه موقّعش عقد الاشتراك';
  return '<section class="card ctcard">'+
    '<div class="ctch">'+ic('book',16)+'<b>'+head+'</b></div>'+
    '<p>قبل ما نبعت طلب الاشتراك، لازم تقرا عقد الاشتراك الإلكتروني وتوافق عليه وتسجّل اسمك وصفك.</p>'+
    '<div class="ctcl"><a class="solid" href="#/contract">اقرا العقد ووافق</a></div></section>';
}

/* ---- التوقيع الإلكتروني: باد بالإيد ---- */
function ctPadInit(){
  const cv = document.getElementById('ct-pad');
  if (!cv || cv.dataset.ready) return;
  cv.dataset.ready = '1';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = cv.clientWidth || 300, h = cv.clientHeight || 150;
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  const g = cv.getContext('2d');
  if (!g) return;
  g.scale(dpr, dpr);
  g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#101014';
  let drawing = false, last = null;
  window.ctPadDirty = false;
  const at = function(e){
    const r = cv.getBoundingClientRect();
    return {x: e.clientX - r.left, y: e.clientY - r.top};
  };
  cv.addEventListener('pointerdown', function(e){
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch(err){}
    drawing = true; last = at(e);
    window.ctPadDirty = true;
    g.beginPath(); g.arc(last.x, last.y, 1.1, 0, Math.PI*2); g.fillStyle = '#101014'; g.fill();
    ctSyncBtn();
  });
  cv.addEventListener('pointermove', function(e){
    if (!drawing) return;
    e.preventDefault();
    const p = at(e);
    g.beginPath(); g.moveTo(last.x, last.y);
    const mx = (last.x + p.x) / 2, my = (last.y + p.y) / 2;
    g.quadraticCurveTo(last.x, last.y, mx, my);
    g.lineTo(p.x, p.y); g.stroke();
    last = p;
  });
  const stop = function(){ drawing = false; last = null; };
  cv.addEventListener('pointerup', stop);
  cv.addEventListener('pointercancel', stop);
  cv.addEventListener('pointerleave', stop);
  cv.addEventListener('touchstart', function(e){ e.preventDefault(); }, {passive:false});
}
function ctPadClear(){
  const cv = document.getElementById('ct-pad');
  if (!cv) return;
  const g = cv.getContext('2d');
  if (g) g.clearRect(0, 0, cv.width, cv.height);
  window.ctPadDirty = false;
  ctSyncBtn();
}
function ctPlaceholderSig(){
  return '<svg class="ctsigph" viewBox="0 0 240 56" aria-hidden="true">'+
    '<path d="M10 40c12-2 15-20 22-20s3 19 11 19 9-24 18-24 5 24 14 24 11-17 18-17 5 13 14 13 13-9 21-9 10 5 16 5" '+
    'fill="none" stroke="#101614" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function ctSigBlock(c){
  const img = c.sig
    ? '<img src="'+c.sig+'" alt="توقيع '+esc(c.rep)+'">'
    : ctPlaceholderSig();
  return '<div class="ctsign">'+
      '<div class="ctsigs">'+img+'</div>'+
      '<div class="ctsigl"><b>'+esc(c.rep)+'</b><span>'+esc(c.repTitle)+'</span>'+
        '<span>'+ctTime(c.at)+'</span></div>'+
      (c.sig?'':'<div class="ctsighint">توقيع مبدئي · العقد ده بيانات تجريبية</div>')+
    '</div>';
}

/* ================= كارت VIP · دعوات الأصحاب ================= */
const VIP_TARGET = 10;
const VIP_PEOPLE = {p3:true};
const VIP_COS = {oasis:true};

function invStore(){ try { return JSON.parse(localStorage.getItem('app-invites')||'{}') || {}; } catch(e){ return {}; } }
function invSave(o){ try { localStorage.setItem('app-invites', JSON.stringify(o)); } catch(e){} }
function myRole(){ return (state.user && state.user.role === 'company') ? 'company' : 'seeker'; }
function invCount(){
  const s = invStore(), r = myRole();
  if (typeof s[r] === 'number') return s[r];
  return r === 'company' ? 7 : 6;
}
function invBump(){ const s = invStore(); s[myRole()] = invCount() + 1; invSave(s); }
function invLeft(){ return Math.max(0, VIP_TARGET - invCount()); }
function vipFromInvites(){ return invCount() >= VIP_TARGET; }
function isVipUser(){ const u = state.user || {}; return !!u.vip || vipFromInvites(); }
function isVipPerson(k){
  if (k === 'p1') return isVipUser();
  return !!VIP_PEOPLE[k];
}
function companyKey(){
  const n = (state.user && state.user.company) || '';
  const k = Object.keys(COMPANIES).find(function(x){ return COMPANIES[x].n === n; });
  return k || null;
}
function isVipCo(key){
  const u = state.user || {};
  if (u.role === 'company' && u.vip && companyKey() === key) return true;
  return !!VIP_COS[key];
}
function vipCode(){
  const u = state.user || {};
  const base = (u.email || u.company || u.name || 'shoghlana') + '|' + myRole();
  let h = 7;
  for (let i=0;i<base.length;i++) h = (h*31 + base.charCodeAt(i)) % 60466176;
  const s = h.toString(36).toUpperCase().padStart(4,'0');
  return s;
}
function vipLink(){ return 'shoghlana.link/i/' + vipCode(); }
function vipCardNo(){ return vipCode() + ' · 26'; }
function vipHolder(){
  const u = state.user || {};
  return myRole()==='company' ? (u.company || 'شركة') : (u.name || '—');
}
function vipSubline(){
  const u = state.user || {};
  if (myRole()==='company') return 'حساب شركة' + (u.district ? ' · ' + u.district : '');
  return (PEOPLE.p1 && PEOPLE.p1.head) || 'باحث عن شغل';
}
function vipBadge(cls){
  return '<span class="vipbadge'+(cls?' '+cls:'')+'">VIP</span>';
}
/* شارة الحساب — الأدمن بيمنحها بيده، وبتظهر جنب الاسم في كل مكان */
function badgeChip(cls){
  return '<span class="abadge'+(cls?' '+cls:'')+'" title="حساب عليه شارة من إدارة شغلانة ليك">'+ic('check',11)+' شارة</span>';
}
function hasBadge(pid){
  return !!(pid && window.SH && SH.badged && SH.badged[pid]);
}

/* ---- المميزات · قيم مبدئية بتتحدد من APEX ---- */
const VIP_PERKS = {
  seeker: [
    {i:'star', t:'بروفايلك الأول في قايمة المتقدمين',
     d:'أي شركة تفتح المتقدمين بتلاقيك فوق المتقدمين العاديين، وشارة VIP جنب اسمك.'},
    {i:'trend', t:'ظهور أعلى في نتايج بحث الشركات',
     d:'اسمك بيطلع في أول النتايج لما شركة تدوّر على مهاراتك.'},
    {i:'book', t:'سيرة ذاتية بختم VIP',
     d:'الـPDF اللي بتبعته بيطلع بختم VIP، فالشركة تفتحه الأول.'},
    {i:'bell', t:'تنبيه فوري بأي فرصة جديدة',
     d:'أول ما فرصة تنزل في منطقتك، التنبيه بيوصلك قبل غيرك.'},
    {i:'chat', t:'أولوية في الرد من الدعم',
     d:'رسايلك في الدعم بتتجاوب قبل غيرك.'}
  ],
  company: [
    {i:'megaphone', t:'فرصك فوق كل الفرص',
     d:'فرص شركتك بتطلع في أول البورد قبل الشركات العادية.'},
    {i:'star', t:'شارة «شركة VIP» على صفحتك وكل فرصة',
     d:'الشارة بتظهر جنب اسم الشركة في البورد والفرصة وصفحتك.'},
    {i:'brief', t:'فرص نشر زيادة كل شهر',
     d:'فوق فرص الباقة أو الفرص المجانية — رقم مبدئي بيتحدد من APEX.'},
    {i:'bell', t:'إشعار فوري بكل متقدم جديد',
     d:'أول ما حد يقدّم على فرصة، الإشعار بيوصلك على طول.'},
    {i:'chat', t:'أولوية في الدعم على واتساب',
     d:'شركات VIP بتتجاوب الأول.'},
    {i:'money', t:'10% خصم على التجديد',
     d:'خصم على تجديد الاشتراك — نسبة مبدئية.'}
  ]
};
function vipPerks(){ return VIP_PERKS[myRole()]; }
function vipFrontPerks(){
  return myRole()==='company'
    ? 'فرصك فوق الكل · +5 فرص · إشعار فوري'
    : 'أولوية في الظهور · تنبيه فوري · دعم أسرع';
}

/* ---- شكل الكارت ---- */
function vipCard(side, opts){
  opts = opts || {};
  const on = opts.on !== undefined ? opts.on : isVipUser();
  const off = on ? '' : ' off';
  const name = vipHolder();
  const per = vipPerks();
  if (side === 'back') {
    return '<div class="vipcard back'+off+'">'+
        '<div class="vipmag"></div>'+
        '<div class="vipbperks"><b>مميزات البطاقة</b>'+
          per.slice(0,4).map(function(p){ return '<span>'+p.t+'</span>'; }).join('')+
        '</div>'+
        '<div class="vipsig"><span>توقيع صاحب البطاقة</span><i></i></div>'+
        '<div class="vipbfoot"><span class="vipcodenum" dir="ltr">'+vipCardNo()+'</span>'+
          '<span>شغلانة ليك · APEX SYSTEMS</span></div>'+
      '</div>';
  }
  return '<div class="vipcard'+off+'">'+
      '<div class="vipfoil"></div>'+
      '<div class="viptop"><span class="viplg">شغلانة ليك</span><span class="viptier">VIP</span></div>'+
      '<div class="vipmid"><span class="vipchip"><i></i><i></i><i></i></span>'+
        '<span class="vipcodenum" dir="ltr">'+vipCardNo()+'</span></div>'+
      '<div class="vipbot"><div><span>صاحب البطاقة</span><b>'+esc(name)+'</b></div>'+
        '<div class="vipend"><span>'+(on?'عضو من':'معاينة')+'</span><b>'+(on?'ديسمبر 2026':'مش مفعّلة')+'</b></div></div>'+
      '<div class="vipperks">'+vipFrontPerks()+'</div>'+
    '</div>';
}

/* ---- شريط الكارت في البروفايل ---- */
function vipStrip(){
  const on = isVipUser(), l = invLeft();
  return '<a class="card vipstrip" href="#/vip">'+
      '<span class="vsbadge">VIP</span>'+
      '<span class="vstext"><b>'+(on?'كارت VIP شغال':'كارت VIP')+'</b>'+
        '<span>'+(on?'كل المميزات مفتوحة على حسابك'
                    : (l ? 'فاضل '+l+' دعوات ويبقى كارتك' : 'الدعوات كملت · افتح كارتك'))+'</span></span>'+
      '<span class="chev">'+ic('chevL',17)+'</span></a>';
}

/* ---- شاشة الكارت والمميزات ---- */
function scrVip(){
  const on = isVipUser(), per = vipPerks(), l = invLeft();
  const list = per.map(function(p, i){
    return '<div class="vperk">'+
      '<div class="vpi">'+ic(p.i,16)+'</div>'+
      '<div class="vpt"><b>'+esc(p.t)+'</b><span>'+esc(p.d)+'</span></div>'+
      '<span class="vpon'+(on?'':' lock')+'">'+(on?'شغّال':'مقفول')+'</span></div>';
  }).join('');
  return topbar('كارت VIP', {back:true})+
  '<div class="scroll hasdock">'+
    '<section class="vipstage">'+vipCard('front')+
      (on?'':'<div class="vipoffnote">دي معاينة · البطاقة بتتفعّل لما توصل ١٠ دعوات</div>')+
    '</section>'+
    (on
      ? '<div class="vipon">'+ic('check',15,2.6)+'<span>كارت VIP شغال على حسابك · كل المميزات تحت مفتوحة</span></div>'
      : '<a class="card vipcta" href="#/invite">'+
          '<div class="vct"><b>فاضل '+l+' دعوات وتفعّل الكارت</b>'+
          '<span>'+invCount()+' من '+VIP_TARGET+' · ادعي أصحابك بكودك</span></div>'+
          '<div class="vbar"><i style="width:'+Math.round(invCount()/VIP_TARGET*100)+'%"></i></div>'+
          '<span class="vgo">'+ic('plus',15,2.4)+'ادعي أصحابك</span></a>')+
    '<div class="sec"><h3>المميزات اللي شغالة في التطبيق</h3><span class="link">'+(on?'مفتوحة':'بتفتح عند ١٠')+'</span></div>'+
    '<div class="card" style="padding:4px 14px">'+list+'</div>'+
    '<div class="offnote">'+ic('help',13)+'<span>قيم المميزات مبدئية · بتتحدد نهائيًا من APEX قبل الإطلاق</span></div>'+
    '<div class="sec"><h3>ضهر البطاقة</h3></div>'+
    '<section class="vipstage back">'+vipCard('back')+'</section>'+
    '<div class="vipnote">'+ic('lock',13)+'<span>البطاقة شخصية ومش بتتحول · بتتقفل لو الحساب اتوقف</span></div>'+
  '</div>'+
  '<div class="dock">'+
    (on
      ? '<a class="btn" href="https://wa.me/?text='+encodeURIComponent('شوف كارت VIP بتاعي على شغلانة ليك: '+vipLink())+'" target="_blank" rel="noopener">شارك كارتك</a>'+
        '<a class="dockmail" href="#/invite">ادعي أصحابك بكودك</a>'+
        '<div class="docknote">كودك: <span dir="ltr">'+vipCode()+'</span></div>'
      : '<a class="btn" href="#/invite">ادعي أصحابك ووصّل ١٠</a>'+
        '<div class="docknote">'+invCount()+' من '+VIP_TARGET+' · فاضل '+l+'</div>')+
  '</div>';
}

/* ---- شاشة الدعوات ---- */
function scrInvite(){
  const n = invCount(), l = invLeft(), on = isVipUser();
  const co = myRole()==='company';
  const per = vipPerks();
  const shareMsg = co
    ? 'أنا على شغلانة ليك (منصة الوظايف) — سجّل شركتك بكودي '+vipCode()+' وانشر أول فرصة مجانًا: '+vipLink()
    : 'أنا على شغلانة ليك بدوّر على شغل في مصر — سجّل بكودي '+vipCode()+' وقدّم على فرص قريبة منك: '+vipLink();
  const wa = 'https://wa.me/?text=' + encodeURIComponent(shareMsg);
  const pips = (function(){
    let o = '<div class="vpips">';
    for (let i=0;i<VIP_TARGET;i++) o += '<i class="'+(i<n?'on':'')+'"></i>';
    return o + '</div>';
  })();
  const perks = per.map(function(p){
    return '<div class="vperk">'+
      '<div class="vpi">'+ic(p.i,16)+'</div>'+
      '<div class="vpt"><b>'+esc(p.t)+'</b><span>'+esc(p.d)+'</span></div>'+
      '<span class="vpon'+(on?'':' lock')+'">'+(on?'شغّال':'عند ١٠')+'</span></div>';
  }).join('');
  return topbar(co?'ادعي شركات':'ادعي أصحابك', {back:true})+
  '<div class="scroll hasdock hd2">'+
    '<section class="subhero invhero">'+
      '<div class="gtop"><span class="gbadge lg">دعوات</span><span class="ghneed">كارت VIP</span></div>'+
      '<h1 class="gh1">'+(co?'ادعي ١٠ شركات وخد كارت VIP':'ادعي ١٠ من أصحابك وخد كارت VIP')+'</h1>'+
      '<p class="ghb">'+(co
        ? 'كل شركة تسجّل بكودك وتنشر أول فرصة بتتحسب. عند ١٠ شركات كارت VIP بيتفعّل على حسابك.'
        : 'كل صاحب يسجّل بكودك ويقدّم على فرصة بيتحسب. عند ١٠ كارت VIP بيتفعّل على حسابك.')+'</p>'+
    '</section>'+
    '<section class="card codecard">'+
      '<div class="cclabel">كودك الشخصي</div>'+
      '<div class="ccode" dir="ltr">'+vipCode()+'</div>'+
      '<div class="clink" dir="ltr">'+vipLink()+'</div>'+
      '<div class="cbtns">'+
        '<button class="mini" data-copy="'+vipLink()+'">'+ic('copy',14)+'انسخ اللينك</button>'+
        '<a class="mini wa" href="'+wa+'" target="_blank" rel="noopener">'+ic('send',14)+'ابعتها واتساب</a>'+
      '</div>'+
    '</section>'+
    '<section class="card progcard">'+
      '<div class="pgtop"><b>'+n+' من '+VIP_TARGET+'</b>'+
        '<span>'+(l?('فاضل '+l):'كملت · كارتك اتفعّل')+'</span></div>'+
      '<div class="vbar big"><i style="width:'+Math.round(Math.min(1,n/VIP_TARGET)*100)+'%"></i></div>'+
      pips+
      '<div class="pgsub">'+(co?'شركات سجّلت بكودك':'أصحاب سجّلوا بكودك')+'</div>'+
    '</section>'+
    '<div class="sec"><h3>'+(co?'اللي بتاخده عند ١٠ شركات':'اللي بتاخده عند ١٠ أصحاب')+'</h3><span class="link">مبدئي</span></div>'+
    '<div class="card" style="padding:4px 14px">'+perks+'</div>'+
    '<div class="sec"><h3>بيتحسب إمتى؟</h3></div>'+
    '<div class="card steps">'+
      '<div class="step"><i>1</i><div><b>ابعت كودك</b><span>واتساب أو اللينك — الكود بيتملا لوحده لما صاحبك يسجّل.</span></div></div>'+
      '<div class="step"><i>2</i><div><b>صاحبك يسجّل ويكمّل</b><span>'+(co?'الشركة تتسجّل وتنشر أول فرصة.':'صاحبك يعمل حساب ويقدّم على فرصة واحدة على الأقل.')+'</span></div></div>'+
      '<div class="step"><i>3</i><div><b>العدّاد بيزيد</b><span>عند '+VIP_TARGET+' الكارت بيتفعّل لوحده والمميزات بتفتح على طول.</span></div></div>'+
    '</div>'+
    (on?'':'')+
    '<div class="offnote">'+ic('help',13)+'<span>'+(co
      ? 'كارت VIP مش بديل عن الاشتراك — الاشتراك بيفتح أرقام المتقدمين، والكارت بيزوّد الظهور والمميزات. '
      : '')+'المميزات والأرقام مبدئية · بتتحدد نهائيًا من APEX</span></div>'+
  '</div>'+
  '<div class="dock">'+
    '<a class="btn" href="'+wa+'" target="_blank" rel="noopener">'+ic('send',17,2)+'ابعت الكود واتساب</a>'+
    '<button class="dockmail" data-copy="'+vipLink()+'">أو انسخ اللينك</button>'+
    '<div class="docknote">'+n+' من '+VIP_TARGET+' · '+(l?'فاضل '+l:'مكتمل')+'</div>'+
  '</div>';
}

function copyText(v){
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v);
  } catch(e){}
  toast('اتنسخ · ' + v);
}
