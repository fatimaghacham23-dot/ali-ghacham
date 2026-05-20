const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const printButton = document.querySelector("[data-print-cv]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");
const langButtons = document.querySelectorAll("[data-lang-option]");
const i18nItems = document.querySelectorAll("[data-i18n]");

const STORAGE_KEYS = {
  theme: "ali-theme",
  lang: "ali-lang"
};

const professionalDescription =
  "Construction Electrical Technician with one year of practical site experience and a technical background in BP2, BT3, and TS2. Supports construction electrical work, wiring preparation, site coordination, and installation assistance with a serious, safety-conscious work ethic.";

const arabicProfessionalDescription =
  "فني كهرباء إنشاءات لديه سنة من الخبرة العملية في مواقع البناء، مع خلفية تقنية في BP2 وBT3 وTS2. يقدّم دعماً عملياً في أعمال كهرباء الإنشاءات، التمديدات، التحضير، والمساعدة في الموقع ضمن معايير السلامة وتحت إشراف مؤهل عند الحاجة.";

const availabilityText =
  "Available for local and international opportunities, relocation discussions, and collaboration with contractors or companies outside Lebanon, according to each country’s requirements.";

const arabicAvailabilityText =
  "متاح لفرص عمل محلية ودولية، ومناقشة فرص الانتقال أو التعاون مع المقاولين والشركات خارج لبنان، وفق متطلبات كل بلد.";

const translations = {
  en: {
    brandName: "Ali Ghacham",
    brandRole: "Construction Electrical Technician",
    navAbout: "About",
    navSkills: "Skills",
    navExperience: "Experience",
    navEducation: "Education",
    navServices: "Services",
    navContact: "Contact",
    status: "Available for local and international opportunities",
    heroEyebrow: "Construction electrical work support",
    heroName: "Ali Ghacham",
    heroTitle: "Construction Electrical Technician Available for Local & International Opportunities",
    heroIntro:
      "Ali Ghacham is a construction electrical technician from Lebanon with one year of practical site experience and a technical background in BP2, BT3, and TS2. He is serious, reliable, and ready to grow within professional teams.",
    availabilityText,
    contactAli: "Contact Ali",
    viewExperience: "View Experience",
    badgeExperience: "1 Year Practical Site Experience",
    badgeElectrical: "BP2, BT3, TS2 Technical Background",
    badgeGlobal: "Local & International Opportunities",
    aboutEyebrow: "About Ali",
    aboutTitle: "Professional construction electrical support.",
    aboutText: professionalDescription,
    profileSummary:
      "Construction Electrical Technician with practical site experience, technical education, and a reliable work attitude.",
    factBase: "Base",
    factBaseValue: "Lebanon",
    factExperience: "Experience",
    factExperienceValue: "1 year practical site experience",
    factAvailability: "Availability",
    factAvailabilityValue: "Local and international opportunities",
    skillsEyebrow: "Practical skills",
    skillsTitle: "Construction electrical support skills",
    skillsText:
      "Practical site support with a safety-conscious work ethic and clear coordination with contractors and site teams.",
    skill1Title: "Construction electrical assistance",
    skill1Text: "Supports construction electrical work on active sites with focus and discipline.",
    skill2Title: "Electrical wiring support",
    skill2Text: "Supports wiring preparation and related site tasks within clear direction and safety expectations.",
    skill3Title: "Site preparation",
    skill3Text: "Prepares areas, materials, and working conditions for electrical tasks.",
    skill4Title: "Cable handling",
    skill4Text: "Assists with handling, organizing, and routing cables during site work.",
    skill5Title: "Installation assistance",
    skill5Text: "Supports preparation and installation tasks while respecting project standards and safety requirements.",
    skill6Title: "Contractor and site team coordination",
    skill6Text: "Comfortable working with contractors and site teams in organized project environments.",
    skill7Title: "Safety-conscious",
    skill7Text: "Understands the importance of careful work, clear direction, and site discipline.",
    skill8Title: "Reliable work attitude",
    skill8Text: "Shows up seriously, follows instructions, and respects the pace of site work.",
    skill9Title: "Ready to learn and grow",
    skill9Text: "Continues developing practical skills through real work and professional guidance.",
    skill10Title: "Professional communication",
    skill10Text: "Communicates clearly with contractors, companies, and site teams when discussing work opportunities.",
    experienceEyebrow: "Experience",
    experienceTitle: "Practical construction electrical experience",
    experienceRole: "Construction Electrical Technician",
    experiencePlace: "Lebanon, open to opportunities outside Lebanon",
    experiencePeriod: "1 year",
    siteExperienceLabel: "Site experience",
    siteExperienceValue: "1 year practical experience",
    field: "Field",
    fieldValue: "Construction Electrical Work",
    experienceText: professionalDescription,
    experienceNote: availabilityText,
    educationEyebrow: "Education and certificates",
    educationTitle: "Technical education foundation",
    educationText:
      "Technical education that supports practical construction electrical work and professional site coordination.",
    certLabel: "Certificate",
    bp2: "BP2 Statement / Attestation",
    bt3: "BT3 Certificate",
    ts2: "TS2 Certificate",
    instituteLabel: "Institute",
    institute: "Bent Jbeil Technical Institute",
    servicesEyebrow: "Electrical work support",
    servicesTitle: "Support for contractors, companies, and project teams",
    servicesText: availabilityText,
    service1Title: "Construction site electrical assistance",
    service1Text: "Practical support for electrical work on building and construction sites.",
    service2Title: "Wiring preparation support",
    service2Text: "Practical support for wiring preparation and related construction electrical tasks.",
    service3Title: "Electrical installation preparation",
    service3Text: "Preparing materials, tools, and work areas for installation tasks.",
    service4Title: "Renovation electrical support",
    service4Text: "Support for renovation-related electrical preparation and site tasks.",
    service5Title: "Contractor assistance",
    service5Text: "Reliable support for contractors and companies that need serious site help.",
    service6Title: "Local and international opportunities",
    service6Text:
      "Open to relocation discussions and collaboration with contractors or companies outside Lebanon, according to each country’s requirements.",
    whyEyebrow: "Professional strengths",
    whyTitle: "Reliable support for contractors and site teams",
    why1: "Practical site experience",
    why2: "Technical education",
    why3: "Reliable work attitude",
    why4: "Safety-conscious",
    why5: "Ready to learn and grow",
    why6: "Available for local and international opportunities",
    why7: "Comfortable working with contractors and site teams",
    cvEyebrow: "CV summary",
    cvTitle: "Printable work profile",
    cvText:
      "A clean summary for contractors, construction companies, homeowners, and international clients who need reliable construction electrical support.",
    downloadCv: "Download CV",
    cvName: "Name",
    cvProfession: "Profession",
    cvBase: "Base",
    cvExperience: "Experience",
    cvEducation: "Education",
    cvEducationValue: "BP2, BT3, TS2",
    cvInstitute: "Institute",
    cvAvailability: "Availability",
    cvAvailabilityValue: "Local and international opportunities",
    phoneLabel: "Phone / WhatsApp",
    emailLabel: "Email",
    cvNote:
      "Construction electrical support, wiring preparation, site coordination, and installation assistance with a serious, safety-conscious work ethic.",
    contactEyebrow: "Contact",
    contactTitle: "Need a reliable construction electrical technician?",
    contactText: availabilityText,
    localPhoneLabel: "Local format",
    locationLabel: "Base",
    whatsappButton: "Contact on WhatsApp",
    emailButton: "Email Ali",
    footerLine: "Ali Ghacham - Construction Electrical Technician",
    rights: "All rights reserved.",
    themeLight: "Light",
    themeDark: "Dark"
  },
  ar: {
    brandName: "علي غشام",
    brandRole: "فني كهرباء إنشاءات",
    navAbout: "نبذة",
    navSkills: "المهارات",
    navExperience: "الخبرة",
    navEducation: "التعليم",
    navServices: "الخدمات",
    navContact: "تواصل",
    status: "متاح لفرص محلية ودولية",
    heroEyebrow: "دعم أعمال كهرباء الإنشاءات",
    heroName: "علي غشام",
    heroTitle: "فني كهرباء إنشاءات متاح لفرص محلية ودولية",
    heroIntro:
      "علي غشام فني كهرباء إنشاءات من لبنان، لديه سنة من الخبرة العملية في مواقع البناء وخلفية تقنية في BP2 وBT3 وTS2. يتميّز بالجدية، الالتزام، والاستعداد للتطور ضمن فرق عمل مهنية.",
    availabilityText: arabicAvailabilityText,
    contactAli: "تواصل مع علي",
    viewExperience: "عرض الخبرة",
    badgeExperience: "سنة خبرة عملية في الموقع",
    badgeElectrical: "خلفية تقنية BP2 وBT3 وTS2",
    badgeGlobal: "فرص محلية ودولية",
    aboutEyebrow: "نبذة عن علي",
    aboutTitle: "دعم مهني في كهرباء الإنشاءات.",
    aboutText: arabicProfessionalDescription,
    profileSummary: "فني كهرباء إنشاءات لديه خبرة عملية في الموقع، وتعليم تقني، وسلوك عمل موثوق.",
    factBase: "الموقع الأساسي",
    factBaseValue: "لبنان",
    factExperience: "الخبرة",
    factExperienceValue: "سنة خبرة عملية في الموقع",
    factAvailability: "التوفر",
    factAvailabilityValue: "فرص محلية ودولية",
    skillsEyebrow: "مهارات عملية",
    skillsTitle: "مهارات دعم كهرباء الإنشاءات",
    skillsText: "دعم عملي في الموقع مع الالتزام بالسلامة والتنسيق الواضح مع المقاولين وفرق العمل.",
    skill1Title: "مساعدة كهرباء الإنشاءات",
    skill1Text: "يدعم أعمال كهرباء الإنشاءات في المواقع النشطة بتركيز وانضباط.",
    skill2Title: "دعم التمديدات الكهربائية",
    skill2Text: "يدعم تحضير التمديدات والمهام المرتبطة بها ضمن توجيهات واضحة ومتطلبات السلامة.",
    skill3Title: "تحضير الموقع",
    skill3Text: "يجهز المساحات والمواد وظروف العمل لمهام الكهرباء.",
    skill4Title: "التعامل مع الكابلات",
    skill4Text: "يساعد في حمل وتنظيم وتمرير الكابلات أثناء العمل في الموقع.",
    skill5Title: "مساعدة في التركيب",
    skill5Text: "يدعم التحضير ومهام التركيب مع احترام معايير المشروع ومتطلبات السلامة.",
    skill6Title: "التنسيق مع المقاولين وفرق الموقع",
    skill6Text: "مرتاح في العمل مع المقاولين وفرق الموقع ضمن بيئات مشاريع منظمة.",
    skill7Title: "واعٍ لمعايير السلامة",
    skill7Text: "يدرك أهمية العمل الحذر، التوجيه الواضح، والانضباط في الموقع.",
    skill8Title: "سلوك عمل موثوق",
    skill8Text: "يتعامل بجدية، يتبع التعليمات، ويحترم إيقاع العمل في الموقع.",
    skill9Title: "جاهز للتعلم والتطور",
    skill9Text: "يواصل تطوير مهاراته العملية من خلال العمل الحقيقي والتوجيه المهني.",
    skill10Title: "تواصل مهني",
    skill10Text: "يتواصل بوضوح مع المقاولين والشركات وفرق العمل عند مناقشة فرص العمل.",
    experienceEyebrow: "الخبرة",
    experienceTitle: "خبرة عملية في كهرباء الإنشاءات",
    experienceRole: "فني كهرباء إنشاءات",
    experiencePlace: "لبنان، منفتح على فرص خارج لبنان",
    experiencePeriod: "سنة واحدة",
    siteExperienceLabel: "خبرة الموقع",
    siteExperienceValue: "سنة خبرة عملية",
    field: "المجال",
    fieldValue: "كهرباء الإنشاءات",
    experienceText: arabicProfessionalDescription,
    experienceNote: arabicAvailabilityText,
    educationEyebrow: "التعليم والشهادات",
    educationTitle: "خلفية تعليمية تقنية",
    educationText: "تعليم تقني يدعم العمل العملي في كهرباء الإنشاءات والتنسيق المهني في الموقع.",
    certLabel: "شهادة",
    bp2: "إفادة BP2",
    bt3: "شهادة BT3",
    ts2: "شهادة TS2",
    instituteLabel: "المعهد",
    institute: "معهد بنت جبيل الفني",
    servicesEyebrow: "دعم أعمال الكهرباء",
    servicesTitle: "دعم للمقاولين والشركات وفرق المشاريع",
    servicesText: arabicAvailabilityText,
    service1Title: "مساعدة كهرباء مواقع البناء",
    service1Text: "دعم عملي لأعمال الكهرباء في مواقع البناء والإنشاء.",
    service2Title: "دعم تحضير التمديدات",
    service2Text: "دعم عملي لتحضير التمديدات والمهام المرتبطة بكهرباء الإنشاءات.",
    service3Title: "تحضير التركيبات الكهربائية",
    service3Text: "تحضير المواد والأدوات ومساحات العمل لمهام التركيب.",
    service4Title: "دعم كهرباء الترميم",
    service4Text: "دعم مهام التحضير والعمل في الموقع المرتبطة بكهرباء الترميم.",
    service5Title: "مساعدة المقاولين",
    service5Text: "دعم موثوق للمقاولين والشركات التي تحتاج إلى مساعدة جدية في الموقع.",
    service6Title: "فرص محلية ودولية",
    service6Text: "منفتح على مناقشة فرص الانتقال أو التعاون مع المقاولين والشركات خارج لبنان، وفق متطلبات كل بلد.",
    whyEyebrow: "نقاط القوة المهنية",
    whyTitle: "دعم موثوق للمقاولين وفرق الموقع",
    why1: "خبرة عملية في الموقع",
    why2: "تعليم تقني",
    why3: "سلوك عمل موثوق",
    why4: "واعٍ لمعايير السلامة",
    why5: "جاهز للتعلم والتطور",
    why6: "متاح لفرص محلية ودولية",
    why7: "مرتاح في العمل مع المقاولين وفرق الموقع",
    cvEyebrow: "ملخص السيرة",
    cvTitle: "ملف عمل قابل للطباعة",
    cvText: "ملخص واضح للمقاولين وشركات البناء وأصحاب المنازل والعملاء الدوليين الذين يحتاجون إلى دعم موثوق في كهرباء الإنشاءات.",
    downloadCv: "تحميل السيرة",
    cvName: "الاسم",
    cvProfession: "المهنة",
    cvBase: "الموقع الأساسي",
    cvExperience: "الخبرة",
    cvEducation: "التعليم",
    cvEducationValue: "BP2، BT3، TS2",
    cvInstitute: "المعهد",
    cvAvailability: "التوفر",
    cvAvailabilityValue: "فرص محلية ودولية",
    phoneLabel: "الهاتف / واتساب",
    emailLabel: "البريد الإلكتروني",
    cvNote: "دعم في كهرباء الإنشاءات، تحضير التمديدات، تنسيق الموقع، والمساعدة في التركيب مع سلوك عمل جاد وواعٍ للسلامة.",
    contactEyebrow: "تواصل",
    contactTitle: "هل تحتاج إلى فني كهرباء إنشاءات موثوق؟",
    contactText: arabicAvailabilityText,
    localPhoneLabel: "الرقم المحلي",
    locationLabel: "الموقع الأساسي",
    whatsappButton: "تواصل عبر واتساب",
    emailButton: "راسل علي",
    footerLine: "علي غشام - فني كهرباء إنشاءات",
    rights: "جميع الحقوق محفوظة.",
    themeLight: "فاتح",
    themeDark: "داكن"
  }
};

function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* localStorage may be unavailable in strict privacy modes */
  }
}

function updateThemeLabel() {
  if (!themeLabel) return;
  const lang = document.documentElement.lang === "ar" ? "ar" : "en";
  const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  themeLabel.textContent = theme === "dark" ? translations[lang].themeLight : translations[lang].themeDark;
}

function setTheme(theme) {
  const nextTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(nextTheme === "light"));
  }
  updateThemeLabel();
  savePreference(STORAGE_KEYS.theme, nextTheme);
}

function setLanguage(lang) {
  const nextLang = lang === "ar" ? "ar" : "en";
  document.documentElement.lang = nextLang;
  document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";

  i18nItems.forEach((item) => {
    const key = item.dataset.i18n;
    const value = translations[nextLang][key];
    if (value) item.textContent = value;
  });

  langButtons.forEach((button) => {
    const isActive = button.dataset.langOption === nextLang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (navToggle) {
    navToggle.setAttribute("aria-label", nextLang === "ar" ? "فتح القائمة" : "Open navigation");
  }

  updateThemeLabel();
  savePreference(STORAGE_KEYS.lang, nextLang);
}

if (year) {
  year.textContent = new Date().getFullYear();
}

setTheme(readPreference(STORAGE_KEYS.theme, document.documentElement.dataset.theme || "dark"));
setLanguage(readPreference(STORAGE_KEYS.lang, document.documentElement.lang || "en"));

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current === "light" ? "dark" : "light");
  });
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.langOption);
  });
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (printButton) {
  printButton.addEventListener("click", () => {
    document.body.classList.add("print-cv");
    window.print();
  });

  window.addEventListener("afterprint", () => {
    document.body.classList.remove("print-cv");
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
