/* ==========================================================================
   الحدث الرئيسي لضمان تحميل كامل عناصر الـ HTML قبل تشغيل السكربت
========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     1. منطق شاشة التحميل (Loader)
  ========================================================================== */
  // تحديد عنصر حاوية شاشة التحميل
  const loader = document.getElementById("loader-wrapper");

  // التحقق من الجلسة لمعرفة إذا كان المستخدم قادماً من صفحة تسجيل الدخول
  if (sessionStorage.getItem("comingFromLogin") === "true") {
    // إظهار اللودر وتجميد التمرير في الصفحة
    loader.classList.add("active-loader");
    document.body.style.opacity = "1";
    document.body.style.overflow = "hidden";

    // إعداد مؤقت لرفع الشاشة للأعلى وإخفائها
    setTimeout(() => {
      // إضافة كلاس حركة الرفع
      loader.classList.add("loader-up");
      // مسح المتغير من الجلسة لعدم تكرار اللودر عند تحديث الصفحة
      sessionStorage.removeItem("comingFromLogin");

      // إعداد مؤقت داخلي لإعادة تفعيل تمرير الصفحة بعد انتهاء حركة الرفع
      setTimeout(() => {
        document.body.style.overflow = "visible";
      }, 1000);
    }, 3200);
  } else {
    // إذا لم يكن قادماً من تسجيل الدخول، قم بإخفاء اللودر فوراً وعرض الصفحة
    loader.style.display = "none";
    document.body.style.opacity = "1";
    document.body.style.overflow = "visible";
  }

  /* ==========================================================================
     2. منطق القائمة العلوية والجانبية (Header & Side Panel)
  ========================================================================== */
  // تحديد زر الفتح، زر الإغلاق، وحاوية القائمة الجانبية
  const openBtn = document.getElementById("openMenu");
  const closeBtn = document.getElementById("closeMenu");
  const sidePanel = document.getElementById("sidePanel");

  // إضافة حدث النقر لزر فتح القائمة
  if (openBtn && sidePanel) {
    openBtn.addEventListener("click", () => {
      // إظهار القائمة الجانبية ومنع تمرير الصفحة الخلفية
      sidePanel.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }

  // إضافة حدث النقر لزر إغلاق القائمة
  if (closeBtn && sidePanel) {
    closeBtn.addEventListener("click", () => {
      // إخفاء القائمة الجانبية والسماح بتمرير الصفحة مرة أخرى
      sidePanel.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  }

  /* ==========================================================================
     3. منطق ظهور العناصر التدريجي عند التمرير (Scroll Reveal)
  ========================================================================== */
  // دالة حساب مسافة العناصر وإظهارها عند الوصول إليها بالتمرير
  const reveal = () => {
    // تحديد جميع العناصر التي تمتلك كلاس .reveal
    const reveals = document.querySelectorAll(".reveal");

    // المرور على العناصر وفحص موقعها في الشاشة
    reveals.forEach((el) => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      // إضافة كلاس التفعيل إذا دخل العنصر في نطاق الرؤية
      if (elementTop < windowHeight - 150) {
        el.classList.add("active");
      }
    });
  };

  // تشغيل الدالة مع كل حركة تمرير للشاشة
  window.addEventListener("scroll", reveal);
  // تشغيل الدالة فورا عند التحميل لاكتشاف وإظهار العناصر المرئية في البداية
  reveal();

  /* ==========================================================================
     4. منطق شريط الأخبار المتحرك (Ticker Strip)
  ========================================================================== */
  // تحديد حاوية شريط الأخبار
  const ticker = document.getElementById("ticker-text");

  // حقن كود الـ HTML المتحرك داخل الحاوية في حال وجودها
  if (ticker) {
    ticker.innerHTML = `<marquee scrollamount="8" style="background:#111; color:#c5a059; padding:15px; font-weight:bold;">🏆 ريال مدريد بطلاً لأوروبا للمرة الـ 15 .. هلا مدريد دائماً! 👑 | ⚽ فينيسيوس جونيور يحصد جائزة لاعب الشهر ..</marquee>`;
  }
});
