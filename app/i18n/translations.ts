export type Locale = "en" | "ar";

export interface Translations {
  dir: "ltr" | "rtl";
  nav: {
    services: string;
    about: string;
    process: string;
    contact: string;
    faq: string;
    quote: string;
    menuLabel: string;
    skipToContent: string;
  };
  hero: {
    headingPre: string;
    headingHighlight: string;
    headingPost: string;
    sub: string;
    cta1: string;
    cta2: string;
    features: Array<{ title: string; desc: string }>;
  };
  services: {
    eyebrow: string;
    headingPre: string;
    headingH1: string;
    headingMid: string;
    headingH2: string;
    sub: string;
    cta: string;
    items: Array<{ title: string; desc: string; branches: string[] }>;
  };
  about: {
    eyebrow: string;
    headingPre: string;
    headingHighlight: string;
    headingPost: string;
    p1: string;
    quote: string;
    p2: string;
    cta: string;
    badge: string;
  };
  why: {
    eyebrow: string;
    headingPre: string;
    headingHighlight: string;
    items: Array<{ title: string; desc: string }>;
    cardTitle: string;
    cardDesc: string;
  };
  process: {
    eyebrow: string;
    headingPre: string;
    headingH1: string;
    headingMid: string;
    headingH2: string;
    sub: string;
    steps: Array<{ title: string; desc: string }>;
  };
  contact: {
    eyebrow: string;
    headingPre: string;
    headingHighlight: string;
    headingPost: string;
    sub: string;
    cardTitles: [string, string, string];
    socialTitle: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    serviceLabel: string;
    servicePlaceholder: string;
    serviceOptions: Array<{ value: string; label: string }>;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    whatsappConfirm: string;
    validationRequired: string;
    validationEmail: string;
    validationPhone: string;
    validationEmailOrMessage: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    sub: string;
    items: Array<{ q: string; a: string }>;
  };
  footer: {
    about: string;
    servicesLabel: string;
    companyLabel: string;
    companyLinks: Array<{ label: string; href: string }>;
    copyright: string;
    tagline: string;
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    dir: "ltr",
    nav: {
      services: "Services",
      about: "About",
      process: "Process",
      contact: "Contact",
      faq: "FAQ",
      quote: "Get a Quote",
      menuLabel: "Menu",
      skipToContent: "Skip to main content",
    },
    hero: {
      headingPre: "Complete",
      headingHighlight: "Water & Air",
      headingPost: "Solutions for Your Home",
      sub: "Water filtration and pools, water heating, renewable solar, and air conditioning. Designed, installed, and maintained by certified experts, all year round.",
      cta1: "Get a Free Quote",
      cta2: "Explore Services",
      features: [
        {
          title: "Certified Technicians",
          desc: "Trained, licensed, and reliable.",
        },
        { title: "Energy-Efficient", desc: "Systems that lower your bills." },
        { title: "Warranty Backed", desc: "Peace of mind, guaranteed." },
        {
          title: "Fast Local Service",
          desc: "Quick response when you need it.",
        },
      ],
    },
    services: {
      eyebrow: "What We Do",
      headingPre: "Four Areas of",
      headingH1: "Expertise",
      headingMid: ", One",
      headingH2: "Team",
      sub: "Water filtration and pools, water heating, renewable solar, and air conditioning. Everything your home or business needs, under one roof.",
      cta: "See All Services",
      items: [
        {
          title: "Water Filtration & Pools",
          desc: "Pure, healthy water at home and sparkling pools, designed, equipped, and installed.",
          branches: [
            "Home Water Filtration",
            "Pool Filtration",
            "Pool Construction & Setup",
            "Pool Equipment",
          ],
        },
        {
          title: "Water Heating & Home Water Systems",
          desc: "Dependable hot water and complete home water systems, built to last.",
          branches: [
            "Water Heaters",
            "Heat Pumps",
            "Solar Water Heating",
            "Whole-Home Systems",
          ],
        },
        {
          title: "Renewable Solar Systems",
          desc: "Cut your energy bills with clean solar power for homes, hotels, and industry.",
          branches: ["Residential Solar", "Hotel Systems", "Industrial Solar"],
        },
        {
          title: "Air Conditioning",
          desc: "Year-round comfort with expert AC installation and maintenance for every system.",
          branches: [
            "Split Units",
            "Central AC",
            "Installation",
            "Maintenance & Servicing",
          ],
        },
      ],
    },
    about: {
      eyebrow: "About BlueLine",
      headingPre: "Discover More,",
      headingHighlight: "Stress Less",
      headingPost: "with BlueLine",
      p1: "At BlueLine, we deliver water and air comfort to homes and businesses across Jordan through four core areas of expertise: water filtration and pools, water heating systems, renewable solar power, and air conditioning, each designed, installed, and maintained by our certified team.",
      quote:
        "“We don’t just install systems. We deliver comfort, efficiency, and water you can trust.”",
      p2: "Our certified team combines quality equipment with dependable after-sales support, so every solution is built to last.",
      cta: "Learn More",
      badge: "Years of Trust",
    },
    why: {
      eyebrow: "Why Choose Us",
      headingPre: "Trusted Water & Air",
      headingHighlight: "Experts",
      items: [
        {
          title: "Certified Expert Team",
          desc: "Licensed professionals who know every system inside out.",
        },
        {
          title: "Energy-Saving Solutions",
          desc: "Efficient systems designed to reduce your running costs.",
        },
        {
          title: "Reliable After-Sales Support",
          desc: "We’re here long after the installation is done.",
        },
        {
          title: "Quality Equipment",
          desc: "Only trusted brands and durable components.",
        },
        {
          title: "Tailored to Your Property",
          desc: "Custom solutions for homes and businesses alike.",
        },
      ],
      cardTitle: "Comfort, Delivered.",
      cardDesc:
        "Trusted by homeowners and businesses for water & air solutions that simply work.",
    },
    process: {
      eyebrow: "How It Works",
      headingPre: "Simple From",
      headingH1: "Start",
      headingMid: " to ",
      headingH2: "Finish",
      sub: "Three easy steps to comfort. No stress, no surprises.",
      steps: [
        {
          title: "Free Consultation",
          desc: "We assess your needs and recommend the right water and air solution for your space.",
        },
        {
          title: "Professional Installation",
          desc: "Our certified team installs your system cleanly, safely, and on schedule.",
        },
        {
          title: "Ongoing Support",
          desc: "Enjoy reliable maintenance and after-sales care that keeps everything running.",
        },
      ],
    },
    contact: {
      eyebrow: "Get In Touch",
      headingPre: "Let’s Bring",
      headingHighlight: "Comfort",
      headingPost: "to Your Space",
      sub: "Tell us what you need and our team will get back to you with a tailored quote.",
      cardTitles: ["Office Address", "Email Us", "Call Us"],
      socialTitle: "Follow Us",
      formTitle: "Request a Quote",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      serviceLabel: "Service Needed",
      servicePlaceholder: "Select a service",
      serviceOptions: [
        { value: "water-heating", label: "Water Heating" },
        { value: "air-conditioning", label: "Air Conditioning" },
        { value: "pool-heating", label: "Pool Heating" },
        { value: "water-filtration", label: "Water Filtration" },
        { value: "other", label: "Other" },
      ],
      messageLabel: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email (optional)",
      phonePlaceholder: "Your phone number",
      messagePlaceholder:
        "Tell us about your project… (optional if email provided)",
      submit: "Send via WhatsApp",
      whatsappConfirm: "Opening WhatsApp. Just press send to reach us.",
      validationRequired: "This field is required",
      validationEmail: "Please enter a valid email address",
      validationPhone: "Please enter a valid phone number",
      validationEmailOrMessage:
        "Please provide your email or a message so we can reach you",
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Common Questions",
      sub: "Everything you need to know before getting in touch.",
      items: [
        {
          q: "Which areas do you serve?",
          a: "We're based in Amman and provide installation and service across all of Jordan.",
        },
        {
          q: "What services do you offer?",
          a: "We cover four core areas: water filtration and pools (home filtration, pool filtration, pool construction, and pool equipment); water heating and home water systems (water heaters, heat pumps, solar water heating, and whole-home systems); renewable solar systems (residential, hotel, and industrial); and air conditioning (split units, central AC, installation, and maintenance).",
        },
        {
          q: "Do you handle maintenance as well as installation?",
          a: "Yes, we service and maintain all types of air conditioning units and water systems, including ones we didn't originally install.",
        },
        {
          q: "How do I get a quote?",
          a: "Fill in the 'Request a Quote' form on this page, or message us directly on WhatsApp for a fast reply.",
        },
        {
          q: "Are your drinking water filters safe for everyday use?",
          a: "Yes, our filtration systems are designed to deliver clean, safe drinking water for daily home use.",
        },
        {
          q: "How long does solar water heater installation take?",
          a: "Most residential installations are completed in a single day, depending on your roof setup and system size.",
        },
        {
          q: "When are you available?",
          a: "We're available any time. Reach out whenever you need us and we'll arrange a visit.",
        },
      ],
    },
    footer: {
      about:
        "Complete water and air comfort solutions: heating, cooling, pools, and pure water, delivered by a team you can trust.",
      servicesLabel: "Services",
      companyLabel: "Company",
      companyLinks: [
        { label: "About Us", href: "#about" },
        { label: "How It Works", href: "#process" },
        { label: "Contact", href: "#contact" },
        { label: "Get a Quote", href: "#contact" },
      ],
      copyright: "All rights reserved.",
      tagline: "Water & Air Comfort Solutions",
    },
  },

  ar: {
    dir: "rtl",
    nav: {
      services: "خدماتنا",
      about: "من نحن",
      process: "كيف نعمل",
      contact: "تواصل معنا",
      faq: "الأسئلة الشائعة",
      quote: "احصل على عرض",
      menuLabel: "القائمة",
      skipToContent: "تخطَّ إلى المحتوى الرئيسي",
    },
    hero: {
      headingPre: "حلول متكاملة",
      headingHighlight: "للمياه والهواء",
      headingPost: "لمنزلك",
      sub: "ترشيح المياه والمسابح، وتسخين المياه، والطاقة الشمسية المتجددة، والتكييف. تصميم وتنفيذ وصيانة على يد خبراء معتمدين تثق بهم، طوال العام.",
      cta1: "احصل على عرض مجاني",
      cta2: "استكشف خدماتنا",
      features: [
        { title: "فنيون معتمدون", desc: "مدربون، مرخصون، وموثوقون." },
        { title: "كفاءة طاقة عالية", desc: "أنظمة تُقلل فواتيرك." },
        { title: "ضمان شامل", desc: "راحة البال، مضمونة." },
        { title: "خدمة محلية سريعة", desc: "استجابة فورية عند الحاجة." },
      ],
    },
    services: {
      eyebrow: "ما نقدمه",
      headingPre: "أربعة مجالات",
      headingH1: "تخصص",
      headingMid: "، فريق ",
      headingH2: "واحد",
      sub: "ترشيح المياه والمسابح، وتسخين المياه، والطاقة الشمسية المتجددة، والتكييف. كل ما يحتاجه منزلك أو مشروعك في مكان واحد.",
      cta: "اكتشف كل خدماتنا",
      items: [
        {
          title: "ترشيح المياه والمسابح",
          desc: "مياه نقية وصحية في المنزل ومسابح لامعة، مصممة ومجهزة ومنفذة.",
          branches: [
            "ترشيح منزلي",
            "ترشيح المسبح",
            "إنشاء وتجهيز المسبح",
            "معدات المسبح",
          ],
        },
        {
          title: "تسخين المياه والأنظمة المنزلية",
          desc: "مياه ساخنة موثوقة وأنظمة منزلية متكاملة للمياه، تدوم طويلاً.",
          branches: [
            "سخانات المياه",
            "مضخات حرارية",
            "تسخين شمسي",
            "أنظمة منزلية متكاملة",
          ],
        },
        {
          title: "الأنظمة الشمسية المتجددة",
          desc: "خفّض فواتيرك بالطاقة الشمسية النظيفة للمنازل والفنادق والصناعة.",
          branches: ["للمنازل", "للفنادق", "للأعمال والصناعة"],
        },
        {
          title: "تكييف الهواء",
          desc: "راحة على مدار العام مع تركيب وصيانة احترافية لجميع أنظمة التكييف.",
          branches: ["وحدات سبليت", "مركزي", "تركيب", "صيانة وخدمة"],
        },
      ],
    },
    about: {
      eyebrow: "عن بلولاين",
      headingPre: "اكتشف أكثر،",
      headingHighlight: "اهتم أقل",
      headingPost: "مع بلولاين",
      p1: "في بلولاين، نوفر راحة المياه والهواء للمنازل والمنشآت في الأردن عبر أربعة مجالات تخصص: ترشيح المياه والمسابح، وأنظمة تسخين المياه، والطاقة الشمسية المتجددة، والتكييف، جميعها تُصمم وتُنفذ وتُصان على يد فريقنا المعتمد.",
      quote:
        "«لا نقوم فقط بتركيب الأنظمة. نحن نوفر الراحة والكفاءة والمياه التي تثق بها.»",
      p2: "فريقنا المعتمد يجمع بين المعدات عالية الجودة ودعم ما بعد البيع الموثوق، لضمان حل يدوم.",
      cta: "اعرف أكثر",
      badge: "سنوات من الثقة",
    },
    why: {
      eyebrow: "لماذا تختارنا",
      headingPre: "خبراء المياه والهواء",
      headingHighlight: "الموثوقون",
      items: [
        {
          title: "فريق خبراء معتمد",
          desc: "متخصصون مرخصون يتقنون كل نظام من الداخل والخارج.",
        },
        {
          title: "حلول موفرة للطاقة",
          desc: "أنظمة فعّالة مصممة لتقليل تكاليف التشغيل.",
        },
        {
          title: "دعم ما بعد البيع الموثوق",
          desc: "نحن معك لفترة طويلة بعد انتهاء التركيب.",
        },
        {
          title: "معدات عالية الجودة",
          desc: "نستخدم فقط الماركات الموثوقة والمكونات المتينة.",
        },
        {
          title: "حلول مخصصة لعقارك",
          desc: "حلول مخصصة للمنازل والمشاريع على حد سواء.",
        },
      ],
      cardTitle: "الراحة، مُسلَّمة.",
      cardDesc:
        "يثق بنا أصحاب المنازل والشركات في حلول المياه والهواء التي تعمل ببساطة.",
    },
    process: {
      eyebrow: "كيف نعمل",
      headingPre: "بسيط من",
      headingH1: "البداية",
      headingMid: " إلى ",
      headingH2: "النهاية",
      sub: "ثلاث خطوات سهلة للراحة. بلا توتر، بلا مفاجآت.",
      steps: [
        {
          title: "استشارة مجانية",
          desc: "نقيّم احتياجاتك ونوصي بحل المياه والهواء المناسب لمكانك.",
        },
        {
          title: "تركيب احترافي",
          desc: "فريقنا المعتمد ينفذ التركيب بنظافة وأمان وفي الموعد المحدد.",
        },
        {
          title: "دعم مستمر",
          desc: "استمتع بصيانة موثوقة وخدمة ما بعد البيع التي تضمن استمرارية التشغيل.",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      headingPre: "لنجلب",
      headingHighlight: "الراحة",
      headingPost: "إلى مكانك",
      sub: "أخبرنا بما تحتاجه وسيتواصل معك فريقنا بعرض مخصص.",
      cardTitles: ["عنوان المكتب", "راسلنا", "اتصل بنا"],
      socialTitle: "تابعنا",
      formTitle: "اطلب عرض سعر",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "رقم الهاتف",
      serviceLabel: "الخدمة المطلوبة",
      servicePlaceholder: "اختر الخدمة",
      serviceOptions: [
        { value: "water-heating", label: "تسخين المياه" },
        { value: "air-conditioning", label: "تكييف الهواء" },
        { value: "pool-heating", label: "تدفئة المسابح" },
        { value: "water-filtration", label: "ترشيح المياه" },
        { value: "other", label: "أخرى" },
      ],
      messageLabel: "رسالتك",
      namePlaceholder: "اسمك",
      emailPlaceholder: "بريدك الإلكتروني (اختياري)",
      phonePlaceholder: "رقم هاتفك",
      messagePlaceholder:
        "أخبرنا عن مشروعك… (اختياري إذا أدخلت بريدك الإلكتروني)",
      submit: "إرسال عبر واتساب",
      whatsappConfirm: "يتم فتح واتساب. اضغط إرسال للتواصل معنا.",
      validationRequired: "هذا الحقل مطلوب",
      validationEmail: "يرجى إدخال بريد إلكتروني صحيح",
      validationPhone: "يرجى إدخال رقم هاتف صحيح",
      validationEmailOrMessage:
        "يرجى إدخال بريدك الإلكتروني أو رسالة حتى نتمكن من التواصل معك",
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      heading: "أسئلة شائعة",
      sub: "كل ما تحتاج معرفته قبل التواصل معنا.",
      items: [
        {
          q: "ما المناطق التي تخدمونها؟",
          a: "مقرنا في عمّان ونقدم خدمات التركيب والصيانة في جميع أنحاء الأردن.",
        },
        {
          q: "ما الخدمات التي تقدمونها؟",
          a: "نغطي أربعة مجالات رئيسية: ترشيح المياه والمسابح (الترشيح المنزلي، وترشيح المسبح، وإنشاء المسابح ومعداتها)؛ وتسخين المياه والأنظمة المنزلية (سخانات المياه، والمضخات الحرارية، والتسخين الشمسي، والأنظمة المتكاملة)؛ والأنظمة الشمسية المتجددة (للمنازل والفنادق والصناعة)؛ وتكييف الهواء (وحدات سبليت، ومركزي، والتركيب والصيانة).",
        },
        {
          q: "هل تقدمون خدمة الصيانة، لا التركيب فحسب؟",
          a: "نعم، نقوم بصيانة وخدمة جميع أنواع أجهزة التكييف وأنظمة المياه، بما في ذلك الأجهزة التي لم نركّبها أصلاً.",
        },
        {
          q: "كيف أحصل على عرض سعر؟",
          a: "املأ نموذج «اطلب عرض سعر» في هذه الصفحة، أو راسلنا مباشرةً عبر واتساب للحصول على ردٍّ سريع.",
        },
        {
          q: "هل مرشحات مياه الشرب لديكم آمنة للاستخدام اليومي؟",
          a: "نعم، أنظمة الترشيح لدينا مصممة لتوفير مياه شرب نظيفة وآمنة للاستخدام المنزلي اليومي.",
        },
        {
          q: "كم يستغرق تركيب سخان المياه الشمسي؟",
          a: "تُنجز معظم عمليات التركيب في المنازل السكنية خلال يوم واحد، وذلك حسب إعداد السطح وحجم النظام.",
        },
        {
          q: "متى تتوفر لديكم الخدمة؟",
          a: "نحن متاحون في أي وقت، تواصل معنا متى احتجت ذلك وسنرتب لزيارتك.",
        },
      ],
    },
    footer: {
      about:
        "حلول متكاملة لراحة المياه والهواء: تدفئة، تبريد، مسابح، ومياه نقية، على يد فريق تثق به.",
      servicesLabel: "خدماتنا",
      companyLabel: "الشركة",
      companyLinks: [
        { label: "من نحن", href: "#about" },
        { label: "كيف نعمل", href: "#process" },
        { label: "تواصل معنا", href: "#contact" },
        { label: "احصل على عرض", href: "#contact" },
      ],
      copyright: "جميع الحقوق محفوظة.",
      tagline: "حلول راحة المياه والهواء",
    },
  },
};
