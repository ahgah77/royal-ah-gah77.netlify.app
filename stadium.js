/* ==========================================================================
   انتظار تحميل مستند HTML بالكامل لتشغيل السكربتات بسلامة
========================================================================== */
// مستمع لحدث اكتمال تحميل عناصر الصفحة
document.addEventListener("DOMContentLoaded", () => {
  // إظهار الصفحة بعد التحميل (كانت شفافة في البداية لتجنب وميض التحميل)
  document.body.style.opacity = "1";

  /* ==========================================================================
       1. منطق الشريط العلوي والقائمة الجانبية
    ========================================================================== */
  // متغير يشير إلى زر فتح القائمة الجانبية
  const openMenu = document.getElementById("openMenu");
  // متغير يشير إلى القائمة الجانبية نفسها
  const sidePanel = document.getElementById("sidePanel");

  // دالة لفتح القائمة الجانبية عند النقر على أيقونة الهيدر
  openMenu.onclick = () => sidePanel.classList.add("active");

  // دالة لإغلاق القائمة الجانبية عند النقر على زر الإغلاق داخلها
  document.getElementById("closeMenu").onclick = () =>
    sidePanel.classList.remove("active");

  /* ==========================================================================
       2. منطق قسم الإحصائيات (العدادات الرقمية)
    ========================================================================== */
  // دالة تشغيل وتحديث عدادات الأرقام بانسيابية
  const startCounters = () => {
    // جلب جميع العناصر التي تحمل كلاس العداد
    const counters = document.querySelectorAll(".counter");

    // المرور على كل عداد لضبط حركته المستقلة
    counters.forEach((c) => {
      // متغير لتخزين الرقم النهائي المستهدف من السمة data-target
      const target = +c.getAttribute("data-target");

      // الدالة المسؤولة عن تحديث الرقم تدريجياً
      const update = () => {
        // جلب الرقم الحالي في الشاشة بعد إزالة الفواصل
        const current = +c.innerText.replace(/,/g, "");
        // تحديد قيمة الزيادة في كل خطوة بناءً على الهدف
        const increment = target / 80; // سرعة متوازنة (ليست بطيئة جداً)

        // شرط استمرار الزيادة طالما لم نصل للرقم النهائي
        if (current < target) {
          c.innerText = Math.ceil(current + increment).toLocaleString("en-US");
          setTimeout(update, 25); // توقيت 25ms للحركة السلسة
        } else {
          // تثبيت الرقم النهائي بدقة عند الانتهاء
          c.innerText = target.toLocaleString("en-US");
        }
      };

      // استدعاء الدالة لتبدأ العمل فوراً
      update();
    });
  };

  /* ==========================================================================
       3. منطق قسم الحجز والنافذة المنبثقة
    ========================================================================== */
  // متغير لزر فتح نموذج الحجز
  const toggleBtn = document.getElementById("toggleBtn");
  // متغير لحاوية النموذج المنزلقة
  const bookingForm = document.getElementById("bookingForm");

  // دالة التبديل لإظهار وإخفاء نموذج الحجز وتغيير نص الزر
  toggleBtn.onclick = () => {
    bookingForm.classList.toggle("open");
    toggleBtn.innerText = bookingForm.classList.contains("open")
      ? "إغلاق النموذج"
      : "فتح نموذج الحجز";
  };

  // متغير لزر تأكيد الحجز النهائي
  const confirmBtn = document.getElementById("confirmBtn");

  // دالة تنفيذ محاكاة إرسال طلب الحجز
  confirmBtn.onclick = () => {
    // متغير لأيقونة التحميل
    const loader = document.getElementById("loader");
    // متغير للنص الداخلي لزر التأكيد
    const btnText = document.getElementById("btnText");

    // إظهار اللودر وتغيير النص ومنع النقرات الإضافية
    loader.classList.remove("hidden");
    btnText.innerText = "جاري التأكيد...";
    confirmBtn.style.pointerEvents = "none";

    // محاكاة تأخير الإرسال للسيرفر (ثانيتين) ثم إظهار رسالة النجاح
    setTimeout(() => {
      document.getElementById("successModal").classList.remove("hidden");
      loader.classList.add("hidden");
      btnText.innerText = "تأكيد طلب الحجز";
      confirmBtn.style.pointerEvents = "all";
    }, 2000);
  };

  // دالة إغلاق النافذة المنبثقة للنجاح وإعادة تعيين النموذج
  document.getElementById("closeModal").onclick = () => {
    document.getElementById("successModal").classList.add("hidden");
    bookingForm.classList.remove("open");
    toggleBtn.innerText = "فتح نموذج الحجز";
    // تصفير البيانات المدخلة في الحقول
    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";
    document.getElementById("tourSelect").value = "";
  };

  /* ==========================================================================
       4. منطق مراقب التمرير (Scroll Observer - تأثيرات الظهور والعداد)
    ========================================================================== */
  // متغير لمنع إعادة تشغيل العدادات إذا تم التمرير للأعلى والأسفل مجدداً
  let statsDone = false;

  // إنشاء مراقب تقاطع لرصد العناصر عند دخولها مجال الرؤية
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // إذا دخل العنصر مجال الرؤية
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // تشغيل العدادات فقط عندما يصل المستخدم لقسم الإحصائيات لمرة واحدة
          if (entry.target.id === "stats" && !statsDone) {
            startCounters();
            statsDone = true;
          }
        }
      });
    },
    { threshold: 0.3 } // تفعيل التأثير عندما يظهر 30% من العنصر
  );

  // إسناد المراقب لجميع العناصر التي تمتلك كلاس الكشف (reveal)
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
 