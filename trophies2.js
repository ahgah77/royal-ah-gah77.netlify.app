/* ========================================================
   1. DATABASE: مصفوفة بيانات الكؤوس الملكية
   ======================================================== */
// كائن يحتوي على كافة التفاصيل التقنية والتاريخية لكل كأس
const trophiesDB = {
  1: {
    name: "جائزة نادي القرن",
    subtitle: "التكريم التاريخي الأعظم",
    number: "1",
    firstYear: "2000",
    lastYear: "2000",
    topScorer: "الأسطورة دي ستيفانو",
    topCoach: "فيسنتي ديل بوسكي",
    bio:
      "الوسام التاريخي الاستثنائي والفريد من نوعه الذي منحه الاتحاد الدولي (فيفا) لنادي ريال مدريد كأفضل نادٍ في القرن العشرين بلا منافس، ويأتي هذا التكريم تتويجاً لقرن كامل من الزعامة المطلقة والبطولات القارية والمحلية التي لم يحققها أي نادٍ آخر في الوجود، ليبقى الملكي هو الرمز الأبدي لعظمة كرة القدم.",
    img: "1.png",
    records: { win: "100%", goal: "100%", clean: "100%" },
  },
  15: {
    name: "دوري أبطال أوروبا",
    subtitle: "البطولة المفضلة للملوك",
    number: "15",
    firstYear: "1956",
    lastYear: "2024",
    topScorer: "كريستيانو رونالدو (105)",
    topCoach: "كارلو أنشيلوتي",
    bio:
      "البطولة الأسطورية المقدسة التي تسكن عميقاً في عروق وتاريخ نادي ريال مدريد العريق؛ فمنذ خماسية الأسطورة دي ستيفانو الخالدة في الخمسينات وصولاً إلى ريمونتادات الجيل الحالي الإعجازية، يظل ملعب سانتياغو برنابيو هو المعبد الأكبر والحصن المنيع لهذه الكأس الفضية الغالية التي لا تعترف بسيد غير الملوك.",
    img: "15.png",
    records: { win: "95%", goal: "92%", clean: "75%" },
  },

  36: {
    name: "الدوري الإسباني",
    subtitle: "سيد إسبانيا الأوحد",
    number: "36",
    firstYear: "1932",
    lastYear: "2024",
    topScorer: "كريستيانو رونالدو (311)",
    topCoach: "ميغيل مونيوز",
    bio:
      "بطولة النفس الطويل الشاقة واختبار السيطرة المحلية المطلقة على بلاد الأندلس؛ إذ تعتبر الليغا الإسبانية هي المقياس الحقيقي والوحيد لاستقرار وتفوق الملوك عبر التاريخ، وتجسد سجل أمجادهم العريق كأسياد متوجين للكرة الإسبانية عبر كافة العصور والأزمان، حيث لا صوت يعلو فوق صوت البطولات الملكية في الملاعب المحلية.",
    img: "36.png",
    records: { win: "85%", goal: "98%", clean: "70%" },
  },

  20: {
    name: "كأس ملك إسبانيا",
    subtitle: "عراقة الكرة الإسبانية",
    number: "20",
    firstYear: "1905",
    lastYear: "2023",
    topScorer: "كارلوس سانتيانا (48)",
    topCoach: "لويس مولوني",
    bio:
      "البطولة الأقدم والأعرق in تاريخ كرة القدم الإسبانية، وهي الشاهدة الوفية على ملاحم تاريخية ومواجهات كبرى لا تُنسى؛ حيث أثبتت الكتيبة الملكية البيضاء هيمنتها المطلقة في كافة مباريات خروج المغلوب بروح قتالية شرسة وعزيمة فولاذية لا تعرف أبداً طعم الهزيمة أو الاستسلام أمام الخصوم مهما بلغت قوتهم.",
    img: "20.png",
    records: { win: "75%", goal: "80%", clean: "60%" },
  },

  13: {
    name: "كأس السوبر الإسباني",
    subtitle: "افتتاحية المجد الموسمي",
    number: "13",
    firstYear: "1988",
    lastYear: "2024",
    topScorer: "كريم بنزيما",
    topCoach: "زين الدين زيدان",
    bio:
      "افتتاحية المجد وبداية طريق الذهب في كل موسم كروي جديد بقلب العاصمة مدريد؛ حيث اعتاد ملوك اللعبة فرض هيبتهم وسطوتهم في صدام الأبطال المباشر، حريصين على إضافة الذهب الجديد إلى خزائن النادي العامرة والمليئة بالألقاب في بداية كل عام، ليرسلوا رسالة تحذير شديدة اللهجة لجميع المنافسين.",
    img: "133.png",
    records: { win: "80%", goal: "85%", clean: "55%" },
  },

  6: {
    name: "السوبر الأوروبي",
    subtitle: "تأكيد الزعامة القارية",
    number: "6",
    firstYear: "2002",
    lastYear: "2024",
    topScorer: "كريم بنزيما",
    topCoach: "كارلو أنشيلوتي",
    bio:
      "المواجهة الكبرى والنهائي المثير الذي يجمع بطل أبطال أوروبا مع بطل الدوري الأوروبي في صراع على القمة، ودائماً ما يخرج منها الملوك برؤوس مرفوعة وهم يحملون الكأس الفضية اللامعة تأكيداً على سيادتهم المطلقة للقارة العجوز، وإثباتاً بأن التاج الملكي لا يرضى بغير الذهب والمراكز الأولى عالمياً.",
    img: "6.png",
    records: { win: "90%", goal: "82%", clean: "70%" },
  },

  5: {
    name: "كأس العالم للأندية",
    subtitle: "سيد العالم المطلق",
    number: "5",
    firstYear: "2014",
    lastYear: "2022",
    topScorer: "كريستيانو رونالدو",
    topCoach: "زين الدين زيدان",
    bio:
      "عندما يجتمع أبطال كافة القارات من كل حدب وصوب، يتحدث ريال مدريد وحده بلغة الذهب والانتصارات؛ فهي البطولة العالمية التي تثبت للعالم أجمع من أقصاه إلى أدناه أن النادي الملكي هو الكيان الأفضل والأعظم في كوكب الأرض بلا منازع أو منافس، ليرفرف علم الميرينغي عالياً فوق قمة الهرم الكروي العالمي.",
    img: "5.png",
    records: { win: "98%", goal: "90%", clean: "65%" },
  },
};

/* ========================================================
   2. FUNCTIONS: منطق تشغيل الصفحة وتوزيع البيانات
   ======================================================== */

// استماع لحدث تحميل الصفحة بالكامل قبل البدء
document.addEventListener("DOMContentLoaded", () => {
  // دالة لجلب المعاملات من الرابط (URL Query Params)
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // اختيار الكأس بناءً على الـ ID أو العودة للافتراضي (15)
  const t = trophiesDB[id] || trophiesDB["15"];

  // دالة تعديل رابط زر العودة ليرجع لنفس مكان الكأس في الصفحة السابقة
  const backBtn = document.querySelector(".back-btn");
  if (backBtn && id) {
    backBtn.href = `trophies.html#${id}`;
  }

  // توزيع البيانات المستخرجة على عناصر الـ HTML
  document.getElementById("t-name").innerText = t.name;
  document.getElementById("t-subtitle").innerText = t.subtitle;
  document.getElementById("t-number").innerText = t.number;
  document.getElementById("t-first").innerText = t.firstYear;
  document.getElementById("t-last").innerText = t.lastYear;
  document.getElementById("t-scorer").innerText = t.topScorer;
  document.getElementById("t-coach").innerText = t.topCoach;
  document.getElementById("t-bio").innerText = t.bio;
  document.getElementById("t-img").src = t.img;

  // دالة مسؤولة عن تحريك أشرطة التقدم (Progress Bars)
  const startBarAnimation = () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const t = trophiesDB[id] || trophiesDB["15"];
    const records = t.records;

    // دالة داخلية لتحديث كل شريط على حدة بالقيمة المحددة
    const updateBar = (barId, val) => {
      const fill = document.getElementById(`fill-${barId}`);
      const text = document.getElementById(`val-${barId}`);
      if (fill && text) {
        fill.style.width = val;
        text.innerText = val;
      }
    };

    updateBar("win", records.win);
    updateBar("goal", records.goal);
    updateBar("clean", records.clean);
  };

  // إعداد مراقب الظهور (Intersection Observer) لتشغيل الأنميشن عند وصول المستخدم
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startBarAnimation();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  // تفعيل المراقب على قسم أرقام السيطرة
  const targetSection = document.querySelector(".performance-section");
  if (targetSection) observer.observe(targetSection);
});
