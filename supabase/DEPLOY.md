# نشر مساعد شغلانة (Edge Function)

المشروع: `qmnoycjbnthavwcmrbo` · الدالة: `chat` · الموديل: Gemini flash على الباقة المجانية.

## 1) السر
الداشبورد: Project → Edge Functions → Secrets → `GEMINI_API_KEY` (قيمته من Google AI Studio).
أو من الـCLI:

    supabase secrets set GEMINI_API_KEY=... --project-ref qmnoycjbnthavwcmrbo

## 2) النشر

    supabase login                      # مرة واحدة، بيفتح المتصفح بتوكن
    supabase functions deploy chat --project-ref qmnoycjbnthavwcmrbo --no-verify-jwt

`--no-verify-jwt` مقصود: الزائر مش مسجل دخول في الموقع التعريفي، والدالة نفسها مش بتقرأ ولا بتكتب أي داتا في قاعدة البيانات.

## 3) تشغيله في الصفحتين
في `site/chat-config.js` غيّر السطر ليكون:

    window.SHOGHLANA_CHAT_ENDPOINT = 'https://qmnoycjbnthavwcmrbo.supabase.co/functions/v1/chat';

الودجت بيستخدمه تلقائياً. لو الدالة وقعت أو اتأخرت أكتر من ٨ ثواني، الودجت بيرجع لقاعدة المعرفة المحلية — مش بيقف ومش بيرجّع رد فاضي.

## 4) اختبار سريع

    curl -s -X POST 'https://qmnoycjbnthavwcmrbo.supabase.co/functions/v1/chat' \
      -H 'content-type: application/json' \
      -d '{"message":"الأسعار كام؟"}' | head -c 300

## الخصوصية
الدالة بتشيل الإيميل والأرقام والروابط من الرسالة والتاريخ قبل أي إرسال للموديل،
والـsystem prompt بيمنع طلب أي بيانات شخصية. الاسم والرقم بيروحوا على واتساب من المتصفح
لما الزائر يدوس بنفسه — مش للموديل.
