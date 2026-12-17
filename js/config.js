/* ============================================================
   شغلانة ليك · إعدادات الاتصال بـ Supabase
   ------------------------------------------------------------
   الحاجتين دول بتاخدهم من مشروعك على Supabase:
   Project Settings → API → Project URL  و  anon public key

   مهم: الـ anon key مكتوب هنا في ملف عام، وده طبيعي ومقصود.
   المفتاح ده مش سر — السر كله في قفل الصلاحيات (RLS) اللي في قاعدة البيانات.
   عمرك ما تحط هنا الـ service_role key. لو حطيته، أي حد يفتح الموقع
   يقدر يقرا كل حاجة ويكتب في كل حاجة.
   ============================================================ */
window.SHOGHLANA_CONFIG = {
  // رابط مشروعك (لو غيّرت المشروع، بدّل السطر ده)
  SUPABASE_URL: "https://qmnoycjbnthavwcemrbo.supabase.co",
  // المفتاح العام (anon public) — مش سر، والحماية في قفل قاعدة البيانات
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtbm95Y2pibnRoYXZ3Y2VtcmJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczODEzMTYsImV4cCI6MjExMjk1NzMxNn0.NB9VJI6YlTyMS-ELlOUQd0HgfTiyu0QVImBeIcqyKig",
  SITE_NAME: "شغلانة ليك",
  APEX_WA: "201019133093",
  APEX_MAIL: "alaaadelsaad88@gmail.com"
};
