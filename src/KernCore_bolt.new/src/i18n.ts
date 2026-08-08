export type Lang = "en" | "ar";

export interface Translations {
  // Utility bar
  utilHealthcare: string;
  utilFinance: string;

  // Navbar
  navAbout: string;
  navServices: string;
  navIndustries: string;
  navCaseStudies: string;
  navContact: string;
  navLanguage: string;

  // Hero
  heroHeadline: string;
  heroSubheadline: string;
  heroTag1: string;
  heroTag2: string;
  heroTag3: string;
  heroTag4: string;
  heroMoreIndustries: string;
  heroBrowseProjects: string;
  heroCardBanking: string;
  heroCardFintech: string;
  heroCardRetail: string;
  heroCardManufacturing: string;
  heroCardLogistics: string;
  heroCardOilGas: string;
  heroCardTelco: string;
  heroCardRealEstate: string;
  heroCardConstruction: string;

  // Key Facts
  keyFactsTitle: string;
  keyFact1Number: string;
  keyFact1Label: string;
  keyFact2Number: string;
  keyFact2Label: string;
  keyFact3Number: string;
  keyFact3Label: string;
  keyFact4Number: string;
  keyFact4Label: string;
  keyFactsMission: string;

  // Trusted
  trustedTitle: string;

  // Offerings
  offeringsTitle: string;
  offeringTab1: string;
  offeringTab2: string;
  offeringTab3: string;
  offeringTab1Heading: string;
  offeringTab1Desc: string;
  offeringTab2Heading: string;
  offeringTab2Desc: string;
  offeringTab3Heading: string;
  offeringTab3Desc: string;
  offeringDetails: string;

  // CTA
  ctaHeading: string;
  ctaSubtext: string;
  ctaButton: string;

  // Success Stories
  storiesTitle: string;
  storiesFilterLabel: string;
  storiesFilterIndustry: string;
  storiesFilterService: string;
  storyCard1Title: string;
  storyCard1Tag: string;
  storyCard2Title: string;
  storyCard2Tag: string;
  storyCard3Title: string;
  storyCard3Tag: string;
  readMore: string;

  // Footer
  footerCopyright: string;
  footerPrivacy: string;
  footerTerms: string;

  // Solutions
  solutionsTitle: string;
  solutionsDescription: string;
  solutions: string[];
}

const en: Translations = {
  utilHealthcare: "KernCore Healthcare",
  utilFinance: "KernCore Finance",

  navAbout: "About Us",
  navServices: "Services",
  navIndustries: "Industries",
  navCaseStudies: "Case Studies",
  navContact: "Contact Us",
  navLanguage: "العربية",

  heroHeadline: "AI Transformation & Software Development",
  heroSubheadline: "Delivering project success no matter what",
  heroTag1: "Healthcare",
  heroTag2: "FinTech",
  heroTag3: "E-Commerce",
  heroTag4: "Real Estate",
  heroMoreIndustries: "More Industries",
  heroBrowseProjects: "Browse all projects ",
  heroCardBanking: "Banking",
  heroCardFintech: "FinTech",
  heroCardRetail: "Retail",
  heroCardManufacturing: "Manufacturing",
  heroCardLogistics: "Logistics",
  heroCardOilGas: "Oil & Gas",
  heroCardTelco: "Telecom",
  heroCardRealEstate: "Real Estate",
  heroCardConstruction: "Construction",

  keyFactsTitle: "Key Facts About KernCore",
  keyFact1Number: "5+",
  keyFact1Label: "Years in AI and software engineering",
  keyFact2Number: "20+",
  keyFact2Label: "Senior engineers, architects & AI specialists",
  keyFact3Number: "100%",
  keyFact3Label: "On-time sprint milestones delivered",
  keyFact4Number: "25+",
  keyFact4Label: "Successful enterprise & startup projects",
  keyFactsMission:
    "Driven by innovation and regional excellence. We help ambitious companies adapt, innovate, and scale by delivering reliable, tailored digital solutions that transform operations across the GCC and beyond.",

  trustedTitle: "Trusted By Leading Organizations",

  offeringsTitle: "Explore Our Offerings",
  offeringTab1: "Web Development",
  offeringTab2: "Mobile Development",
  offeringTab3: "Cybersecurity",
  offeringTab1Heading: "Web Development Services",
  offeringTab1Desc:
    "We design and build high-performance, scalable web applications tailored to grow your business — using modern frameworks and cloud infrastructure.",
  offeringTab2Heading: "Mobile App Development",
  offeringTab2Desc:
    "Delivering intuitive, fast, and feature-rich native and cross-platform mobile applications for iOS and Android that create exceptional digital experiences.",
  offeringTab3Heading: "Cybersecurity Services",
  offeringTab3Desc:
    "Safeguarding your digital assets with robust security protocols, continuous risk assessment, and proactive threat protection tailored for modern businesses.",
  offeringDetails: "Check details →",

  ctaHeading: "Let's Discuss Your Business Needs",
  ctaSubtext:
    "Tell us what you're looking to achieve. We'll help you evaluate your options, identify risks, and recommend the most effective next steps.",
  ctaButton: "Schedule a free 30-minute call",

  storiesTitle: "Success Stories",
  storiesFilterLabel: "Filter by:",
  storiesFilterIndustry: "Industries",
  storiesFilterService: "Services",
  storyCard1Title: "Enterprise Web Portal for a Regional Bank",
  storyCard1Tag: "Web Development · Banking",
  storyCard2Title: "Cross-Platform Fintech Mobile App",
  storyCard2Tag: "Mobile Development · FinTech",
  storyCard3Title: "Penetration Testing & Security Audit",
  storyCard3Tag: "Cybersecurity · Enterprise",
  readMore: "Read case study →",

  // Solutions
  solutionsTitle: "Solutions We Deliver",

  solutionsDescription:
    "We IT-enable all kinds of B2B, B2C interactions and internal operations.",

  solutions: [
    "Enterprise Applications",
    "ERP",
    "Financial Management",
    "Supply Chain Management",

    "Asset Management",
    "Fleet Management",
    "HR Software",
    "eLearning Software",

    "eCommerce",
    "Mobile Apps",
    "Content Management",
    "Document Management",

    "CRM",
    "Marketing & Advertising",
    "Web Portals",
    "Data Analytics",
  ],

  footerCopyright: "© 2026 KernCore. All rights reserved.",
  footerPrivacy: "Privacy Policy",
  footerTerms: "Terms of Use",
};

const ar: Translations = {
  utilHealthcare: "كيرنكور للرعاية الصحية",
  utilFinance: "كيرنكور للمال",

  navAbout: "من نحن",
  navServices: "خدماتنا",
  navIndustries: "القطاعات",
  navCaseStudies: "قصص نجاح",
  navContact: "تواصل معنا",
  navLanguage: "English",

  heroHeadline: "التحول بالذكاء الاصطناعي وتطوير البرمجيات",
  heroSubheadline: "نضمن نجاح مشاريعك مهما كانت التحديات",
  heroTag1: "الرعاية الصحية",
  heroTag2: "التقنية المالية",
  heroTag3: "التجارة الإلكترونية",
  heroTag4: "العقارات",
  heroMoreIndustries: "المزيد من القطاعات",
  heroBrowseProjects: "تصفح جميع المشاريع ←",
  heroCardBanking: "البنوك",
  heroCardFintech: "التقنية المالية",
  heroCardRetail: "التجزئة",
  heroCardManufacturing: "التصنيع",
  heroCardLogistics: "اللوجستيات",
  heroCardOilGas: "النفط والغاز",
  heroCardTelco: "الاتصالات",
  heroCardRealEstate: "العقارات",
  heroCardConstruction: "البناء",

  keyFactsTitle: "حقائق عن كيرنكور",
  keyFact1Number: "+5",
  keyFact1Label: "سنوات في الذكاء الاصطناعي وهندسة البرمجيات",
  keyFact2Number: "+20",
  keyFact2Label: "مهندس ومعماري ومتخصص في الذكاء الاصطناعي",
  keyFact3Number: "%100",
  keyFact3Label: "التزام بمواعيد تسليم المشاريع",
  keyFact4Number: "+25",
  keyFact4Label: "مشروع ناجح لشركات ناشئة ومؤسسات",
  keyFactsMission:
    "مدفوعون بالابتكار والتميز الإقليمي. نساعد الشركات الطموحة على التكيف والابتكار والنمو من خلال تقديم حلول رقمية موثوقة ومخصصة تُحوّل العمليات في منطقة الخليج وما وراءها.",

  trustedTitle: "يثق بنا كبار المؤسسات",

  offeringsTitle: "استكشف خدماتنا",
  offeringTab1: "تطوير الويب",
  offeringTab2: "تطوير التطبيقات",
  offeringTab3: "الأمن السيبراني",
  offeringTab1Heading: "خدمات تطوير الويب",
  offeringTab1Desc:
    "نصمم ونبني تطبيقات ويب عالية الأداء وقابلة للتوسع، مصممة لتنمية أعمالك باستخدام أحدث الأُطر البرمجية والبنية التحتية السحابية.",
  offeringTab2Heading: "تطوير تطبيقات الجوال",
  offeringTab2Desc:
    "نقدم تطبيقات جوال أصيلة ومتعددة المنصات لـ iOS و Android تتميز بالسرعة والسهولة وتجارب المستخدم الاستثنائية.",
  offeringTab3Heading: "خدمات الأمن السيبراني",
  offeringTab3Desc:
    "نحمي أصولك الرقمية ببروتوكولات أمان متينة وتقييم مستمر للمخاطر وحماية استباقية من التهديدات المتطورة.",
  offeringDetails: "عرض التفاصيل ←",

  ctaHeading: "دعنا نناقش احتياجات عملك",
  ctaSubtext:
    "أخبرنا بما تريد تحقيقه. سنساعدك على تقييم خياراتك وتحديد المخاطر والتوصية بأفضل الخطوات التالية.",
  ctaButton: "احجز مكالمة مجانية لمدة 30 دقيقة",

  storiesTitle: "قصص النجاح",
  storiesFilterLabel: "فلتر حسب:",
  storiesFilterIndustry: "القطاعات",
  storiesFilterService: "الخدمات",
  storyCard1Title: "بوابة ويب مؤسسية لبنك إقليمي",
  storyCard1Tag: "تطوير ويب · البنوك",
  storyCard2Title: "تطبيق مالي متعدد المنصات",
  storyCard2Tag: "تطوير تطبيقات · التقنية المالية",
  storyCard3Title: "اختبار اختراق وتدقيق أمني",
  storyCard3Tag: "الأمن السيبراني · المؤسسات",
  readMore: "اقرأ دراسة الحالة ←",

  // Solutions
  solutionsTitle: "الحلول التي نقدمها",

  solutionsDescription:
    "نمكن الشركات من رقمنة عمليات B2B وB2C والعمليات الداخلية بكفاءة.",

  solutions: [
    "تطبيقات المؤسسات",
    "تخطيط موارد المؤسسات",

    "الإدارة المالية",
    "إدارة سلاسل الإمداد",

    "إدارة الأصول",
    "إدارة الأساطيل",

    "برمجيات الموارد البشرية",
    "منصات التعلم الإلكتروني",

    "التجارة الإلكترونية",
    "تطبيقات الجوال",

    "إدارة المحتوى",
    "إدارة المستندات",

    "إدارة علاقات العملاء",
    "التسويق والإعلان",

    "بوابات الويب",
    "تحليلات البيانات",
  ],

  footerCopyright: "© 2026 كيرنكور. جميع الحقوق محفوظة.",
  footerPrivacy: "سياسة الخصوصية",
  footerTerms: "شروط الاستخدام",
};

export const translations: Record<Lang, Translations> = { en, ar };
