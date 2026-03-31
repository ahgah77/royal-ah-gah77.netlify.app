/* ==========================================================================
   الدالة الرئيسية: تعمل عند اكتمال تحميل مستند HTML
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
       1. منطق القائمة الجانبية (SIDE MENU LOGIC)
       ------------------------------------------------------------------------ */

  /* جلب عناصر زر الفتح وزر الإغلاق واللوحة الجانبية من الـ DOM */
  const openBtn = document.getElementById("openMenu");
  const closeBtn = document.getElementById("closeMenu");
  const sidePanel = document.getElementById("sidePanel");

  /* التحقق من وجود الأزرار ثم إضافة أحداث النقر لتبديل كلاس الظهور */
  if (openBtn && closeBtn) {
    // دالة فتح المنيو عند النقر على أيقونة المنيو
    openBtn.onclick = () => sidePanel.classList.add("active");

    // دالة إغلاق المنيو عند النقر على علامة X
    closeBtn.addEventListener("click", () => {
      sidePanel.classList.remove("active");
    });
  }

  /* ------------------------------------------------------------------------
       2. عداد الأرقام (STATS COUNTER LOGIC)
       ------------------------------------------------------------------------ */

  /* جلب جميع العناصر التي تحتوي على أرقام الإحصائيات */
  const statsNumbers = document.querySelectorAll(".stat-number");

  /* استخدام مراقب التقاطع لتشغيل العداد فقط عندما يراه المستخدم */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // إذا أصبح العنصر مرئياً في الشاشة
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute("data-target"));
          let current = 0;
          const increment = target / 30; // حساب سرعة الزيادة بناءً على الهدف

          // دالة التحديث المتكررة للرقم لعمل تأثير العداد
          const updateCount = () => {
            if (current < target) {
              current += increment;
              entry.target.innerText = Math.ceil(current);
              setTimeout(updateCount, 40); // سرعة التحديث بالأجزاء من الثانية
            } else {
              entry.target.innerText = target; // التأكد من الوصول للرقم النهائي بدقة
            }
          };

          updateCount();
          counterObserver.unobserve(entry.target); // إيقاف المراقبة بعد انتهاء العد لمرة واحدة
        }
      });
    },
    { threshold: 0.8 } // يعمل العداد عندما يظهر 80% من القسم
  );

  /* تفعيل المراقب لكل رقم إحصائي */
  statsNumbers.forEach((n) => counterObserver.observe(n));

  /* ------------------------------------------------------------------------
       3. أنيميشن ظهور الأقسام (REVEAL ON SCROLL LOGIC)
       ------------------------------------------------------------------------ */

  /* مراقب آخر للتحكم في إضافة كلاس التفعيل (active) عند التمرير */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // إضافة الكلاس إذا تقاطع العنصر مع منطقة العرض
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.1 } // يبدأ الأنيميشن بمجرد ظهور 10% من العنصر
  );

  /* جلب جميع العناصر التي تحمل كلاس reveal وتطبيق المراقب عليها */
  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));
});
