/* ==========================================================================
   انتظار تحميل مستند HTML بالكامل لضمان توفر العناصر (DOMContentLoaded)
========================================================================== */
document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------------------------------------------------
     1. منطق المنيو الجانبي (Side Panel Logic)
  ------------------------------------------------------------------------ */
  // استدعاء عناصر الواجهة الخاصة بالمنيو الجانبي من الـ DOM
  const openBtn = document.getElementById("openMenu");
  const closeBtn = document.getElementById("closeMenu");
  const sidePanel = document.getElementById("sidePanel");

  // وظيفة فتح القائمة: إضافة الكلاس النشط ومنع حركة الصفحة الخلفية (Scroll)
  openBtn.addEventListener("click", () => {
    sidePanel.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  // وظيفة إغلاق القائمة: إزالة الكلاس النشط وإعادة تفعيل السكرول الطبيعي
  closeBtn.addEventListener("click", () => {
    sidePanel.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  /* ------------------------------------------------------------------------
     2. وظيفة الظهور التدريجي للعناصر عند التمرير (Scroll Reveal Function)
  ------------------------------------------------------------------------ */
  /* دالة تقوم بحساب موقع العناصر التي تحمل كلاس reveal وتظهرها عند وصول المستخدم لها */
  const reveal = () => {
    // جلب كافة العناصر التي تحمل كلاس الـ reveal
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((el) => {
      const windowHeight = window.innerHeight; // قياس ارتفاع نافذة المتصفح الحالية
      const elementTop = el.getBoundingClientRect().top; // حساب بعد العنصر عن أعلى النافذة

      // شرط التحقق: إذا دخل العنصر في مجال رؤية المستخدم (أقل من الارتفاع الكلي بـ 150px)
      if (elementTop < windowHeight - 150) {
        el.classList.add("active");
      }
    });
  };

  /* ------------------------------------------------------------------------
     3. مستمعات الأحداث والتشغيل الأولي (Events & Execution)
  ------------------------------------------------------------------------ */
  // ربط وظيفة الظهور بحدث التمرير (Scroll) في المتصفح
  window.addEventListener("scroll", reveal);

  // تشغيل الوظيفة يدوياً عند تحميل الصفحة لأول مرة لإظهار العناصر في الأعلى
  reveal();

  /* ------------------------------------------------------------------------
     4. حقن شريط الأخبار المتحرك (News Ticker)
  ------------------------------------------------------------------------ */
  // استهداف عنصر التيكر وحقن محتوى الأخبار المتحركة بداخله برمجياً
  const ticker = document.getElementById("ticker-text");
  if (ticker) {
    ticker.innerHTML = `<marquee scrollamount="8" style="background:#111; color:#c5a059; padding:15px; font-weight:bold;">🏆 ريال مدريد بطلاً لأوروبا للمرة الـ 15 .. هلا مدريد دائماً! 👑 | ⚽ فينيسيوس جونيور يحصد جائزة لاعب الشهر ..</marquee>`;
  }
});

