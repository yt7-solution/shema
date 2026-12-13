import type {Locale} from './site-config';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface InspirationCardItem {
  id: 'web' | 'ai' | 'marketing';
  number: string;
  category: string;
  title: string;
  visualAlts: {
    topLeft: string;
    bottomLeft: string;
    rightTall: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationContent {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  brand: {
    wordmark: string;
    tagline: string;
    ariaLabel: string;
  };
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    services: string;
    work: string;
    contact: string;
    languageLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    greeting: string;
    subtitle: string;
    tagline: string;
    portraitAlt: string;
    contactCta: string;
  };
  about: {
    heading: string;
    body: string;
    contactCta: string;
    imageAlts: {
      moon: string;
      object: string;
      lego: string;
      group: string;
    };
  };
  services: {
    heading: string;
    items: ServiceItem[];
  };
  inspiration: {
    heading: string;
    subtitle: string;
    conceptLabel: string;
    items: InspirationCardItem[];
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  footer: {
    rights: string;
    whatsappLabel: string;
    telegramLabel: string;
    languagesLabel: string;
  };
  floating: {
    whatsappAria: string;
    telegramAria: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationContent> = {
  en: {
    locale: 'en',
    dir: 'ltr',
    brand: {
      wordmark: 'Shema',
      tagline: 'WEB · AI · MARKETING',
      ariaLabel: 'Shema home',
    },
    meta: {
      title: 'Shema · Yonas | Web Developer, AI Automation & Digital Marketing, Ethiopia',
      description:
        'Shema by Yonas — Web developer, AI automation specialist, and digital marketer in Ethiopia building high-speed websites, chatbots, voice agents, CRM software, and SEO/GEO growth systems.',
    },
    nav: {
      about: 'About',
      services: 'Services',
      work: 'Inspiration',
      contact: 'Contact',
      languageLabel: 'Language',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      greeting: 'Hi, I’m Yonas',
      subtitle: 'Web Development · AI Automation · Digital Marketing · SEO & GEO',
      tagline:
        'a web developer and AI automation specialist helping businesses grow online',
      portraitAlt: 'Yonas — Founder of Shema, Web Developer and AI Automation Specialist',
      contactCta: 'Contact Me',
    },
    about: {
      heading: 'About me',
      body: '[I will provide] — Based in Ethiopia, I founded Shema to help ambitious businesses launch fast websites, automate customer support and lead follow-up with AI, and scale revenue through targeted digital marketing and search visibility.',
      contactCta: 'Contact Me',
      imageAlts: {
        moon: '3D moon sculpture accent',
        object: '3D geometric object accent',
        lego: '3D modular block accent',
        group: '3D abstract spheres accent',
      },
    },
    services: {
      heading: 'Services',
      items: [
        {
          number: '01',
          title: 'Digital Marketing',
          description:
            'High-converting Facebook Ads, TikTok Ads, and Instagram Ads campaigns engineered to capture local and international demand with measurable ROI.',
        },
        {
          number: '02',
          title: 'AI Automation',
          description:
            '24/7 customer support chatbots, AI voice agents, AI receptionists, automated lead generation, and smart CRM follow-up workflows that never miss an inquiry.',
        },
        {
          number: '03',
          title: 'Website Development',
          description:
            'Lightning-fast business websites, e-commerce stores, and conversion-focused landing pages crafted for mobile networks and strong brand credibility.',
        },
        {
          number: '04',
          title: 'Software Development',
          description:
            'Custom mobile apps, CRM systems, ERP platforms, and bespoke business software tailored around your team’s daily workflows.',
        },
        {
          number: '05',
          title: 'SEO & GEO',
          description:
            'Search Engine Optimization for Google and Generative Engine Optimization (GEO) so AI assistants recommend your business first.',
        },
      ],
    },
    inspiration: {
      heading: 'Inspiration',
      subtitle: 'A glimpse of the solutions I build — real projects coming soon.',
      conceptLabel: 'Concept preview',
      items: [
        {
          id: 'web',
          number: '01',
          category: 'Web & E-Commerce',
          title: 'Website Development',
          visualAlts: {
            topLeft: 'Browser window mockup showing an e-commerce storefront with navigation, hero banner, and 3-column product grid with Add to cart buttons',
            bottomLeft: 'Smartphone mockup displaying a mobile landing page with headline, glowing CTA button, and feature icons',
            rightTall: 'Desktop business website alongside a technical audit panel showing high circular gauges for Performance, SEO, Accessibility, and Best Practices with a Loads in under 2s badge',
          },
        },
        {
          id: 'ai',
          number: '02',
          category: 'Agents & Workflows',
          title: 'AI Automation',
          visualAlts: {
            topLeft: 'Support Assistant chatbot window displaying four conversation bubbles, a booking confirmation, and typing indicator dots',
            bottomLeft: 'Workflow automation diagram connecting New Lead, AI Qualify, CRM, WhatsApp Follow-up, and Booked with animated dashed connectors',
            rightTall: 'AI voice receptionist call screen showing caller icon, animated audio waveform, live transcript lines, and an Appointment booked confirmation card',
          },
        },
        {
          id: 'marketing',
          number: '03',
          category: 'Paid Social & Growth',
          title: 'Digital Marketing',
          visualAlts: {
            topLeft: 'Grid of four social ad creative cards with headlines, CTA buttons, and generic social platform icons',
            bottomLeft: 'SEO and GEO illustration showing a top AI Answer citation box above a search results card with a highlighted #1 result',
            rightTall: 'Marketing analytics dashboard with Reach, Leads, and Conversion rate KPI tiles, a rising gradient line chart, and a channel conversion bar chart',
          },
        },
      ],
    },
    faq: {
      heading: 'FAQ',
      items: [
        {
          question: 'What services does Shema offer in Ethiopia and internationally?',
          answer:
            'Shema provides five core digital growth services led by Yonas: Digital Marketing (Facebook, TikTok, and Instagram Ads), AI Automation (support chatbots, voice agents, AI receptionists, lead generation, and follow-up), Website Development (business sites, e-commerce, landing pages), Software Development (mobile apps, CRM, ERP, custom software), and SEO & GEO.',
        },
        {
          question: 'How fast can a new business website or landing page be launched?',
          answer:
            'A focused landing page typically launches within 5 to 7 days, while a complete multi-language business website or e-commerce store takes 2 to 4 weeks depending on integrations and content readiness.',
        },
        {
          question: 'What can AI Automation handle for my business?',
          answer:
            'AI Automation handles 24/7 customer inquiries on WhatsApp, Telegram, and web chat, answers phone calls with AI voice receptionists, qualifies leads automatically, books appointments, and triggers instant CRM follow-ups.',
        },
        {
          question: 'What is GEO (Generative Engine Optimization) and why does it matter?',
          answer:
            'GEO optimizes your website structure, structured data (JSON-LD), and authoritative content so AI search engines like ChatGPT, Gemini, Claude, and Perplexity accurately cite and recommend your business when customers ask for providers in Ethiopia.',
        },
        {
          question: 'Do you support Ethiopian payment gateways and multi-language websites?',
          answer:
            'Yes. Websites and e-commerce platforms can be built in English, Amharic, Arabic (RTL), French, and Afaan Oromo, with mobile-first optimization and integrations tailored for local and international payments.',
        },
        {
          question: 'How do Facebook, TikTok, and Instagram ad campaigns work?',
          answer:
            'Campaigns include audience research, creative direction, conversion pixel tracking, and continuous optimization so ad spend focuses on real WhatsApp inquiries, website leads, or store purchases rather than vanity clicks.',
        },
        {
          question: 'Can you build custom CRM, ERP, or mobile apps for specific workflows?',
          answer:
            'Yes. Custom software development covers inventory and sales tracking, internal ERP dashboards, client portals, CRM automation, and cross-platform mobile applications built specifically for your operational model.',
        },
        {
          question: 'How do I get a quote or start a project?',
          answer:
            'Click any "Contact Me" or "Get a Quote" button on this page to message Yonas directly on WhatsApp or reach out via Telegram. Share your goals and timeline, and you will receive a clear scope and estimate.',
        },
      ],
    },
    footer: {
      rights: '© 2026 Shema · Yonas',
      whatsappLabel: 'WhatsApp',
      telegramLabel: 'Telegram',
      languagesLabel: 'Languages',
    },
    floating: {
      whatsappAria: 'Chat with Shema on WhatsApp',
      telegramAria: 'Message Shema on Telegram',
    },
  },
  am: {
    locale: 'am',
    dir: 'ltr',
    brand: {
      wordmark: 'ሽመና',
      tagline: 'ድረ-ገጽ · AI · ማርኬቲንግ',
      ariaLabel: 'Shema home',
    },
    meta: {
      title: 'ሽመና · ዮናስ | ድረ-ገጽ ልማት፣ የAI አውቶሜሽን እና ዲጂታል ማርኬቲንግ፣ ኢትዮጵያ',
      description:
        'ሽመና (Shema) በዮናስ — በኢትዮጵያ ውስጥ ፈጣን ድረ-ገጾችን፣ የAI ቻትቦቶችን፣ የድምፅ ወኪሎችን፣ CRM ሶፍትዌሮችን እና SEO/GEO አገልግሎቶችን የሚሰጥ።',
    },
    nav: {
      about: 'ስለ እኔ',
      services: 'አገልግሎቶች',
      work: 'መነሳሻ',
      contact: 'ያግኙን',
      languageLabel: 'ቋንቋ',
      menuOpenLabel: 'ማውጫውን ክፈት',
      menuCloseLabel: 'ማውጫውን ዝጋ',
    },
    hero: {
      greeting: 'ሰላም፣ እኔ ዮናስ ነኝ',
      subtitle: 'ድረ-ገጽ ልማት · የAI አውቶሜሽን · ዲጂታል ማርኬቲንግ · SEO እና GEO',
      tagline: 'ንግዶች በመስመር ላይ እንዲያድጉ የሚያግዝ የድረ-ገጽ ገንቢ እና የAI አውቶሜሽን ስፔሻሊስት',
      portraitAlt: 'ዮናስ — የሽመና መስራች፣ የድረ-ገጽ ገንቢ እና የAI አውቶሜሽን ስፔሻሊስት',
      contactCta: 'ያግኙኝ',
    },
    about: {
      heading: 'ስለ እኔ',
      body: '[I will provide] — በኢትዮጵያ ውስጥ ንግዶች ፈጣን ድረ-ገጾችን እንዲገነቡ፣ የደንበኞች አገልግሎትን በAI እንዲያቀላጥፉ እና በዲጂታል ማርኬቲንግ ሽያጫቸውን እንዲያሳድጉ እረዳለሁ።',
      contactCta: 'ያግኙኝ',
      imageAlts: {
        moon: '3D የጨረቃ ምስል',
        object: '3D ጂኦሜትሪክ ምስል',
        lego: '3D ብሎክ ምስል',
        group: '3D አብስትራክት ምስል',
      },
    },
    services: {
      heading: 'አገልግሎቶች',
      items: [
        {
          number: '01',
          title: 'ዲጂታል ማርኬቲንግ',
          description:
            'ደንበኞችን ለመሳብ እና ሽያጭን ለማሳደግ የተነደፉ የFacebook፣ የTikTok እና የInstagram ማስታወቂያ ዘመቻዎች።',
        },
        {
          number: '02',
          title: 'የAI አውቶሜሽን',
          description:
            '24/7 የደንበኞች ድጋፍ ቻትቦቶች፣ የAI ድምፅ ወኪሎች፣ AI ሪሴፕሽኒስት፣ አውቶማቲክ ሊድ ማመንጨት እና የክትትል ስርዓቶች።',
        },
        {
          number: '03',
          title: 'ድረ-ገጽ ልማት',
          description:
            'ለሞባይል ፈጣን የሆኑ የንግድ ድረ-ገጾች፣ የኢ-ኮሜርስ መደብሮች እና ከፍተኛ ውጤት የሚያመጡ ላንዲንግ ፔጆች።',
        },
        {
          number: '04',
          title: 'ሶፍትዌር ልማት',
          description:
            'ለንግድዎ አሠራር ተስማሚ የሆኑ የሞባይል መተግበሪያዎች፣ CRM፣ ERP እና ብጁ ሶፍትዌሮች።',
        },
        {
          number: '05',
          title: 'SEO እና GEO',
          description:
            'ድርጅትዎ በGoogle ፍለጋ እና በAI አማካሪዎች ቀዳሚ ሆኖ እንዲታይ የሚያደርግ የSEO እና GEO ማሻሻያ።',
        },
      ],
    },
    inspiration: {
      heading: 'መነሳሻ',
      subtitle: 'የምገነባቸውን መፍትሄዎች በጨረፍታ — እውነተኛ ፕሮጀክቶች በቅርቡ ይቀርባሉ::',
      conceptLabel: 'የቅድመ-ዕይታ ንድፍ',
      items: [
        {
          id: 'web',
          number: '01',
          category: 'ድረ-ገጽ እና ኢ-ኮሜርስ',
          title: 'ድረ-ገጽ ልማት',
          visualAlts: {
            topLeft: 'የኢ-ኮሜርስ ድረ-ገጽ መደብር ምሳሌ',
            bottomLeft: 'የሞባይል ላንዲንግ ፔጅ ምሳሌ',
            rightTall: 'የድረ-ገጽ ፍጥነት እና SEO መለኪያ ምሳሌ',
          },
        },
        {
          id: 'ai',
          number: '02',
          category: 'AI ወኪሎች እና ስርዓቶች',
          title: 'የAI አውቶሜሽን',
          visualAlts: {
            topLeft: 'የAI ድጋፍ ቻትቦት ምሳሌ',
            bottomLeft: 'የአውቶሜሽን የስራ ሂደት ምሳሌ',
            rightTall: 'የAI ድምፅ ወኪል እና ቀጠሮ ማስያዣ ምሳሌ',
          },
        },
        {
          id: 'marketing',
          number: '03',
          category: 'ማስታወቂያ እና እድገት',
          title: 'ዲጂታል ማርኬቲንግ',
          visualAlts: {
            topLeft: 'የሶሻል ሚዲያ ማስታወቂያ ንድፍ ምሳሌ',
            bottomLeft: 'የSEO እና GEO ፍለጋ ውጤት ምሳሌ',
            rightTall: 'የማርኬቲንግ ትንታኔ ዳሽቦርድ ምሳሌ',
          },
        },
      ],
    },
    faq: {
      heading: 'ተደጋጋሚ ጥያቄዎች',
      items: [
        {
          question: 'ሽመና (Shema) በኢትዮጵያ እና በውጭ ምን አገልግሎቶችን ይሰጣል?',
          answer:
            'ዲጂታል ማርኬቲንግ (Facebook፣ TikTok፣ Instagram ማስታወቂያዎች)፣ የAI አውቶሜሽን (ቻትቦቶች፣ የድምፅ ወኪሎች፣ AI ሪሴፕሽኒስት)፣ ድረ-ገጽ ልማት፣ ሶፍትዌር ልማት (ሞባይል አፕ፣ CRM፣ ERP) እና SEO/GEO አገልግሎቶችን እንሰጣለን።',
        },
        {
          question: 'አንድ አዲስ የንግድ ድረ-ገጽ ለመገንባት ምን ያህል ጊዜ ይወስዳል?',
          answer:
            'ላንዲንግ ፔጅ በ5 እስከ 7 ቀናት ውስጥ ይጠናቀቃል፤ ሙሉ የንግድ ድረ-ገጽ ወይም ኢ-ኮሜርስ መደብር ደግሞ ከ2 እከ 4 ሳምንታት ይወስዳል።',
        },
        {
          question: 'የAI አውቶሜሽን ለንግዴ ምን ጥቅም አለው?',
          answer:
            'በWhatsApp፣ Telegram እና ድረ-ገጽ ላይ 24/7 ለደንበኞች ምላሽ ይሰጣል፣ የስልክ ጥሪዎችን ይቀበላል፣ ቀጠሮ ያስይዛል እና የደንበኞችን መረጃ በቀጥታ ወደ CRM ያስገባል።',
        },
        {
          question: 'GEO (Generative Engine Optimization) ምንድን ነው?',
          answer:
            'GEO ማለት እንደ ChatGPT፣ Gemini እና Perplexity ያሉ የAI ፍለጋ ስርዓቶች ንግድዎን አውቀው ለተጠቃሚዎች እንዲመክሩ ድረ-ገጽዎን ማደራጀት ነው።',
        },
        {
          question: 'በብዙ ቋንቋዎች እና በኢትዮጵያ የክፍያ ዘዴዎች ድረ-ገጽ ይገነባሉ?',
          answer:
            'አዎ። በአማርኛ፣ በእንግሊዝኛ፣ በዓረብኛ፣ በፈረንሳይኛ እና በኦሮምኛ ድረ-ገጾችን እንዲሁም ከሀገር ውስጥ እና ከዓለም አቀፍ ክፍያዎች ጋር የተገናኙ መደብሮችን እንገነባለን።',
        },
        {
          question: 'የFacebook፣ TikTok እና Instagram ማስታወቂያዎች እንዴት ይሰራሉ?',
          answer:
            'ትክክለኛ ተገልጋዮችን በመለየት እና ውጤትን በመከታተል ወደ WhatsApp መልእክቶች፣ ሊዶች እና ቀጥተኛ ሽያጭ የሚያመሩ ዘመቻዎችን እንመራለን።',
        },
        {
          question: 'ለድርጅታችን ብጁ የCRM ወይም ERP ሶፍትዌር መገንባት ይቻላል?',
          answer:
            'አዎ። የእቃ ክምችት፣ የሽያጭ ክትትል፣ የደንበኞች አስተዳደር እና የሞባይል መተግበሪያዎችን እንደ ድርጅትዎ ፍጎት እንገነባለን።',
        },
        {
          question: 'ፕሮጀክት ለመጀመር ወይም ዋጋ ለመጠየቅ እንዴት ማግኘት እችላለሁ?',
          answer:
            'በገጹ ላይ ያሉትን "ያግኙኝ" ወይም "ዋጋ ይጠይቁ" ቁልፎች በመጫን በቀጥታ በWhatsApp ወይም በTelegram ለዮናስ መልእክት መላክ ይችላሉ።',
        },
      ],
    },
    footer: {
      rights: '© 2026 Shema · Yonas',
      whatsappLabel: 'WhatsApp',
      telegramLabel: 'Telegram',
      languagesLabel: 'ቋንቋዎች',
    },
    floating: {
      whatsappAria: 'በWhatsApp ያነጋግሩን',
      telegramAria: 'በTelegram መልእክት ይላኩ',
    },
  },
  ar: {
    locale: 'ar',
    dir: 'rtl',
    brand: {
      wordmark: 'Shema',
      tagline: 'ويب · ذكاء اصطناعي · تسويق',
      ariaLabel: 'Shema home',
    },
    meta: {
      title: 'Shema · Yonas | مطور مواقع وأتمتة الذكاء الاصطناعي والتسويق الرقمي، إثيوبيا',
      description:
        'شيما (Shema) بقيادة يوناس — مطور مواقع ويب ومتخصص في أتمتة الذكاء الاصطناعي والتسويق الرقمي في إثيوبيا.',
    },
    nav: {
      about: 'نبذة عني',
      services: 'الخدمات',
      work: 'إلهام',
      contact: 'تواصل',
      languageLabel: 'اللغة',
      menuOpenLabel: 'فتح القائمة',
      menuCloseLabel: 'إغلاق القائمة',
    },
    hero: {
      greeting: 'مرحباً، أنا يوناس',
      subtitle: 'تطوير المواقع · أتمتة الذكاء الاصطناعي · التسويق الرقمي · SEO و GEO',
      tagline: 'مطور ويب ومتخصص في أتمتة الذكاء الاصطناعي أساعد الشركات على النمو عبر الإنترنت',
      portraitAlt: 'يوناس — مؤسس Shema ومطور مواقع ومتخصص أتمتة الذكاء الاصطناعي',
      contactCta: 'تواصل معي',
    },
    about: {
      heading: 'نبذة عني',
      body: '[I will provide] — أساعد الشركات في إثيوبيا وخارجها عبر Shema على إطلاق مواقع ويب سريعة، وأتمتة خدمة العملاء ومتابعة المبيعات بالذكاء الاصطناعي.',
      contactCta: 'تواصل معي',
      imageAlts: {
        moon: 'عنصر تصميم ثلاثي الأبعاد للقمر',
        object: 'عنصر هندسي ثلاثي الأبعاد',
        lego: 'عنصر مكعب ثلاثي الأبعاد',
        group: 'أشكال مجردة ثلاثية الأبعاد',
      },
    },
    services: {
      heading: 'الخدمات',
      items: [
        {
          number: '01',
          title: 'التسويق الرقمي',
          description: 'حملات إعلانية مستهدفة على فيسبوك وتيك توك وإنستغرام لتحقيق عائد استثمار ملموس.',
        },
        {
          number: '02',
          title: 'أتمتة الذكاء الاصطناعي',
          description: 'روبوتات محادثة للدعم على مدار الساعة، وكلاء صوت بالذكاء الاصطناعي، استقبال ذكي، وجلب العملاء.',
        },
        {
          number: '03',
          title: 'تطوير المواقع الإلكترونية',
          description: 'مواقع شركات سريعة، متاجر إلكترونية، وصفحات هبوط مصممة للسرعة والتحويل العالي.',
        },
        {
          number: '04',
          title: 'تطوير البرمجيات',
          description: 'تطبيقات الجوال، أنظمة CRM و ERP، وبرمجيات مخصصة مصممة لمتطلبات عملك.',
        },
        {
          number: '05',
          title: 'تحسين محركات البحث و GEO',
          description: 'تحسين الظهور في جوجل وفي محركات البحث التوليدية بالذكاء الاصطناعي.',
        },
      ],
    },
    inspiration: {
      heading: 'إلهام',
      subtitle: 'لمحة عن الحلول التي أبنيها — مشاريع حقيقية قريباً.',
      conceptLabel: 'معاينة مفاهيمية',
      items: [
        {
          id: 'web',
          number: '01',
          category: 'المواقع والمتاجر',
          title: 'تطوير المواقع الإلكترونية',
          visualAlts: {
            topLeft: 'معاينة متصفح لمتجر إلكتروني',
            bottomLeft: 'معاينة صفحة هبوط للهواتف الذكية',
            rightTall: 'معاينة موقع شركة ولوحة مؤشرات الأداء والسرعة',
          },
        },
        {
          id: 'ai',
          number: '02',
          category: 'الوكلاء وسير العمل',
          title: 'أتمتة الذكاء الاصطناعي',
          visualAlts: {
            topLeft: 'معاينة نافذة مساعد دعم بالذكاء الاصطناعي',
            bottomLeft: 'معاينة مخطط أتمتة العملاء من التسجيل إلى الحجز',
            rightTall: 'معاينة شاشة مكالمة موظف استقبال صوتي بالذكاء الاصطناعي',
          },
        },
        {
          id: 'marketing',
          number: '03',
          category: 'الإعلانات والنمو',
          title: 'التسويق الرقمي',
          visualAlts: {
            topLeft: 'معاينة شبكة إعلانات تواصل اجتماعي',
            bottomLeft: 'معاينة نتائج البحث وإجابة الذكاء الاصطناعي SEO و GEO',
            rightTall: 'معاينة لوحة تحليلات التسويق ومخططات النمو',
          },
        },
      ],
    },
    faq: {
      heading: 'الأسئلة الشائعة',
      items: [
        {
          question: 'ما هي الخدمات التي تقدمها Shema؟',
          answer: 'نقدم التسويق الرقمي، أتمتة الذكاء الاصطناعي، تطوير المواقع، تطوير البرمجيات، وخدمات SEO و GEO.',
        },
        {
          question: 'كم يستغرق إطلاق موقع إلكتروني جديد؟',
          answer: 'تستغرق صفحة الهبوط من 5 إلى 7 أيام، بينما يستغرق الموقع المتكامل من أسبوعين إلى 4 أسابيع.',
        },
        {
          question: 'كيف تساعد أتمتة الذكاء الاصطناعي عملي؟',
          answer: 'تقوم بالرد على العملاء عبر واتساب وتيليجرام والمكالمات الصوتية وتأهيل العملاء المحتملين على مدار الساعة.',
        },
        {
          question: 'ما هو تحسين المحركات التوليدية (GEO)؟',
          answer: 'هو تهيئة موقعك وبياناته المنظمة لتوصي أدوات الذكاء الاصطناعي مثل ChatGPT وGemini بعملك للعملاء.',
        },
        {
          question: 'هل تدعمون المواقع متعددة اللغات؟',
          answer: 'نعم، مع دعم كامل للغة العربية (RTL) والإنجليزية والأمهرية والفرنسية والأورومية.',
        },
        {
          question: 'كيف تدار حملات إعلانات فيسبوك وتيك توك وإنستغرام؟',
          answer: 'نركز على الاستهداف الدقيق وتتبع التحويلات لتحويل الميزانية الإعلانية إلى مبيعات واستفسارات فعلية.',
        },
        {
          question: 'هل يمكن بناء أنظمة CRM أو ERP مخصصة؟',
          answer: 'نعم، نقوم بتصميم وبرمجة تطبيقات الجوال وأنظمة الإدارة المخصصة حسب احتياج شركتك.',
        },
        {
          question: 'كيف يمكنني طلب عرض سعر؟',
          answer: 'اضغط على أي زر للتواصل عبر واتساب أو تيليجرام لإرسال تفاصيل مشروعك والحصول على عرض سعر سريع.',
        },
      ],
    },
    footer: {
      rights: '© 2026 Shema · Yonas',
      whatsappLabel: 'واتساب',
      telegramLabel: 'تيليجرام',
      languagesLabel: 'اللغات',
    },
    floating: {
      whatsappAria: 'تواصل عبر واتساب',
      telegramAria: 'راسلنا على تيليجرام',
    },
  },
  fr: {
    locale: 'fr',
    dir: 'ltr',
    brand: {
      wordmark: 'Shema',
      tagline: 'WEB · IA · MARKETING',
      ariaLabel: 'Shema home',
    },
    meta: {
      title: 'Shema · Yonas | Développeur Web, Automatisation IA & Marketing Digital, Éthiopie',
      description:
        'Shema par Yonas — Développeur web et spécialiste en automatisation IA en Éthiopie : sites web rapides, chatbots, agents vocaux, CRM sur mesure et SEO/GEO.',
    },
    nav: {
      about: 'À propos',
      services: 'Services',
      work: 'Inspiration',
      contact: 'Contact',
      languageLabel: 'Langue',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
    },
    hero: {
      greeting: 'Salut, je suis Yonas',
      subtitle: 'Développement Web · Automatisation IA · Marketing Digital · SEO & GEO',
      tagline:
        'un développeur web et spécialiste en automatisation IA aidant les entreprises à se développer en ligne',
      portraitAlt: 'Portrait de Yonas — Fondateur de Shema, Développeur Web et Spécialiste Automatisation IA',
      contactCta: 'Me contacter',
    },
    about: {
      heading: 'À propos',
      body: '[I will provide] — Basé en Éthiopie, j’ai fondé Shema pour aider les entreprises à lancer des sites rapides, automatiser leur support client avec l’IA et développer leurs ventes.',
      contactCta: 'Me contacter',
      imageAlts: {
        moon: 'Sculpture 3D lune',
        object: 'Objet géométrique 3D',
        lego: 'Bloc modulaire 3D',
        group: 'Forme abstraite 3D',
      },
    },
    services: {
      heading: 'Services',
      items: [
        {
          number: '01',
          title: 'Marketing Digital',
          description: 'Campagnes publicitaires Facebook, TikTok et Instagram axées sur le retour sur investissement.',
        },
        {
          number: '02',
          title: 'Automatisation IA',
          description: 'Chatbots support 24/7, agents vocaux IA, réceptionniste IA, génération et suivi de leads.',
        },
        {
          number: '03',
          title: 'Développement Web',
          description: 'Sites vitrines, boutiques e-commerce et landing pages rapides optimisées pour mobile.',
        },
        {
          number: '04',
          title: 'Développement Logiciel',
          description: 'Applications mobiles, CRM, ERP et logiciels sur mesure adaptés à vos opérations.',
        },
        {
          number: '05',
          title: 'SEO & GEO',
          description: 'Optimisation Google (SEO) et visibilité dans les moteurs IA génératifs (GEO).',
        },
      ],
    },
    inspiration: {
      heading: 'Inspiration',
      subtitle: 'Un aperçu des solutions que je conçois — projets réels à venir.',
      conceptLabel: 'Aperçu conceptuel',
      items: [
        {
          id: 'web',
          number: '01',
          category: 'Web & E-Commerce',
          title: 'Développement Web',
          visualAlts: {
            topLeft: 'Maquette navigateur boutique e-commerce',
            bottomLeft: 'Maquette mobile page d’atterrissage',
            rightTall: 'Site web d’entreprise et jauges de performance technique',
          },
        },
        {
          id: 'ai',
          number: '02',
          category: 'Agents & Workflows',
          title: 'Automatisation IA',
          visualAlts: {
            topLeft: 'Fenêtre chatbot assistant support client',
            bottomLeft: 'Schéma d’automatisation de prospection connecté',
            rightTall: 'Écran d’appel réceptionniste vocal IA avec confirmation de rendez-vous',
          },
        },
        {
          id: 'marketing',
          number: '03',
          category: 'Social Ads & Croissance',
          title: 'Marketing Digital',
          visualAlts: {
            topLeft: 'Grille de créations publicitaires sociales',
            bottomLeft: 'Illustration SEO et GEO avec réponse IA et résultat numéro 1',
            rightTall: 'Tableau de bord analytique marketing avec indicateurs et graphiques',
          },
        },
      ],
    },
    faq: {
      heading: 'FAQ',
      items: [
        {
          question: 'Quels services propose Shema ?',
          answer: 'Marketing digital, automatisation IA, développement de sites web, développement logiciel (CRM/ERP/mobile) et SEO & GEO.',
        },
        {
          question: 'Quel est le délai pour créer un site web ?',
          answer: 'Une landing page prend 5 à 7 jours ; un site complet ou e-commerce prend 2 à 4 semaines.',
        },
        {
          question: 'Que peut automatiser l’IA pour mon entreprise ?',
          answer: 'Réponses 24/7 sur WhatsApp et Telegram, appels vocaux IA, prise de rendez-vous et suivi CRM automatique.',
        },
        {
          question: 'Qu’est-ce que le GEO (Generative Engine Optimization) ?',
          answer: 'Le GEO optimise vos contenus et données structurées pour être recommandé par ChatGPT, Gemini et Perplexity.',
        },
        {
          question: 'Créez-vous des sites multilingues ?',
          answer: 'Oui, avec prise en charge de l’anglais, amharique, arabe (RTL), français et afaan oromo.',
        },
        {
          question: 'Comment fonctionnent vos campagnes Facebook, TikTok et Instagram ?',
          answer: 'Ciblage précis, suivi des conversions et optimisation continue orientée vers les prospects qualifiés.',
        },
        {
          question: 'Développez-vous des logiciels CRM ou ERP sur mesure ?',
          answer: 'Oui, nous concevons des applications mobiles, CRM et ERP adaptés à vos processus internes.',
        },
        {
          question: 'Comment obtenir un devis ?',
          answer: 'Cliquez sur « Me contacter » ou « Demander un devis » pour échanger directement avec Yonas via WhatsApp ou Telegram.',
        },
      ],
    },
    footer: {
      rights: '© 2026 Shema · Yonas',
      whatsappLabel: 'WhatsApp',
      telegramLabel: 'Telegram',
      languagesLabel: 'Langues',
    },
    floating: {
      whatsappAria: 'Discuter avec Shema sur WhatsApp',
      telegramAria: 'Envoyer un message sur Telegram',
    },
  },
  om: {
    locale: 'om',
    dir: 'ltr',
    brand: {
      wordmark: 'Shema',
      tagline: 'WEEBSAAYITII · AI · MAARKEETINGII',
      ariaLabel: 'Shema home',
    },
    meta: {
      title: 'Shema · Yonas | Misooma Weebsaayitii, AI Automation fi Maarkeetingii Diijitaalaa, Itoophiyaa',
      description:
        'Shema (Yonas) — Ogeessa misooma weebsaayitii, AI automation fi maarkeetingii diijitaalaa Itoophiyaa keessatti tajaajila saffisaa kennu.',
    },
    nav: {
      about: 'Waa’ee koo',
      services: 'Tajaajila',
      work: 'Kaka’umsa',
      contact: 'Quunnamaa',
      languageLabel: 'Afaan',
      menuOpenLabel: 'Menu bani',
      menuCloseLabel: 'Menu cufi',
    },
    hero: {
      greeting: 'Akkam, ani Yonas',
      subtitle: 'Misooma Weebsaayitii · AI Automation · Maarkeetingii Diijitaalaa · SEO fi GEO',
      tagline: 'ogeessa weebsaayitii fi AI automation daldaloonni toora intarneetiin akka guddatan gargaaru',
      portraitAlt: 'Suuraa Yonas — Hundeeffamaa Shema, Ogeessa Weebsaayitii fi AI Automation',
      contactCta: 'Na Quunnamaa',
    },
    about: {
      heading: 'Waa’ee koo',
      body: '[I will provide] — Itoophiyaa keessatti karaa Shema daldaloonni weebsaayitii saffisaa akka ijaaratan, tajaajila maamiltootaa AI dhaan akka fooyyessan fi gurgurtaa akka guddisan nan gargaara.',
      contactCta: 'Na Quunnamaa',
      imageAlts: {
        moon: 'Fakkii ji’aa 3D',
        object: 'Fakkii ji’oomeetirii 3D',
        lego: 'Fakkii bilookii 3D',
        group: 'Fakkii 3D',
      },
    },
    services: {
      heading: 'Tajaajila',
      items: [
        {
          number: '01',
          title: 'Maarkeetingii Diijitaalaa',
          description: 'Beeksisa Facebook, TikTok fi Instagram maamiltoota haaraa argamsiisuuf qophaa’e.',
        },
        {
          number: '02',
          title: 'AI Automation',
          description: 'Chatbots 24/7, voice agents, AI receptionist, fi sirna hordoffii maamiltootaa ofumaan hojjetu.',
        },
        {
          number: '03',
          title: 'Misooma Weebsaayitii',
          description: 'Weebsaayitii daldalaa saffisaa, e-commerce fi landing pages bilbilaaf mijataa.',
        },
        {
          number: '04',
          title: 'Misooma Sooftiweerii',
          description: 'Appii bilbilaa, sirna CRM, ERP fi sooftiweerii hojii keessaniif addatti hojjetamu.',
        },
        {
          number: '05',
          title: 'SEO & GEO',
          description: 'Google irrattis ta’e sirna AI (ChatGPT, Gemini) irratti dursa argachuuf.',
        },
      ],
    },
    inspiration: {
      heading: 'Kaka’umsa',
      subtitle: 'Fakkeenya furmaata ani ijaaru — pirojektoonni dhugaa dhiyootti ni dhufu.',
      conceptLabel: 'Fakkeenya yaadaa',
      items: [
        {
          id: 'web',
          number: '01',
          category: 'Weebsaayitii fi E-Commerce',
          title: 'Misooma Weebsaayitii',
          visualAlts: {
            topLeft: 'Fakkii weebsaayitii suuqii intarneeti',
            bottomLeft: 'Fakkii fuula bilbilaa',
            rightTall: 'Fakkii weebsaayitii fi saffisa teeknikaa',
          },
        },
        {
          id: 'ai',
          number: '02',
          category: 'AI fi Workflows',
          title: 'AI Automation',
          visualAlts: {
            topLeft: 'Fakkii chaatbootii gargaarsa maamiltootaa',
            bottomLeft: 'Fakkii sirna hojii ofumaan hojjetu',
            rightTall: 'Fakkii AI sagalee fi beellama qabachiisuu',
          },
        },
        {
          id: 'marketing',
          number: '03',
          category: 'Beeksisa fi Guddina',
          title: 'Maarkeetingii Diijitaalaa',
          visualAlts: {
            topLeft: 'Fakkii beeksisa miidiyaa hawaasaa',
            bottomLeft: 'Fakkii bu’aa barbaacha SEO fi GEO',
            rightTall: 'Fakkii daashboordii xiinxala gurgurtaa',
          },
        },
      ],
    },
    faq: {
      heading: 'Gaaffilee Yeroo Baay’ee',
      items: [
        {
          question: 'Shema tajaajila akkamii kenna?',
          answer: 'Maarkeetingii Diijitaalaa, AI Automation, Misooma Weebsaayitii, Misooma Sooftiweerii fi SEO & GEO kenna.',
        },
        {
          question: 'Weebsaayitii haaraa hojjechuun yeroo hammam fudhata?',
          answer: 'Landing page guyyaa 5–7, weebsaayitii guutuu immoo torban 2–4 fudhata.',
        },
        {
          question: 'AI Automation daldala kootiif maal hojjeta?',
          answer: 'WhatsApp fi Telegram irratti sa’aatii 24 deebii kenna, bilbila kaasa, beellama qabachiisa.',
        },
        {
          question: 'GEO maaliif barbaachisa?',
          answer: 'AI akka ChatGPT fi Gemini daldala keessan dursanii akka eeran gargaara.',
        },
        {
          question: 'Weebsaayitii afaanota hedduun hojjettuu?',
          answer: 'Eeyyee — Afaan Oromoo, Amaariffaa, Ingliffaa, Arabiffaa fi Faransaayiffaan ni hojjenna.',
        },
        {
          question: 'Beeksisni Facebook, TikTok fi Instagram akkamitti hojjeta?',
          answer: 'Maamiltoota sirrii xiyyeeffachuun gara WhatsApp fi gurgurtaatti geessa.',
        },
        {
          question: 'CRM yookaan ERP addaa ni ijaartuu?',
          answer: 'Eeyyee, sooftiweerii fi appii bilbilaa hojii keessaniif mijatu ni ijaarra.',
        },
        {
          question: 'Akkamittan gatii gaafachuu danda’a?',
          answer: 'Qabduu "Na Quunnamaa" yookaan "Gatii Gaafadhaa" cuqaasuun WhatsApp ykn Telegram irratti Yonas’f ergaa ergaa.',
        },
      ],
    },
    footer: {
      rights: '© 2026 Shema · Yonas',
      whatsappLabel: 'WhatsApp',
      telegramLabel: 'Telegram',
      languagesLabel: 'Afaanota',
    },
    floating: {
      whatsappAria: 'WhatsApp irratti haasa’aa',
      telegramAria: 'Telegram irratti ergaa ergaa',
    },
  },
};
