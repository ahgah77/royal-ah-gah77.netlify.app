/* ========================================================
   DATABASE: مصفوفة بيانات الكتيبة الملكية بالكامل
   ======================================================== */
const database = {
  coach: {
    name: "أربيلوا ألفارو",
    role: "المدير الفني",
    nation: "إسبانيا",
    age: "41 عاماً",
    foot: "اليمنى",
    weight: "-- كجم / 184 سم",
    bio:
      "أسطورة الدفاع الملكي والمدرب الطموح للكتيبة.                                                                                                                                                                                 ",
    number: "",
    img: "100.webp",
    skills: { tactic: "95%", leadership: "98%" },
    isCoach: true,
  },
  mbappe: {
    name: "كيليان مبابي",
    role: "مهاجم صريح (اساسي)",
    nation: "فرنسا",
    age: "25 عاماً",
    foot: "اليمنى",
    weight: "75 كجم / 178 سم",
    bio:
      "الجوهرة الفرنسية الجديدة في قلعة البرنابيو.                                                                                                                                                                                         ",
    number: "10",
    img: "10.webp",
    skills: {
      pace: "98%",
      shoot: "94%",
      pass: "82%",
      dribble: "93%",
      defend: "30%",
      physical: "78%",
    },
    isCoach: false,
  },
  vini: {
    name: "فينيسيوس جونيور",
    role: " جناح ايسر (اساسي)",
    nation: "البرازيل",
    age: "24 عاماً",
    foot: "اليمنى",
    weight: "73 كجم / 176 سم",
    bio:
      "بطل الليالي الكبرى وراقص السامبا الأول.                                                                                                                                                                                                ",
    number: "7",
    img: "7.webp",
    skills: {
      pace: "97%",
      shoot: "86%",
      pass: "79%",
      dribble: "96%",
      defend: "35%",
      physical: "72%",
    },
    isCoach: false,
  },
  rodrygo: {
    name: "رودريغو غوس",
    role: " جناح ايمن / ايسر (اساسي)",
    nation: "البرازيل",
    age: "23 عاماً",
    foot: "اليمنى",
    weight: "64 كجم / 174 سم",
    bio:
      "اللاعب الحاسم والموهبة البرازيلية الفذة.                                                                                                                                                                                                 ",
    number: "11",
    img: "11.webp",
    skills: {
      pace: "89%",
      shoot: "84%",
      pass: "81%",
      dribble: "90%",
      defend: "40%",
      physical: "65%",
    },
    isCoach: false,
  },
  gonzalo: {
    name: "جونزالو غارسيا",
    role: " مهاجم (احتياط)",
    nation: "إسبانيا",
    age: "20 عاماً",
    foot: "اليمنى",
    weight: "72 كجم / 180 سم",
    bio:
      "مهاجم شاب واعد من مدرسة الكاستيا.                                                                                                                                                                                                   ",
    number: "16",
    img: "16.webp",
    skills: {
      pace: "82%",
      shoot: "80%",
      pass: "70%",
      dribble: "75%",
      defend: "30%",
      physical: "70%",
    },
    isCoach: false,
  },
  brahim: {
    name: "ابراهيم دياز",
    role: " جناح / وسط هجومي (احتياط)",
    nation: "المغرب",
    age: "25 عاماً",
    foot: "اليمنى",
    weight: "68 كجم / 171 سم",
    bio:
      "ساحر المراوغات وصاحب الحلول الفردية.                                                                                                                                                                                                   ",
    number: "21",
    img: "21.webp",
    skills: {
      pace: "85%",
      shoot: "81%",
      pass: "83%",
      dribble: "91%",
      defend: "45%",
      physical: "68%",
    },
    isCoach: false,
  },
  mastantuono: {
    name: "فرانكو ماستانتونو",
    role: "جناح ايمن (احتياط)",
    nation: "الأرجنتين",
    age: "17 عاماً",
    foot: "اليسرى",
    weight: "70 كجم / 177 سم",
    bio:
      "الموهبة الأرجنتينية الشابة والمنضمة حديثاً.                                                                                                                                                                                              ",
    number: "30",
    img: "30.webp",
    skills: {
      pace: "84%",
      shoot: "82%",
      pass: "85%",
      dribble: "88%",
      defend: "35%",
      physical: "65%",
    },
    isCoach: false,
  },
  bellingham: {
    name: "جود بيلنجهام",
    role: " وسط هجومي (اساسي)",
    nation: "إنجلترا",
    age: "21 عاماً",
    foot: "اليمنى",
    weight: "75 كجم / 186 سم",
    bio:
      "قائد خط الوسط الجديد واللاعب الشامل.                                                                                                                                                                                                  ",
    number: "5",
    img: "5.webp",
    skills: {
      pace: "84%",
      shoot: "88%",
      pass: "91%",
      dribble: "89%",
      defend: "75%",
      physical: "85%",
    },
    isCoach: false,
  },
  camavinga: {
    name: "ادواردو كامافنجا",
    role: " وسط دفاعي (اساسي)",
    nation: "فرنسا",
    age: "21 عاماً",
    foot: "اليسرى",
    weight: "68 كجم / 182 سم",
    bio:
      "المحرك الفرنسي الذي لا يتوقف.                                                                                                                                                                                                               ",
    number: "6",
    img: "6.webp",
    skills: {
      pace: "84%",
      shoot: "70%",
      pass: "86%",
      dribble: "88%",
      defend: "82%",
      physical: "82%",
    },
    isCoach: false,
  },
  valverde: {
    name: "فيديريكو فالفيردي",
    role: "وسط مركزي (اساسي)",
    nation: "أوروجواي",
    age: "26 عاماً",
    foot: "اليمنى",
    weight: "78 كجم / 182 سم",
    bio:
      "صاحب الرئات الثلاث والتسديدات الصاروخية.                                                                                                                                                                                               ",
    number: "8",
    img: "8.png",
    skills: {
      pace: "91%",
      shoot: "86%",
      pass: "87%",
      dribble: "83%",
      defend: "81%",
      physical: "92%",
    },
    isCoach: false,
  },
  tchouameni: {
    name: "اوريلين تشواميني",
    role: " وسط دفاعي (اساسي)",
    nation: "فرنسا",
    age: "24 عاماً",
    foot: "اليمنى",
    weight: "81 كجم / 187 سم",
    bio:
      "صمام أمان خط الوسط والمدافع المتقدم.                                                                                                                                                                                            ",
    number: "14",
    img: "14.png",
    skills: {
      pace: "76%",
      shoot: "72%",
      pass: "84%",
      dribble: "79%",
      defend: "89%",
      physical: "87%",
    },
    isCoach: false,
  },
  arda_guler: {
    name: "أردا غولر",
    role: "وسط هجومي (احتياط)",
    nation: "تركيا",
    age: "19 عاماً",
    foot: "اليسرى",
    weight: "62 كجم / 175 سم",
    bio:
      "الجوهرة التركية وصاحب اللمسات الساحرة.                                                                                                                                                                                            ",
    number: "15",
    img: "15.webp",
    skills: {
      pace: "78%",
      shoot: "83%",
      pass: "86%",
      dribble: "89%",
      defend: "40%",
      physical: "62%",
    },
    isCoach: false,
  },
  ceballos: {
    name: "داني سيبايوس",
    role: "وسط مركزي (احتياط)",
    nation: "إسبانيا",
    age: "28 عاماً",
    foot: "اليمنى",
    weight: "70 كجم / 179 سم",
    bio:
      "مهندس الاستحواذ والتحكم بالكرة.                                                                                                                                                                                                           ",
    number: "19",
    img: "19.webp",
    skills: {
      pace: "72%",
      shoot: "70%",
      pass: "85%",
      dribble: "86%",
      defend: "72%",
      physical: "74%",
    },
    isCoach: false,
  },
  carvajal: {
    name: "داني كارفاخال",
    role: "ضهير ايمن (اساسي)",
    nation: "إسبانيا",
    age: "32 عاماً",
    foot: "اليمنى",
    weight: "73 كجم / 173 سم",
    bio:
      "روح الفريق والظهير الأيمن التاريخي.                                                                                                                                                                                                          ",
    number: "2",
    img: "2.webp",
    skills: {
      pace: "83%",
      shoot: "58%",
      pass: "80%",
      dribble: "78%",
      defend: "89%",
      physical: "85%",
    },
    isCoach: false,
  },
  militao: {
    name: "ايدير ميليتاو",
    role: "قلب دفاع (اساسي)",
    nation: "البرازيل",
    age: "26 عاماً",
    foot: "اليمنى",
    weight: "78 كجم / 186 سم",
    bio:
      "المدافع البرازيلي الصلب في الكرات الهوائية.                                                                                                                                                                                            ",
    number: "3",
    img: "3.webp",
    skills: {
      pace: "86%",
      shoot: "50%",
      pass: "72%",
      dribble: "69%",
      defend: "87%",
      physical: "86%",
    },
    isCoach: false,
  },
  alaba: {
    name: "دافيد الابا",
    role: "قلب دفاع (احتياط)",
    nation: "النمسا",
    age: "32 عاماً",
    foot: "اليسرى",
    weight: "78 كجم / 180 سم",
    bio:
      "القائد النمساوي الخبير في الخط الخلفي.                                                                                                                                                                                                ",
    number: "4",
    img: "4.webp",
    skills: {
      pace: "79%",
      shoot: "71%",
      pass: "86%",
      dribble: "80%",
      defend: "85%",
      physical: "77%",
    },
    isCoach: false,
  },
  arnold: {
    name: " ترنت ارنولد",
    role: "ضهير ايمن (اساسي / صفقة جديدة)",
    nation: "إنجلترا",
    age: "27 عاماً",
    foot: "اليمنى",
    weight: "75 كجم / 175 سم",
    bio:
      "أفضل ظهير صانع ألعاب في العالم.                                                                                                                                                                                                            ",
    number: "12",
    img: "12.webp",
    skills: {
      pace: "80%",
      shoot: "79%",
      pass: "95%",
      dribble: "83%",
      defend: "72%",
      physical: "74%",
    },
    isCoach: false,
  },
  asensio: {
    name: "راؤول اسينسيو",
    role: "قلب دفاع (احتياط)",
    nation: "إسبانيا",
    age: "21 عاماً",
    foot: "اليمنى",
    weight: "76 كجم / 184 سم",
    bio:
      "مدافع شاب واعد ينضم لكتيبة المستقبل.                                                                                                                                                                                                ",
    number: "17",
    img: "17.webp",
    skills: {
      pace: "75%",
      shoot: "40%",
      pass: "68%",
      dribble: "65%",
      defend: "80%",
      physical: "78%",
    },
    isCoach: false,
  },
  carreras: {
    name: "الفارو كاريراس",
    role: "ضهير ايسر (احتياط)",
    nation: "إسبانيا",
    age: "22 عاماً",
    foot: "اليسرى",
    weight: "74 كجم / 180 سم",
    bio:
      "موهبة دفاعية شابة لتعزيز الجبهة اليسرى.                                                                                                                                                                                              ",
    number: "18",
    img: "18.webp",
    skills: {
      pace: "85%",
      shoot: "60%",
      pass: "75%",
      dribble: "78%",
      defend: "74%",
      physical: "73%",
    },
    isCoach: false,
  },
  fran_garcia: {
    name: "فران غارسيا",
    role: "ضهير ايسر (احتياط)",
    nation: "إسبانيا",
    age: "25 عاماً",
    foot: "اليسرى",
    weight: "69 كجم / 169 سم",
    bio:
      "الظهير السريع صاحب العرضيات المتقنة.                                                                                                                                                                                                    ",
    number: "20",
    img: "20.webp",
    skills: {
      pace: "91%",
      shoot: "62%",
      pass: "76%",
      dribble: "79%",
      defend: "73%",
      physical: "75%",
    },
    isCoach: false,
  },
  rudiger: {
    name: "انطونيو روديجر",
    role: "قلب دفاع (اساسي)",
    nation: "ألمانيا",
    age: "31 عاماً",
    foot: "اليمنى",
    weight: "85 كجم / 190 سم",
    bio:
      "الصخرة الألمانية التي لا تُقهر.                                                                                                                                                                                                                       ",
    number: "22",
    img: "22.webp",
    skills: {
      pace: "83%",
      shoot: "40%",
      pass: "71%",
      dribble: "60%",
      defend: "95%",
      physical: "96%",
    },
    isCoach: false,
  },
  mendy: {
    name: "فيرلان ميندي",
    role: "ضهير ايسر (اساسي)",
    nation: "فرنسا",
    age: "29 عاماً",
    foot: "اليسرى",
    weight: "73 كجم / 180 سم",
    bio:
      "السد المنيع في الظهير الأيسر.                                                                                                                                                                                                                      ",
    number: "23",
    img: "23.png",
    skills: {
      pace: "87%",
      shoot: "45%",
      pass: "73%",
      dribble: "78%",
      defend: "90%",
      physical: "85%",
    },
    isCoach: false,
  },
  huijsen: {
    name: "دين هويسين",
    role: "قلب دفاع (احتياط)",
    nation: "إسبانيا",
    age: "19 عاماً",
    foot: "اليمنى",
    weight: "80 كجم / 192 سم",
    bio:
      "مستقبل الدفاع الملكي القادم من الدوري الإيطالي.                                                                                                                                                                            ",
    number: "24",
    img: "24.webp",
    skills: {
      pace: "74%",
      shoot: "50%",
      pass: "78%",
      dribble: "70%",
      defend: "84%",
      physical: "80%",
    },
    isCoach: false,
  },
  courtois: {
    name: "تيبو كورتوا",
    role: "حارس مرمى (اساسي)",
    nation: "بلجيكا",
    age: "32 عاماً",
    foot: "اليسرى",
    weight: "96 كجم / 200 سم",
    bio:
      "الجدار الذي تتحطم عليه آمال الخصوم.                                                                                                                                                                                                      ",
    number: "1",
    img: "1.webp",
    skills: {
      pace: "50%",
      shoot: "20%",
      pass: "75%",
      dribble: "45%",
      defend: "96%",
      physical: "85%",
    },
    isCoach: false,
  },
  lunin: {
    name: "اندري لونين",
    role: "حارس مرمى (احتياط)",
    nation: "أوكرانيا",
    age: "25 عاماً",
    foot: "اليمنى",
    weight: "80 كجم / 191 سم",
    bio:
      "الحارس الشاب الذي أثبت جدارته في أصعب الظروف.                                                                                                                                                                              ",
    number: "13",
    img: "13.png",
    skills: {
      pace: "48%",
      shoot: "15%",
      pass: "70%",
      dribble: "40%",
      defend: "89%",
      physical: "78%",
    },
    isCoach: false,
  },
};

/* ========================================================
       FUNCTIONS: الوظائف البرمجية الموصوفة بالكامل
       ======================================================== */

function getFlagEmojiUrl(nation) {
  const flagCodes = {
    فرنسا: "1f1eb-1f1f7",
    البرازيل: "1f1e7-1f1f7",
    إسبانيا: "1f1ea-1f1f8",
    إنجلترا: "1f3f4-e0067-e0062-e0065-e006e-e0067-e007f",
    ألمانيا: "1f1e9-1f1ea",
    أوروجواي: "1f1fa-1f1fe",
    بلجيكا: "1f1e7-1f1ea",
    المغرب: "1f1f2-1f1e6",
    تركيا: "1f1f9-1f1f7",
    كرواتيا: "1f1ed-1f1f7",
    أوكرانيا: "1f1fa-1f1e6",
    النمسا: "1f1e6-1f1f9",
    الأرجنتين: "1f1e6-1f1f7",
  };

  const code = flagCodes[nation ? nation.trim() : ""];
  return code
    ? `https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/${code}.png`
    : "";
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const p = database[id] || database["mbappe"];

  const backBtn = document.querySelector(".back-btn");
  if (backBtn && p.number) {
    const targetId = p.number.replace(/^0+/, "");
    backBtn.href = `squad.html#${targetId}`;
  }

  document.getElementById("p-name").innerText = p.name;
  document.getElementById("p-role").innerText = p.role;
  document.getElementById("p-age").innerText = p.age;
  document.getElementById("p-foot").innerText = p.foot;
  document.getElementById("p-weight").innerText = p.weight;
  document.getElementById("p-bio").innerText = p.bio;
  document.getElementById("p-number").innerText = p.number;
  document.getElementById("p-nation").innerText = p.nation;

  const imgEl = document.getElementById("p-img");
  imgEl.src = p.img;

  const flagUrl = getFlagEmojiUrl(p.nation);
  const flagEl = document.getElementById("p-flag");
  if (flagEl) {
    if (flagUrl) {
      flagEl.src = flagUrl;
      flagEl.style.display = "inline-block";
    } else {
      flagEl.style.display = "none";
    }
  }

  const playerSkillsEl = document.getElementById("player-skills");
  const coachSkillsEl = document.getElementById("coach-skills");

  /**
   * دالة تحديث مهارة فردية
   */
  const updateSkill = (id, val) => {
    const fill = document.getElementById(`fill-${id}`);
    const text = document.getElementById(`val-${id}`);
    if (fill && text) {
      fill.style.width = val;
      text.innerText = val;
    }
  };

  /**
   * دالة تشغيل الأنميشن الرئيسي
   */
  const startSkillsAnimation = () => {
    if (p.isCoach) {
      playerSkillsEl.style.display = "none";
      coachSkillsEl.style.display = "grid";
      setTimeout(() => {
        updateSkill("tactic", p.skills.tactic);
        updateSkill("leadership", p.skills.leadership);
      }, 300);
    } else {
      playerSkillsEl.style.display = "grid";
      coachSkillsEl.style.display = "none";
      setTimeout(() => {
        const s = p.skills;
        updateSkill("pace", s.pace);
        updateSkill("shoot", s.shoot);
        updateSkill("pass", s.pass);
        updateSkill("dribble", s.dribble);
        updateSkill("defend", s.defend);
        updateSkill("physical", s.physical);
      }, 300);
    }
  };

  /**
   * الإضافة المطلوبة: مراقبة الوصول للقسم (Intersection Observer)
   * الوصف: تمنع تشغيل الأنميشن إلا عندما يظهر قسم المهارات أمام المستخدم.
   */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startSkillsAnimation();
          // التوقف عن المراقبة لضمان تشغيل الأنميشن مرة واحدة فقط
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  ); // يبدأ عندما يظهر 30% من القسم

  // تفعيل المراقب على قسم "تقييم الأداء" (تأكد أن هذا الكلاس موجود في الـ HTML)
  const targetSection = document.querySelector(".performance-section");
  if (targetSection) {
    observer.observe(targetSection);
  }
});
