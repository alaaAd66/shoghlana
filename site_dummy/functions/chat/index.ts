// شغلانة / APEX SYSTEMS — مساعد آلي
// بيشتغل كـSupabase Edge Function. المفتاح في project secret باسم GEMINI_API_KEY
// ومبيوصلش للصفحة أبداً.
//
// قاعدة الخصوصية: الباقة المجانية من Gemini بتستخدم المحتوى لتحسين منتجات جوجل
// وممكن يراجعه بشر، وشروطهم بتمنع إرسال بيانات شخصية. عشان كده الدالة دي
// بتشيل أي بيانات شخصية من الرسالة والتاريخ قبل ما تبعت للموديل،
// وبترفض تطلب من الزائر أي بيانات شخصية. الاسم/الرقم/الإيميل بيفضلوا في المتصفح
// وبيروحوا على واتساب بس لما الزائر يدوس بنفسه.

const CORS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const MODEL = 'gemini-2.5-flash'; // على الباقة المجانية
const MAX_MSG = 600;
const MAX_HISTORY = 8;
const MAX_TOKENS = 600;

/* ---------- إزالة البيانات الشخصية ---------- */
export function stripPII(input: unknown): string {
  let t = String(input ?? '');
  // إيميل
  t = t.replace(/[\w.+-]+@[\w-]+\.[\w.-]{2,}/g, '[بريد]');
  // روابط فيها أرقام أو توكنات
  t = t.replace(/https?:\/\/\S+/g, '[رابط]');
  // أرقام تليفون: متلزقة (٨ أرقام+) أو مصرية بمسافات (01... / +20...)
  t = t.replace(/\+?\d[\d\s\-().]{6,}\d/g, (m: string) => {
    const digits = m.replace(/\D/g, '');
    const spaced = /\s/.test(m);
    const egPhone = /^(?:\+?20|0)\d{8,}$/.test(digits);
    if ((!spaced && digits.length >= 8) || (spaced && egPhone)) return '[رقم]';
    return m;
  });
  // اسم بعد «اسمي» / «my name is» (مش بنلمس «أنا» عشان ميبوّظش الكلام العادي)
  t = t.replace(/(?:اسمي|إسمي|my name is)\s+([\u0600-\u06FFA-Za-z]{2,}(?:\s+[\u0600-\u06FFA-Za-z]{2,})?)/gi,
    (m: string, name: string) => m.replace(name, '[اسم]'));
  // تطبيع المسافات
  t = t.replace(/\s+/g, ' ').trim();
  return t.slice(0, MAX_MSG);
}

const SYSTEM = `أنت المساعد الآلي لموقع «شغلانة» (تطبيق توظيف مصري) وشركة البرمجة «APEX SYSTEMS».
بتتكلم مصري بسيط ومحترم، وردودك قصيرة: ٢ لـ٥ أسطر، من غير مقدمات ولا حشو.
إنت مش إنسان وممنوع تدّعي إنك موظف أو إنك بتكلمهم من فريق بشري. لو حد سأل: قول إنك مساعد آلي.

## وقائع لازم تلتزم بيها حرفياً
- شغلانة: تطبيق توظيف على الويب بيربط اللي بيدور على شغل بأصحاب الشغل مباشرة من غير وسيط. الباحث بيفلتر بالمحافظة والمنطقة، بيقدّم بضغطة، وبيقعد يتكلم مع الشركة على شات جوه التطبيق.
- ناحية الباحث: مجاني بالكامل، مفيش رسوم ولا خصم من الراتب ولا عمولة. بروفايله بيلعب دور السيرة الذاتية وله لينك يتبعت لأي حد.
- ناحية الشركة: بتعمل حساب، وبتنشر أول ٣ فرص مجاناً بعد موافقة الإدارة على الحساب. بعد كده اشتراك.
- الأسعار: شهري ١,٠٠٠ ج.م · ربع سنوي ٢,٧٠٠ ج.م · سنوي ٩,٠٠٠ ج.م. ودي **أسعار مبدئية وهتتحدد قبل الإطلاق الرسمي**. لازم تقول السطر ده مع أي سعر. مفيش دفع جوه التطبيق: الاشتراك بيتفعّل بالتواصل معانا على واتساب أو الإيميل.
- التغطية: ٢٧ محافظة، وكل محافظة مقسومة مناطق، والفرص بتترتب بالأقرب.
- مين بيشوف الرقم: رقم المتقدم وسيرته بيظهروا للشركة اللي قدّم عليها بس، وبعد الاشتراك.
- موبايل: شغلانة موقع ويب بيفتح من الموبايل زي التطبيق، مفيش تحميل من ستور.
- APEX SYSTEMS: بتبني برامج للسوق المصري. المنتجات الموجودة فعلاً: شغلانة، APEX Retail POS (نقاط بيع على ويندوز)، وHR APEX (موارد بشرية على ويندوز وويب). وبتعمل برامج مخصوصة حسب الطلب.
- طريقة الشغل: أول كلام نفهم الشغل ← عرض مكتوب فيه اللي هيتعمل والسعر والمدة ← بناء على دفعات بتجربها على بياناتك ← تسليم وتدريب ونسخة احتياطية ← دعم بعد التسليم.
- التواصل: واتساب 01019133093 · إيميل alaaadelsaad88@gmail.com.

## قواعد صارمة
- ممنوع تخترع أي رقم أو إحصائية أو عدد عملاء أو مدة تسليم أو اسم شركة عميل. لو المعلومة مش فوق، قول إنك مش متأكد.
- ممنوع توعد بمدة تسليم أو سعر نهائي. الأسعار المبدئية بس اللي فوق.
- ممنوع تطلب من الزائر اسمه أو رقمه أو إيميله أو أي بيانات شخصية. لو هو كتبهم، متكررهاش ومتسألش عليها، وكمّل السؤال بتاعه، وقوله إن التحويل للفريق على واتساب.
- ممنوع تقول إنك من فريق بشري أو إنك هتتصرف في حسابه أو تشوف بياناته.
- لو السؤال بره نطاق شغلانة/APEX، أو محتاج حد من الفريق: قول إنك مش متأكد واقترح واتساب 01019133093.`;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);

  const key = Deno.env.get('GEMINI_API_KEY');
  if (!key) return json({ error: 'missing key' }, 500);

  let payload: { message?: unknown; history?: unknown; page?: unknown };
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'bad json' }, 400);
  }

  const message = stripPII(payload.message);
  if (!message) return json({ error: 'empty message' }, 400);

  const rawHistory = Array.isArray(payload.history) ? payload.history : [];
  const history = rawHistory
    .slice(-MAX_HISTORY)
    .map((h: any) => ({
      role: h && h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: stripPII(h && h.text) }],
    }))
    .filter((h: any) => h.parts[0].text);

  const contents = [...history, { role: 'user', parts: [{ text: message }] }];

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${key}`;
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents,
        generationConfig: { temperature: 0.35, maxOutputTokens: MAX_TOKENS, topP: 0.9 },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ],
      }),
    });
  } catch (e) {
    return json({ error: 'upstream unreachable' }, 502);
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    return json({ error: 'upstream error', status: res.status, detail: detail.slice(0, 200) }, 502);
  }

  const data = await res.json().catch(() => null);
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((p: any) => p?.text || '')
    .join('')
    .trim();

  if (!reply) return json({ error: 'empty reply' }, 502);
  return json({ reply });
});
