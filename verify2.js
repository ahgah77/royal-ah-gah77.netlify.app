/* =========================================
   1. تهيئة العناصر والمتغيرات
   (جلب كل ما نحتاجه من HTML للتحكم به)
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // جلب مربعات الـ OTP الستة
  const inputs = document.querySelectorAll(".code-inputs input");
  // جلب الأقسام الرئيسية للتبديل بينها
  const otpSection = document.getElementById("otp-section");
  const resetSection = document.getElementById("reset-section");
  // جلب الأزرار (تأكيد الرمز، وتحديث الباسورد)
  const verifyBtn = document.getElementById("verify-btn");
  const saveBtn = document.getElementById("save-btn");

  /* =========================================
     2. منطق مربعات التحقق (OTP Logic)
     (التحكم في حركة الأرقام التلقائية)
  ========================================= */

  // توجيه المؤشر تلقائياً لأول مربع عند فتح الصفحة
  inputs[0].focus();

  // تفعيل وظائف الإدخال لكل مربع من المربعات الستة
  inputs.forEach((input, index) => {
    // وظيفة: الانتقال التلقائي للمربع التالي عند الكتابة
    input.addEventListener("input", (e) => {
      // منع إدخال أي شيء غير الأرقام
      if (/[^0-9]/.test(input.value)) {
        input.value = "";
        return;
      }
      // إذا تم إدخال رقم، انتقل للمربع الذي يليه
      if (input.value.length === 1 && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });

    // وظيفة: العودة للمربع السابق عند ضغط Backspace (المسح)
    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && input.value === "" && index > 0) {
        inputs[index - 1].focus();
      }
    });
  });

  /* =========================================
     3. أحداث النقر (Click Events)
     (تأكيد الرمز وحفظ كلمة المرور الجديدة)
  ========================================= */

  // الحدث عند الضغط على زر "تأكيد الرمز"
  verifyBtn.addEventListener("click", () => {
    let otpCode = "";
    // جمع الأرقام من الخانات الستة في نص واحد
    inputs.forEach((input) => (otpCode += input.value));

    // التحقق من اكتمال الرمز ثم إخفاء قسم OTP وإظهار قسم كلمة المرور الجديدة
    if (otpCode.length === 6) {
      otpSection.style.display = "none";
      resetSection.style.display = "block";
    } else {
      alert("يرجى إدخال الرمز المكون من 6 أرقام كاملاً.");
    }
  });

  // الحدث عند الضغط على زر "تحديث الآن"
  saveBtn.addEventListener("click", () => {
    const p1 = document.getElementById("new-pass").value;
    const p2 = document.getElementById("confirm-pass").value;

    // التحقق من صحة البيانات وتطابق كلمتي المرور
    if (p1 === "" || p2 === "") {
      alert("يرجى تعيين كلمة المرور الجديدة.");
    } else if (p1 !== p2) {
      alert("كلمات المرور غير متطابقتين.");
    } else {
      // الانتقال لصفحة النجاح النهائية مع إرسال حالة التغيير في الرابط
      window.location.href = "success2.html?mode=reset";
    }
  });
});
