/* =========================================
   1. تعريف المتغيرات وجلب العناصر
   (هنا يتم تحديد العناصر من HTML للتحكم بها)
========================================= */

// جلب زر "إنشاء حساب" لربطه بحدث النقر
const signUpButton = document.getElementById("signUp");

// جلب زر "تسجيل الدخول" لربطه بحدث النقر
const signInButton = document.getElementById("signIn");

// جلب الحاوية الرئيسية (الكبيرة) للتحكم في الكلاسات التي تحرك المربع الملون
const container = document.getElementById("container");

/* =========================================
   2. أحداث النقر وتبديل النماذج (Click Events)
   (التحكم في حركة المربع الأزرق/الذهبي يميناً ويساراً)
========================================= */

// إضافة حدث النقر لزر "إنشاء حساب" الموجود في المربع الملون
signUpButton.addEventListener("click", () => {
  // يضيف كلاس (right-panel-active) للحاوية، مما يحرك المربع لليسار ويظهر نموذج إنشاء الحساب
  container.classList.add("right-panel-active");
});

// إضافة حدث النقر لزر "تسجيل الدخول" الموجود في المربع الملون
signInButton.addEventListener("click", () => {
  // يزيل كلاس (right-panel-active) من الحاوية، ليعود المربع لليمين ويظهر نموذج تسجيل الدخول
  container.classList.remove("right-panel-active");
});

/* =========================================
   3. نوافذ الترحيب المنبثقة (Welcome Modals)
   (قراءة رابط الصفحة لإظهار رسائل مخصصة للمستخدم)
========================================= */

// حدث تحميل الصفحة: التحقق من الرابط لإظهار رسالة ترحيب بحساب جديد
window.addEventListener("load", () => {
  // استخراج المتغيرات الموجودة في رابط الصفحة (URL)
  const urlParams = new URLSearchParams(window.location.search);

  // التحقق: إذا كانت حالة الرابط تحتوي على "new_account" (أي تم إنشاء حساب للتو)
  if (urlParams.get("status") === "new_account") {
    // إنشاء عنصر ديف جديد ليكون خلفية شفافة تغطي الشاشة
    const overlay = document.createElement("div");
    // إعطاء الديف معرّف ليتم تنسيقه عبر الـ CSS
    overlay.id = "welcome-overlay";

    // وضع محتوى رسالة الترحيب الخاصة بـ "العرش الرقمي" بداخل الديف
    overlay.innerHTML = `
          <div class="welcome-modal">
              <div style="font-size: 50px; margin-bottom: 15px;">👑</div>
              <h2>أهلاً بك يا ملكي!</h2>
              <p>تم إنشاء حسابك بنجاح في العرش الرقمي. سجل دخولك الآن واستمتع بالرحلة.</p>
              <button id="close-welcome">ابدأ الآن</button>
          </div>
      `;

    // إضافة رسالة الترحيب (الديف) إلى جسم الصفحة لتظهر للمستخدم
    document.body.appendChild(overlay);

    // إضافة حدث النقر لزر "ابدأ الآن" لكي يقوم بحذف وإخفاء رسالة الترحيب
    document.getElementById("close-welcome").onclick = () => {
      overlay.remove();
    };

    // مسح علامة (status=new_account) من الرابط برمجياً لكي لا تظهر الرسالة مرة أخرى عند التحديث
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});

// حدث تحميل الصفحة: التحقق من الرابط لإظهار رسالة تأكيد تغيير كلمة المرور
window.addEventListener("load", () => {
  // استخراج المتغيرات الموجودة في رابط الصفحة (URL)
  const urlParams = new URLSearchParams(window.location.search);

  // التحقق: إذا كانت حالة الرابط تحتوي على "pass_updated" (أي تم تغيير الباسورد بنجاح)
  if (urlParams.get("status") === "pass_updated") {
    // إنشاء عنصر ديف جديد ليكون خلفية شفافة تغطي الشاشة
    const overlay = document.createElement("div");
    // إعطاء الديف معرّف ليتم تنسيقه عبر الـ CSS
    overlay.id = "welcome-overlay";

    // وضع محتوى رسالة الترحيب لتأكيد تغيير كلمة المرور بداخل الديف
    overlay.innerHTML = `
          <div class="welcome-modal">
              <div style="font-size: 50px; margin-bottom: 15px;">👑</div>
              <h2>أهلاً بك يا ملكي!</h2>
              <p>  لقد تم تغيير كلمة المرور بنجاح. سجل دخولك الآن واستمتع بالرحلة.</p>
              <button id="close-welcome">ابدأ الآن</button>
          </div>
      `;

    // إضافة رسالة الترحيب (الديف) إلى جسم الصفحة لتظهر للمستخدم
    document.body.appendChild(overlay);

    // إضافة حدث النقر لزر "ابدأ الآن" لكي يقوم بحذف وإخفاء رسالة الترحيب
    document.getElementById("close-welcome").onclick = () => {
      overlay.remove();
    };

    // مسح علامة (status=pass_updated) من الرابط برمجياً لكي لا تظهر الرسالة مرة أخرى عند التحديث
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});
