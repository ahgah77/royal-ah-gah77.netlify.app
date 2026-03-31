/* ==========================================================================
   انتظار تحميل مستند HTML بالكامل لضمان توفر العناصر
========================================================================== */
document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------------------------------------------------
     1. وظائف واجهة المستخدم: التحكم بالمنيو الجانبي
  ------------------------------------------------------------------------ */
  // استدعاء الأزرار واللوحة الجانبية
  const openBtn = document.getElementById("openMenu");
  const closeBtn = document.getElementById("closeMenu");
  const sidePanel = document.getElementById("sidePanel");

  // تنفيذ منطق الفتح والإغلاق مع التحكم في سكرول الصفحة
  if (openBtn && closeBtn && sidePanel) {
    openBtn.onclick = () => {
      sidePanel.classList.add("active");
      document.body.style.overflow = "hidden"; // تثبيت الصفحة خلف المنيو
    };
    closeBtn.onclick = () => {
      sidePanel.classList.remove("active");
      document.body.style.overflow = "auto"; // إعادة تمكين السكرول
    };
  }

  // رابط شعار ريال مدريد الرسمي الموحد للاستخدام في جميع الوظائف
  const realLogo =
    "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg";

  /* ------------------------------------------------------------------------
     2. قسم البث المباشر: توليد بيانات المباراة الحالية
  ------------------------------------------------------------------------ */
  const liveList = document.getElementById("live-list");
  if (liveList) {
    // حقن كود الـ HTML لمباراة السيتي ومدريد داخل قسم المباشر
    liveList.innerHTML = `
          <div class="live-card">
              <div style="text-align:center; color:#ff4d4d; font-weight:bold; margin-bottom:15px; font-size:1.2rem;">مباشر الآن</div>
              <div class="teams-display">
                  <div class="team"><img src="${realLogo}"><br><b>مدريد</b></div>
                  <div class="score-center">
                      <span class="score-num gold-text">1 - 0</span>
                      <div style="color:#888; font-weight:bold; margin-top:5px; font-size:0.9rem;">الدقيقة '65</div>
                  </div>
                  <div class="team"><img src="https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg"><br><b>مانشستر سيتي</b></div>
              </div>
          </div>`;
  }

  /* ------------------------------------------------------------------------
     3. قسم المواجهات القادمة: مصفوفة البيانات وتوليد العناصر
  ------------------------------------------------------------------------ */
  // تعريف مصفوفة تحتوي على تفاصيل المباريات المستقبلية
  const upcoming = [
    {
      name: "برشلونة",
      logo: "br.png",
      desc: "الدوري الإسباني - الجولة 32",
      date: "21 أبريل",
    },
    {
      name: "ريال سوسيداد",
      logo: "r.png",
      desc: "الدوري الإسباني - الجولة 33",
      date: "27 أبريل",
    },
    {
      name: "بايرن ميونخ",
      logo: "b.png",
      desc: "دوري أبطال أوروبا",
      date: "30 أبريل",
    },
    {
      name: "ليفربول",
      logo: "l.png",
      desc: "دوري الأبطال - الجولة 34",
      date: "4 مايو",
    },
    {
      name: "أتلتيكو مدريد",
      logo: "a.png",
      desc: "الدوري الإسباني - الجولة 35",
      date: "11 مايو",
    },
  ];

  const upList = document.getElementById("upcoming-list");
  if (upList) {
    upList.innerHTML = "";
    // تنسيق ثابت لصور الشعارات
    const logoStyle =
      "width: 130px; height: 100px; object-fit: contain; padding: 5px;";

    // تكرار (Loop) على المصفوفة لإنشاء كرت لكل مباراة
    upcoming.forEach((m) => {
      upList.innerHTML += `
            <div class="match-item upcoming-hover">
                <div style="font-size:12px; color:var(--royal-gold); font-weight:bold; margin-bottom:15px;">${m.desc}</div>
                <div class="teams-display">
                    <div class="team" style="width: 120px;">
                        <img src="${realLogo}" style="${logoStyle}">
                        <b style="display:block; margin-top:10px; font-size: 14px;">مدريد</b>
                    </div>
                    <div class="score-center">
                        <span class="vs-text">VS</span>
                        <br><small style="font-weight:bold; color: #ccc;">${m.date}</small>
                    </div>
                    <div class="team" style="width: 120px;">
                        <img src="${m.logo}" style="${logoStyle}">
                        <b style="display:block; margin-top:10px; font-size: 14px;">${m.name}</b>
                    </div>
                </div>
            </div>`;
    });
  }

  /* ------------------------------------------------------------------------
     4. قسم النتائج الأخيرة: مصفوفة التاريخ وحساب الألوان والنتائج
  ------------------------------------------------------------------------ */
  // مصفوفة تضم المباريات المنتهية مع تحديد الحالة (فوز، تعادل، خسارة)
  const history = [
    {
      opp: "مانشستر سيتي",
      logo:
        "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
      score: "3 - 3",
      date: "9 أبريل",
      res: "تعادل",
      league: "دوري أبطال أوروبا",
    },
    {
      opp: "ريال سوسيداد",
      logo: "r.png",
      score: "1 - 0",
      date: "13 أبريل",
      res: "فوز",
      league: "الدوري الإسباني",
    },
    {
      opp: "برشلونة",
      logo: "br.png",
      score: "3 - 2",
      date: "21 أبريل",
      res: "فوز",
      league: "الدوري الإسباني",
    },
    {
      opp: "لايبزيج",
      logo: "la.png",
      score: "1 - 1",
      date: "6 مارس",
      res: "تعادل",
      league: "دوري أبطال أوروبا",
    },
    {
      opp: "أتلتيكو مدريد",
      logo: "a.png",
      score: "1 - 2",
      date: "18 يناير",
      res: "خسارة",
      league: "كأس الملك",
    },
  ];

  const pastList = document.getElementById("past-list");
  if (pastList) {
    pastList.innerHTML = "";
    const logoStyle =
      "width: 130px; height: 100px; object-fit: contain; padding: 5px;";

    history.forEach((h) => {
      // منطق تحديد اللون الشرطي بناءً على حالة النتيجة النهائية
      const statusColor =
        h.res === "فوز" ? "#2ecc71" : h.res === "تعادل" ? "#f1c40f" : "#e74c3c";

      // حقن كروت النتائج التاريخية في واجهة المستخدم
      pastList.innerHTML += `
            <div class="match-item upcoming-hover">
                <div style="font-size:12px; color:var(--royal-gold); font-weight:bold; margin-bottom:15px; display: flex; justify-content: space-between;">
                    <span>${h.league}</span>
                    <span style="color: #888;">انتهت - ${h.date}</span>
                </div>
                <div class="teams-display">
                    <div class="team" style="width: 120px;">
                        <img src="${realLogo}" style="${logoStyle}">
                        <b style="display:block; margin-top:10px; font-size: 14px;">مدريد</b>
                    </div>
                    <div class="score-center">
                        <span style="font-size: 22px; font-weight: bold; color: var(--royal-gold); display: block;">${h.score}</span>
                        <div style="font-weight: bold; margin-top: 5px; color: ${statusColor}; font-size: 14px;">${h.res}</div>
                    </div>
                    <div class="team" style="width: 120px;">
                        <img src="${h.logo}" style="${logoStyle}">
                        <b style="display:block; margin-top:10px; font-size: 14px;">${h.opp}</b>
                    </div>
                </div>
            </div>`;
    });
  }
});

