/* =========================================
   1. تهيئة العناصر الأساسية
   (جلب المدخلات والنماذج من الصفحة)
========================================= */

// جلب جميع مربعات إدخال الرمز الستة
const inputs = document.querySelectorAll(".code-inputs input");
// جلب نموذج الإرسال (Form) للتحكم في عملية الانتقال
const form = document.getElementById("otp-form");

/* =========================================
   2. وظائف التحميل والتركيز (Auto Focus)
   (تحسين تجربة المستخدم عند فتح الصفحة)
========================================= */

// وضع مؤشر الكتابة تلقائياً في أول خانة فور تحميل الصفحة
window.addEventListener("load", () => {
  if (inputs.length > 0) {
    inputs[0].focus();
  }
});

/* =========================================
   3. منطق الإدخال والانتقال (OTP Logic)
   (التحكم في حركة الأرقام والحذف)
========================================= */

inputs.forEach((input, index) => {
  // وظيفة: مراقبة الإدخال لقبول الأرقام فقط والانتقال التلقائي للأمام
  input.addEventListener("input", (e) => {
    // التحقق: إذا كان المدخل ليس رقماً، يتم حذفه فوراً
    if (/[^0-9]/.test(input.value)) {
      input.value = "";
      return;
    }

    // الانتقال التلقائي للمربع التالي بمجرد كتابة رقم واحد
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  // وظيفة: العودة للمربع السابق عند ضغط زر "Backspace" والخانة فارغة
  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && input.value.length === 0 && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

/* =========================================
   4. التحقق قبل الإرسال (Form Validation)
   (التأكد من أن المستخدم ملأ جميع الخانات)
========================================= */

// فحص الخانات عند الضغط على زر "تأكيد الرمز"
form.addEventListener("submit", (e) => {
  let isComplete = true;

  // المرور على كل الخانات والتأكد أنها ليست فارغة
  inputs.forEach((input) => {
    if (input.value === "") {
      isComplete = false;
      input.classList.add("error"); // تلوين الإطار بالأحمر للتنبيه
    } else {
      input.classList.remove("error");
    }
  });

  // إذا كانت هناك خانة ناقصة، يتم منع الانتقال وإظهار تنبيه
  if (!isComplete) {
    e.preventDefault(); // إيقاف إرسال النموذج
    alert("يرجى إكمال الرمز (6 أرقام) بشكل صحيح أولاً.");
  }
});
