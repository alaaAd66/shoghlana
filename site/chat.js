/* مساعد شغلانة / APEX — عقل محلي، ولو window.SHOGHLANA_CHAT_ENDPOINT اتحدد بيبعته الأول ويرجع للمحلي لو فشل. مفيش تخزين لبيانات الزوار. */
(function () {
  var WA = '201019133093', EMAIL = 'alaaadelsaad88@gmail.com';
  var ENDPOINT = window.SHOGHLANA_CHAT_ENDPOINT || '', TIMEOUT = 8000;
  function norm(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\w\u0600-\u06FF\s]/g,' ').replace(/\s+/g,' ').trim();}
  var KB = [
    {k:['شغلانه ايه','ايه شغلانه','تطبيق شغلانه','بتعملوا ايه','انتوا مين','انت مين','عرفني'],
     a:'شغلانة ليك تطبيق توظيف مصري بيوصل اللي بيدور على شغل بأصحاب الشغل مباشرة، من غير وسيط. بتفلتر بالمحافظة والمنطقة، بتقدّم، وبتكلم الشركة على شات جوه التطبيق. الباحث مجاني بالكامل.'},
    {k:['باحث','بقدم','تقديم','اقدم','بدور على شغل','عايز شغل','مجاني للباحث'],
     a:'لو باحث: سجّل حساب، اختار محافظتك ومنطقتك، شوف الفرص الأقرب ليك، وقدّم بضغطة. بروفايلك بيلعب دور السيرة الذاتية وله لينك تبعته لأي حد. مجاني بالكامل ومفيش خصم من الراتب.'},
    {k:['شركه','شركات','انشر','نشر فرصه','انشر فرصه','عندي شركه','مشترك'],
     a:'لو شركة: سجّل حساب شركة واكتب بياناتها، وبعد موافقة الإدارة تنشر أول 3 فرص مجاناً. بعدها الاشتراك بيتفعّل بالتواصل معانا على واتساب أو الإيميل، ومفيش دفع داخل التطبيق.'},
    {k:['سعر','اسعار','بكام','كام','تكلفه','اشتراك','باقه','باقات','فلوس'],
     a:'الأسعار حسب حجم الشركة وعدد الوظائف اللي بتنزلها. مفيش سعر معلن في التطبيق ولا على الموقع. كلّمنا على واتساب 01019133093 وبنبعتلك عرض سعر مكتوب. والباحث مجاني دايماً، ومفيش دفع جوه التطبيق.'},
    {k:['محافظ','محافظات','مناطق','منطقه','اسكندريه','الجيزه','تغطيه'],
     a:'شغلانة ليك بتغطي 27 محافظة، وكل محافظة مقسومة مناطق. بتختار محافظتك وبعدين منطقتك، والفرص بتترتب بالأقرب ليك. لو مفيش فرصة في منطقتك دلوقتي، بتشوف المحافظة كلها بضغطة.'},
    {k:['رقمي','تليفوني','بياناتي','خصوصيه','مين بيشوف'],
     a:'رقمك وسيرتك بيظهروا للشركة اللي قدّمت عليها بس، وبعد ما تشترك معانا. مش ظاهرين لأي حد تاني ولا في البروفايل العام.'},
    {k:['موبايل','اندرويد','ايفون','اب ستور','جوجل بلاي'],
     a:'شغلانة ليك موقع ويب بيفتح من الموبايل زي التطبيق وبيشتغل على أي تليفون من المتصفح — مش محتاج تنزيل من ستور. لو المشروع محتاج تطبيق متثبّت، ده بيتحدد في العرض.'},
    {k:['apex','ابيكس','بتعملوا برامج','برمجه','سيستم'],
     a:'APEX SYSTEMS بتبني برامج للسوق المصري. المنتجات الموجودة فعلاً: شغلانة ليك (تطبيق التوظيف)، APEX Retail POS (نقاط بيع على ويندوز)، وHR APEX (موارد بشرية على ويندوز وويب). وبنبني كمان برامج مخصوصة حسب الطلب.'},
    {k:['pos','كاشير','نقاط بيع','مخزون'],
     a:'APEX Retail POS برنامج كاشير وإدارة محل على ويندوز: بيع، مخزون، تقارير، صلاحيات مستخدمين، وشغل على جهاز واحد أو شبكة فرع. بيتسلّم كتطبيق ويندوز جاهز.'},
    {k:['hr','موارد بشريه','مرتبات','حضور','انصراف','موظفين'],
     a:'HR APEX برنامج موارد بشرية: حضور وانصراف، ورديات، مرتبات، سلف، إجازات، ملف لكل موظف وفرع، تقارير وتصدير Excel، وصلاحيات على كل شاشة. نفس البيانات من الويندوز والمتصفح.'},
    {k:['طريقه الشغل','بتشتغلوا ازاي','خطوات','تسليم','مده','وقت اد ايه'],
     a:'طريقة الشغل: أول كلام نفهم الشغل → عرض مكتوب فيه اللي هيتعمل والسعر والمدة → بناء على دفعات بتجربها على بياناتك → تسليم وتدريب ونسخة احتياطية → دعم بعد التسليم. مفيش شغل بيبدأ قبل موافقتك على العرض المكتوب.'},
    {k:['دعم','صيانه','مشكله','بعد التسليم'],
     a:'فيه دعم بعد التسليم: المشاكل بتوصل لنا مباشرة والتعديلات الصغيرة بتتعمل. الإضافات الكبيرة بتتماشى بعرض جديد.'},
    {k:['تواصل','واتساب','ايميل','اكلمكم','رقمكم'],
     a:'تقدر تكلمنا على واتساب 01019133093 أو تبعت إيميل على ' + EMAIL + '. الاتنين موجودين في قسم «تواصل» في آخر الصفحة، وفيه زرار نسخ جنب كل واحد.'},
    {k:['بروفايل','سيره','سيرة ذاتيه','cv','سي في'],
     a:'بروفايلك جوه شغلانة ليك بيلعب دور السيرة الذاتية: بياناتك ومهاراتك وشغلك السابق، وله لينك واحد تبعته لأي شركة حتى لو مش على شغلانة ليك. مش محتاج ترفع ملف عشان تقدم.'},
    {k:['اكتر من وظيفه','اكتر من فرصه','اقدم على كذا','عدد التقديمات'],
     a:'بتقدر تقدّم على أكتر من فرصة، ومفيش حد أقصى معلن. كل تقديم بيفتح شات مع الشركة، وبتتابع كل اللي قدّمت عليه من حسابك.'},
    {k:['vip','في اي بي','دعوه','ادعو اصحابي','كود الدعوه','ترشيحات'],
     a:'دعوة الأصحاب: كل صاحب يسجل بكودك بيدخلك مكسب — 3 أصحاب = أسبوع VIP، و10 أصحاب = شهر كامل. كودك بيظهر لك جوه التطبيق في صفحة «ادعو أصحابك»، ومش بيظهر لحد تاني.'},
    {k:['الدفع','بيدفع ازاي','تحويل','فودافون كاش','انستاباي','فيزا','فاتوره','عقد'],
     a:'مفيش دفع جوه التطبيق. الشركة بتكلمنا على واتساب أو الإيميل، وبنتفق معاها على طريقة الدفع ونفعّل الاشتراك من عندنا، وفيه عقد إلكتروني وتوقيع من التطبيق.'},
    {k:['الغاء الاشتراك','الغي','تجديد','ينتهي','لما الاشتراك يخلص'],
     a:'الاشتراك بيتفعّل بفترة محددة (شهر / 3 شهور / سنة). للتجديد أو الإلغاء كلّمنا على واتساب قبل ما الفترة تخلص وإحنا بنظبطها. مفيش خصم تلقائي من غير موافقتك.'},
    {k:['عن بعد','من المكان','شغل اونلاين','ريموت'],
     a:'كل فرصة في التطبيق مكتوب فيها نوع الدوام (دوام كامل / جزئي / ورديات) والمنطقة. فيه فرص «عن بعد» بتظهر كده لو الشركة حددتها كده، والفلترة بتوريك الفرص الأقرب ليك الأول.'},
    {k:['في وظايف','في فرص','فيه شغل','فرص متاحه','وظايف دلوقتي'],
     a:'الفرص المتاحة بتتحدّث لحظة بلحظة جوه التطبيق، وبتشوفها حسب محافظتك ومنطقتك. افتح التطبيق واضغط «الفرص» — لو مفيش فرصة في منطقتك دلوقتي، وسّع للمحافظة كلها.'},
    {k:['سعر pos','سعر hr','بكام البرنامج','تكلفه برنامج','عرض سعر'],
     a:'أسعار برامج APEX (POS وHR) مش معلنة على الموقع لأنها بتتحدد على حسب حجم الشغل. بنبعت عرض مكتوب فيه السعر والمدة قبل ما نبدأ، ومفيش فلوس قبل موافقتك على العرض. كلّمنا على واتساب نقولك التفاصيل.'},
    {k:['نسخه تجريبيه','تجربه مجانيه','ديمو','اجرب البرنامج'],
     a:'مفيش نسخة تجريبية معلنة على الموقع. لو عايز تشوف البرنامج، كلّمنا على واتساب وإحنا بنتفق معاك على طريقة مناسبة تشوف بيها الشغل قبل ما تقرر.'},
    {k:['حذف الحساب','احذف حسابي','حذف حسابي','امسح حسابي','الغاء الحساب'],
     a:'لطلب حذف الحساب أو أي تعديل في بياناتك، كلّمنا على واتساب 01019133093 وإحنا بنعمله. مش بنطلب منك بياناتك هنا في الشات.'},
    {k:['بره مصر','السعوديه','الخليج','خارج مصر'],
     a:'شغلانة ليك دلوقتي بتغطي 27 محافظة جوه مصر، وكل محافظة مقسومة مناطق. مفيش تغطية معلنة برّه مصر لحد الآن.'},
    {k:['شكرا','تمام','تسلم','مشكور'],
     a:'العفو. لو محتاج حاجة تانية اسأل، أو اضغط «كلّمني على واتساب» ونتكلم مباشرة.'}
  ];
  var QUICK = ['شغلانة ليك إيه؟','الأسعار كام؟','إزاي أنشر فرصة؟','إزاي أقدّم؟','بتغطوا أنهي محافظات؟','APEX بتعمل إيه؟'];
  function localAnswer(text){
    var q=norm(text); if(!q) return null;
    var best=null,bestScore=0;
    KB.forEach(function(it){var s=0;it.k.forEach(function(kw){var k=norm(kw);if(!k)return;
      if(q.indexOf(k)>-1) s+=k.length+2;
      else{var parts=k.split(' ').filter(function(w){return w.length>2;});
        var hits=parts.filter(function(w){return q.indexOf(w)>-1;}).length;
        if(parts.length&&hits===parts.length) s+=k.length; else if(hits) s+=hits;}});
      if(s>bestScore){bestScore=s;best=it;}});
    return bestScore>=3?best.a:null;
  }
  var root=document.createElement('div'); root.className='chw';
  root.innerHTML='<button class="chw-fab" id="chw-fab" aria-label="مساعد شغلانة ليك"><span class="chw-fab-ic">؟</span><span class="chw-fab-t">اسألنا</span></button>'
   +'<div class="chw-panel" id="chw-panel" role="dialog" aria-label="مساعد" aria-hidden="true">'
   +'<div class="chw-head"><div><b id="chw-title">مساعد شغلانة ليك</b><span>ردود فورية · مساعد آلي مش إنسان</span></div><button class="chw-x" id="chw-x" aria-label="إغلاق">×</button></div>'
   +'<div class="chw-body" id="chw-body"></div><div class="chw-quick" id="chw-quick"></div>'
   +'<form class="chw-form" id="chw-form"><input id="chw-in" autocomplete="off" placeholder="اكتب سؤالك…" aria-label="سؤالك"><button type="submit" aria-label="ابعت">➤</button></form>'
   +'<div class="chw-foot">لو محتاج حد من الفريق: <a id="chw-wa" href="https://wa.me/'+WA+'" target="_blank" rel="noopener">واتساب 01019133093</a></div></div>';
  document.body.appendChild(root);
  var panel=root.querySelector('#chw-panel'),body=root.querySelector('#chw-body'),quick=root.querySelector('#chw-quick'),
      form=root.querySelector('#chw-form'),input=root.querySelector('#chw-in');
  var history=[],lead={step:0,name:'',need:''};
  function el(t,c){var d=document.createElement('div');d.className='chw-msg '+(c||'');d.textContent=t;return d;}
  function add(t,w){body.appendChild(el(t,w));body.scrollTop=body.scrollHeight;}
  function addLink(t,href,label){var d=el(t,'bot');var a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener';a.textContent=label;a.className='chw-cta';d.appendChild(document.createElement('br'));d.appendChild(a);body.appendChild(d);body.scrollTop=body.scrollHeight;}
  function typing(on){var t=document.getElementById('chw-typing');if(on&&!t){var d=el('…','bot chw-typing');d.id='chw-typing';body.appendChild(d);body.scrollTop=body.scrollHeight;}if(!on&&t)t.remove();}
  function setQuick(list){quick.innerHTML='';(list||QUICK).forEach(function(q){var b=document.createElement('button');b.type='button';b.className='chw-chip';b.textContent=q;b.addEventListener('click',function(){ask(q);});quick.appendChild(b);});}
  function waLink(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);}
  function handoff(){lead.step=1;add('تحب حد من الفريق يكلمك؟ اكتب اسمك الأول.','bot');setQuick(['مش عايز، كمّل أسئلة']);}
  function answerLocal(text){
    if(lead.step===1){lead.name=text.trim().slice(0,60);lead.step=2;add('تمام يا '+(lead.name||'فندم')+'. اكتب في سطر محتاج إيه بالظبط (وظيفة، برنامج، اشتراك…).','bot');return;}
    if(lead.step===2){lead.need=text.trim().slice(0,200);lead.step=0;var msg='أهلاً، أنا '+(lead.name||'')+' من موقع شغلانة ليك. '+(lead.need||'');
      addLink('جهزتلك رسالة على واتساب فيها اسمك واللي محتاجه — اضغط الزرار وابعت.',waLink(msg),'افتح واتساب وابعت الرسالة');return;}
    if(/مش عايز|كمل|كمّل/.test(norm(text))){lead.step=0;add('تحت أمرك. اسأل براحتك.','bot');setQuick(QUICK);return;}
    var a=localAnswer(text);
    if(a){add(a,'bot');setQuick(QUICK);return;}
    add('مش متأكد من ده بصراحة، ومش هخترع لك إجابة. تحب أكلمك بحد من الفريق على واتساب؟','bot');
    setQuick(['أيوه كلّمني','كمّل أسئلة']);
  }
  function remote(text){
    if(!ENDPOINT) return Promise.resolve(null);
    var ctrl=typeof AbortController!=='undefined'?new AbortController():null;
    var t=setTimeout(function(){if(ctrl)ctrl.abort();},TIMEOUT);
    return fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({message:text,history:history.slice(-8),page:location.pathname}),
      signal:ctrl?ctrl.signal:undefined})
      .then(function(r){clearTimeout(t);if(!r.ok)return null;return r.json();})
      .then(function(d){var rep=d&&(d.reply||d.answer||d.text);return (typeof rep==='string'&&rep.trim())?rep.trim():null;})
      .catch(function(){clearTimeout(t);return null;});
  }
  function ask(text){
    text=String(text||'').trim(); if(!text) return;
    if(lead.step===0&&/كلّمني|كلمني|واتساب/.test(norm(text))){add(text,'me');history.push({role:'user',text:text});handoff();return;}
    add(text,'me'); history.push({role:'user',text:text}); typing(true);
    remote(text).then(function(reply){
      typing(false);
      if(reply){add(reply,'bot');history.push({role:'assistant',text:reply});setQuick(QUICK);return;}
      answerLocal(text); history.push({role:'assistant',text:'(محلي)'});
    }).catch(function(){typing(false);answerLocal(text);});
  }
  root.querySelector('#chw-fab').addEventListener('click',function(){
    var open=panel.classList.toggle('on');
    panel.setAttribute('aria-hidden',open?'false':'true');
    if(open&&!body.children.length){
      add('أهلاً بيك 👋 أنا المساعد الآلي. أقدر أجاوبك عن التطبيق، الأسعار، المحافظات، ومنتجات APEX. لو محتاج حد من الفريق هحوّلك على واتساب.','bot');
      setQuick(QUICK);
    }
    if(open) input.focus();
  });
  root.querySelector('#chw-x').addEventListener('click',function(){panel.classList.remove('on');panel.setAttribute('aria-hidden','true');});
  form.addEventListener('submit',function(e){e.preventDefault();var v=input.value;input.value='';ask(v);});
  window.SHOGHLANA_CHAT={ask:ask,kb:KB,setEndpoint:function(u){ENDPOINT=u||'';}};
})();
