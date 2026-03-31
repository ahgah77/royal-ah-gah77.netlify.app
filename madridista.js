/* ==========================================================================
   الحدث الرئيسي لضمان تحميل كامل عناصر الـ HTML قبل تشغيل السكربت
========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     1. منطق القائمة العلوية والجانبية (Header & Side Panel Logic)
  ========================================================================== */

  // تحديد متغير لزر فتح القائمة الجانبية الموجود في الهيدر
  const openBtn = document.getElementById("openMenu");

  // تحديد متغير لزر إغلاق القائمة الجانبية (علامة X)
  const closeBtn = document.getElementById("closeMenu");

  // تحديد الحاوية الرئيسية للقائمة الجانبية
  const sidePanel = document.getElementById("sidePanel");

  // التحقق من وجود الزر والقائمة، ثم إضافة حدث النقر لفتح القائمة
  if (openBtn && sidePanel) {
    openBtn.addEventListener("click", () => {
      // إظهار القائمة الجانبية ومنع تمرير الصفحة الخلفية
      sidePanel.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }

  // التحقق من وجود الزر والقائمة، ثم إضافة حدث النقر لإغلاق القائمة
  if (closeBtn && sidePanel) {
    closeBtn.addEventListener("click", () => {
      // إخفاء القائمة الجانبية والسماح بتمرير الصفحة مرة أخرى
      sidePanel.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  }

  /* ==========================================================================
     2. تأثيرات الأزرار الحركية في الملف الشخصي (Profile Buttons Hover Effects)
  ========================================================================== */

  // تحديد جميع أزرار الـ HTML الموجودة في الصفحة (تعديل، مشاركة، الخ)
  const buttons = document.querySelectorAll("button");

  // حلقة تكرارية للمرور على كل زر وتطبيق التأثيرات عند دخول وخروج الماوس
  buttons.forEach((btn) => {
    // حدث عند وضع مؤشر الماوس فوق الزر (تكبير الحجم)
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "scale(1.05)";
    });

    // حدث عند إزالة مؤشر الماوس من الزر (إرجاع الحجم الأصلي)
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
    });
  });

  /* ==========================================================================
     3. تفاعل زر التحميل (Download Button Logic)
  ========================================================================== */

  // تحديد العنصر الأب لأيقونة التحميل (الزر نفسه)
  const downloadBtn = document.querySelector(".fa-download").parentElement;

  // تنفيذ حدث النقر لإظهار رسالة تنبيه عند الضغط على زر التحميل
  downloadBtn.onclick = () => {
    alert("جاري تجهيز بطاقة العضوية الخاصة بك...");
  };
});
