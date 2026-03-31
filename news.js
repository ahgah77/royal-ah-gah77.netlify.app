/* ==========================================================================
   إدارة تفاعلات المركز الإعلامي لليال مدريد
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* --------------------------------------------------------------------------
       1. منطق القائمة الجانبية (Side Panel Control)
       -------------------------------------------------------------------------- */

  // استدعاء عناصر فتح وإغلاق المنيو والحاوية
  const openBtn = document.getElementById("openMenu");
  const closeBtn = document.getElementById("closeMenu");
  const sidePanel = document.getElementById("sidePanel");

  // دالة فتح القائمة عند الضغط على أيقونة المنيو
  openBtn.onclick = () => sidePanel.classList.add("active");

  // دالة إغلاق القائمة عند الضغط على علامة X
  closeBtn.onclick = () => sidePanel.classList.remove("active");

  /* --------------------------------------------------------------------------
       2. منطق مشغل الفيديو المطور (Video Player Logic)
       -------------------------------------------------------------------------- */

  // استدعاء حاوية الفيديو وعنصر الفيديو نفسه
  const videoWrapper = document.getElementById("videoWrapper");
  const newsVideo = document.getElementById("newsVideo");

  if (videoWrapper && newsVideo) {
    // تشغيل الفيديو عند النقر على الحاوية
    videoWrapper.addEventListener("click", () => {
      if (newsVideo.paused) {
        newsVideo.play();
        videoWrapper.classList.add("is-playing");
        newsVideo.setAttribute("controls", "true"); // إظهار أزرار التحكم بعد البدء
      }
    });

    // دالة إعادة الوضع الأصلي (الغلاف) عند انتهاء الفيديو
    newsVideo.onended = () => {
      videoWrapper.classList.remove("is-playing");
      newsVideo.removeAttribute("controls");
      newsVideo.load(); // إعادة تعيين الفيديو للبداية
    };
  }

  /* --------------------------------------------------------------------------
       3. مراقب أنيميشن الظهور (Scroll Reveal Observer)
       -------------------------------------------------------------------------- */

  // إنشاء مراقب للتحقق مما إذا كان العنصر ظاهراً على الشاشة
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // إذا دخل العنصر في نطاق الرؤية
        if (entry.isIntersecting) {
          entry.target.classList.add("active"); // إضافة كلاس التفعيل للبدء في الأنيميشن
        }
      });
    },
    {
      threshold: 0.1, // يبدأ الأنيميشن عندما يظهر 10% من العنصر
    }
  );

  // تطبيق المراقب على كل العناصر التي تحمل كلاس .reveal
  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));
});
