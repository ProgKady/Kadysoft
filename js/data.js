/* =====================================================================
   KADYSOFT — كل محتوى الموقع هنا. عدّل النصوص والروابط والصور من الملف ده بس.
   Every piece of site content lives here. Edit text, links and images here only.
   لكل نص: { en:"...", ar:"..." }
   ===================================================================== */
window.KADY = {
  defaultLang: "en",

  site: {
    name: "Kadysoft",
    email: "contact@kadysoft.com",          // ← غيّر الإيميل
    phone: "+20 000 000 0000",              // ← غيّر الرقم
    address: { en: "Egypt", ar: "مصر" },
    formAction: "",                          // ← لينك Formspree لو عايز الفورم يبعت مباشرة (اختياري)
    releases: "https://github.com/ProgKady/EagleIDE/releases",
    video: "",                               // ← لينك فيديو تعريفي للشركة (اختياري)
    social: [                                // ← ضيف أو احذف حسابات
      { label: "GitHub", icon: "github", url: "https://github.com/ProgKady" },
      { label: "Email", icon: "mail", url: "mailto:contact@kadysoft.com" },
      { label: "Website", icon: "globe", url: "#" }
    ]
  },

  nav: [
    { href: "index.html", page: "home", label: { en: "Home", ar: "الرئيسية" } },
    { href: "products.html", page: "products", label: { en: "Products", ar: "المنتجات" } },
    { href: "services.html", page: "services", label: { en: "Services", ar: "الخدمات" } },
    { href: "about.html", page: "about", label: { en: "About", ar: "من نحن" } },
    { href: "contact.html", page: "contact", label: { en: "Contact", ar: "تواصل معنا" } }
  ],

  ui: {
    hero_badge: { en: "Software studio · Built in Egypt", ar: "استوديو برمجيات · صُنع في مصر" },
    hero_h1a: { en: "We engineer software", ar: "نصنع برمجيات" },
    hero_h1b: { en: "that feels like the future", ar: "تبدو كأنها من المستقبل" },
    hero_lead: {
      en: "Kadysoft designs and builds powerful software products and custom solutions — from AI-driven developer tools to hardware simulators and visual design engines.",
      ar: "كادي سوفت تصمم وتبني منتجات برمجية قوية وحلولاً مخصصة — من أدوات المطورين المدعومة بالذكاء الاصطناعي إلى محاكيات الأجهزة ومحركات التصميم المرئي."
    },
    explore: { en: "Explore products", ar: "اكتشف المنتجات" },
    start: { en: "Start a project", ar: "ابدأ مشروعك" },
    watch: { en: "Watch intro", ar: "شاهد التعريف" },
    kick_products: { en: "Our products", ar: "منتجاتنا" },
    t_products: { en: "Tools we built for builders", ar: "أدوات بنيناها للمبدعين" },
    d_products: { en: "Every product started as a problem we faced ourselves.", ar: "كل منتج بدأ كمشكلة واجهناها بأنفسنا." },
    kick_services: { en: "Our services", ar: "خدماتنا" },
    t_services: { en: "Everything you need to ship", ar: "كل ما تحتاجه لإطلاق منتجك" },
    d_services: { en: "From the first sketch to the final release, one team.", ar: "من أول رسمة لحد الإصدار النهائي، فريق واحد." },
    kick_spot: { en: "Flagship", ar: "المنتج الرئيسي" },
    kick_why: { en: "Why Kadysoft", ar: "ليه كادي سوفت" },
    t_why: { en: "Craft, speed and honesty", ar: "إتقان وسرعة وصدق" },
    cta_t: { en: "Have an idea? Let's build it.", ar: "عندك فكرة؟ خلينا نبنيها." },
    cta_d: { en: "Tell us what you need and we will reply within one working day.", ar: "قولنا محتاج إيه وهنرد عليك خلال يوم عمل." },
    view_all: { en: "View all", ar: "عرض الكل" },
    details: { en: "Details", ar: "التفاصيل" },
    open_page: { en: "Open product page", ar: "افتح صفحة المنتج" },
    download: { en: "Download", ar: "تحميل" },
    features: { en: "Key features", ar: "أهم المميزات" },
    gallery: { en: "Screenshots", ar: "لقطات من البرنامج" },
    more_products: { en: "More products", ar: "منتجات أخرى" },
    soon: { en: "Coming soon", ar: "قريباً" },
    live: { en: "Available", ar: "متاح" },
    p_t: { en: "Our products", ar: "منتجاتنا" },
    p_d: { en: "Professional tools for developers, makers and designers.", ar: "أدوات احترافية للمطورين والصنّاع والمصممين." },
    s_t: { en: "Services", ar: "الخدمات" },
    s_d: { en: "Custom software, built the way your business actually works.", ar: "برمجيات مخصصة مبنية على طريقة عمل شركتك الفعلية." },
    process_t: { en: "How we work", ar: "طريقة عملنا" },
    a_t: { en: "About Kadysoft", ar: "عن كادي سوفت" },
    a_d: { en: "A small team with a big obsession: software that is fast, beautiful and honest.", ar: "فريق صغير بهوس كبير: برمجيات سريعة وجميلة وصادقة." },
    story_t: { en: "Our story", ar: "حكايتنا" },
    mission_t: { en: "Mission & vision", ar: "الرسالة والرؤية" },
    values_t: { en: "What we believe", ar: "اللي بنؤمن بيه" },
    time_t: { en: "Milestones", ar: "محطات" },
    team_t: { en: "The team", ar: "الفريق" },
    c_t: { en: "Contact us", ar: "تواصل معنا" },
    c_d: { en: "Questions, quotes or partnerships — we read every message.", ar: "أسئلة أو عروض أسعار أو شراكات — بنقرأ كل رسالة." },
    f_name: { en: "Your name", ar: "اسمك" },
    f_email: { en: "Email", ar: "الإيميل" },
    f_topic: { en: "Topic", ar: "الموضوع" },
    f_msg: { en: "Tell us about your project", ar: "احكيلنا عن مشروعك" },
    f_send: { en: "Send message", ar: "إرسال الرسالة" },
    f_ok: { en: "Thank you! We will get back to you soon.", ar: "شكراً! هنرد عليك قريباً." },
    f_cmail: { en: "Opening your email app…", ar: "جاري فتح تطبيق الإيميل…" },
    foot_about: { en: "Kadysoft builds software products and custom solutions with a focus on performance, design and intelligence.", ar: "كادي سوفت تبني منتجات برمجية وحلولاً مخصصة بتركيز على الأداء والتصميم والذكاء." },
    foot_links: { en: "Company", ar: "الشركة" },
    foot_prod: { en: "Products", ar: "المنتجات" },
    foot_touch: { en: "Get in touch", ar: "تواصل" },
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    nf_t: { en: "Page not found", ar: "الصفحة غير موجودة" },
    nf_d: { en: "The page you are looking for does not exist.", ar: "الصفحة اللي بتدور عليها مش موجودة." },
    back_home: { en: "Back to home", ar: "العودة للرئيسية" }
  },

  stats: [   // ← عدّل الأرقام
    { n: 5, plus: true, label: { en: "Products", ar: "منتجات" } },
    { n: 30, plus: true, label: { en: "Languages supported", ar: "لغة مدعومة" } },
    { n: 60, plus: false, label: { en: "FPS physics engine", ar: "إطار/ث محرك فيزياء" } },
    { n: 100, plus: false, label: { en: "% focus on quality", ar: "% تركيز على الجودة" } }
  ],

  tech: ["Java", "Python", "C++", "Rust", "Kotlin", "JavaScript", "TypeScript", "React", "Electron", "JavaFX", "Three.js", "Tailwind", "Arduino", "Node.js", "SQL", "AI / LLMs"],

  /* ---------------- المنتجات: لإضافة منتج انسخ كتلة وغيّرها ---------------- */
  products: [
    {
      slug: "eagle-ide", icon: "code", color: "#3b9cff", status: "live",
      name: "Eagle IDE",
      tag: { en: "AI-powered IDE with a visual builder & Arduino simulator", ar: "بيئة تطوير بالذكاء الاصطناعي مع باني مرئي ومحاكي أردوينو" },
      desc: {
        en: "A complete unified workspace: a blazing-fast polyglot editor, an autonomous AI project orchestrator, a professional visual web & 3D builder and a real physics-based Arduino simulator.",
        ar: "مساحة عمل موحدة: محرر متعدد اللغات فائق السرعة، ومنظم مشاريع بالذكاء الاصطناعي، وباني مرئي للويب و3D، ومحاكي أردوينو بفيزياء حقيقية."
      },
      features: [
        { en: "30+ languages with linting and git gutter", ar: "أكثر من 30 لغة مع فحص وgit gutter" },
        { en: "Self-healing AI that plans, writes and audits projects", ar: "ذكاء اصطناعي ذاتي الإصلاح يخطط ويكتب ويراجع المشاريع" },
        { en: "Drag & drop builder with Tailwind export and 3D stage", ar: "باني بالسحب والإفلات مع تصدير Tailwind ومسرح 3D" },
        { en: "Arduino simulator with oscilloscope and logic analyzer", ar: "محاكي أردوينو مع أوسيلوسكوب ومحلل منطقي" }
      ],
      images: ["eagle-ide/5.png", "eagle-ide/7.png", "eagle-ide/1.png", "eagle-ide/3.png"],
      page: "https://progkady.github.io/EagleIDE/",            // ← صفحة فرعية كاملة (اختياري). احذف السطر لو مش عايزها
      links: [{ label: { en: "Download", ar: "تحميل" }, url: "https://github.com/ProgKady/EagleIDE/releases", icon: "download" }]
    },
    {
      slug: "eagle-ai", icon: "bot", color: "#a78bfa", status: "soon",
      name: "Eagle AI",
      tag: { en: "Your autonomous AI engine", ar: "محرك الذكاء الاصطناعي المستقل" },
      desc: {
        en: "An agentic assistant that plans, builds and fixes — with voice conversation, read-aloud and multi-provider model support.",
        ar: "مساعد وكيلي يخطط ويبني ويصلح — مع محادثة صوتية وقراءة بصوت عالٍ ودعم لعدة مزودي نماذج."
      },
      features: [
        { en: "Parallel multi-file generation", ar: "توليد متوازي لعدة ملفات" },
        { en: "Voice input and read-aloud", ar: "إدخال صوتي وقراءة بصوت عالٍ" },
        { en: "Works with OpenAI, Gemini, Ollama, Groq", ar: "يعمل مع OpenAI وGemini وOllama وGroq" }
      ],
      images: ["assets/img/product-2.png", "assets/img/product-3.png"],
      links: []
    },
    {
      slug: "visual-builder", icon: "cube", color: "#2dd4bf", status: "live",
      name: "Eagle Visual Builder",
      tag: { en: "Design visually, export clean Tailwind", ar: "صمم بصرياً وصدّر Tailwind نظيف" },
      desc: {
        en: "A drag-and-drop canvas for responsive web and mobile interfaces with an embedded Three.js 3D stage and Figma import.",
        ar: "لوحة سحب وإفلات لواجهات الويب والجوال المتجاوبة مع مسرح Three.js ثلاثي الأبعاد واستيراد من Figma."
      },
      features: [
        { en: "Phone, tablet, laptop and wide preview", ar: "معاينة للهاتف والتابلت واللابتوب والشاشة العريضة" },
        { en: "glTF, GLB, OBJ and STL models", ar: "نماذج glTF وGLB وOBJ وSTL" },
        { en: "Production-ready HTML output", ar: "ناتج HTML جاهز للإنتاج" }
      ],
      images: ["eagle-ide/1.png", "eagle-ide/2.png"],
      links: [{ label: { en: "Get it", ar: "احصل عليه" }, url: "https://github.com/ProgKady/EagleIDE/releases", icon: "download" }]
    },
    {
      slug: "arduino-simulator", icon: "chip", color: "#6ee787", status: "live",
      name: "Arduino Simulator",
      tag: { en: "Real physics, not just blinking LEDs", ar: "فيزياء حقيقية مش مجرد LED بيرمش" },
      desc: {
        en: "Powered by the E38 Motion Engine and Modified Nodal Analysis. Simulate microcontrollers, sensors, motors and servos in real time at 60 FPS.",
        ar: "يعمل بمحرك E38 Motion وتحليل العقد المعدّل. حاكِ المتحكمات والمستشعرات والمحركات والسيرفو لحظياً بمعدل 60 إطار/ث."
      },
      features: [
        { en: "4-channel oscilloscope", ar: "أوسيلوسكوب بأربع قنوات" },
        { en: "Logic analyzer with UART and I2C decoders", ar: "محلل منطقي مع فك UART وI2C" },
        { en: "Paste Arduino code, circuit builds itself", ar: "الصق كود أردوينو والدايرة تبني نفسها" }
      ],
      images: ["eagle-ide/3.png", "eagle-ide/4.png"],
      links: [{ label: { en: "Get it", ar: "احصل عليه" }, url: "https://github.com/ProgKady/EagleIDE/releases", icon: "download" }]
    },
    {
      slug: "screen-controller", icon: "monitor", color: "#f59e0b", status: "live",
      name: "Eagle Screen Controller",
      tag: { en: "Remote screen viewer & server", ar: "عارض وخادم الشاشة عن بُعد" },
      desc: {
        en: "A lightweight JavaFX tool to view and control a remote screen over your network with a simple server and live preview.",
        ar: "أداة JavaFX خفيفة لعرض والتحكم في شاشة بعيدة عبر الشبكة بخادم بسيط ومعاينة مباشرة."
      },
      features: [
        { en: "Live screen preview", ar: "معاينة مباشرة للشاشة" },
        { en: "Simple server controller", ar: "تحكم بسيط في الخادم" },
        { en: "Runs on Java 8", ar: "يعمل على Java 8" }
      ],
      images: ["assets/img/product-4.png"],
      links: []
    }
  ],

  /* ---------------- الخدمات ---------------- */
  services: [
    { icon: "code", color: "#3b9cff", title: { en: "Custom software", ar: "برمجيات مخصصة" }, desc: { en: "Tailored desktop, web and backend systems built around your workflow.", ar: "أنظمة سطح مكتب وويب وباك إند مبنية حول طريقة عملك." } },
    { icon: "monitor", color: "#a78bfa", title: { en: "Desktop applications", ar: "تطبيقات سطح المكتب" }, desc: { en: "Fast, native-feeling apps with Java, JavaFX and Electron.", ar: "تطبيقات سريعة بإحساس أصلي بـ Java وJavaFX وElectron." } },
    { icon: "mobile", color: "#2dd4bf", title: { en: "Mobile apps", ar: "تطبيقات الجوال" }, desc: { en: "Android apps with clean UI and smooth performance.", ar: "تطبيقات أندرويد بواجهة نظيفة وأداء سلس." } },
    { icon: "bot", color: "#f472b6", title: { en: "AI integration", ar: "دمج الذكاء الاصطناعي" }, desc: { en: "Agents, assistants and automation connected to your data.", ar: "وكلاء ومساعدون وأتمتة مرتبطة ببياناتك." } },
    { icon: "palette", color: "#f59e0b", title: { en: "Web & 3D design", ar: "تصميم الويب و3D" }, desc: { en: "Stunning responsive websites with animation and 3D experiences.", ar: "مواقع متجاوبة مذهلة بأنيميشن وتجارب ثلاثية الأبعاد." } },
    { icon: "chip", color: "#6ee787", title: { en: "Embedded & IoT", ar: "الأنظمة المدمجة وإنترنت الأشياء" }, desc: { en: "Arduino and hardware projects, simulated before they are built.", ar: "مشاريع أردوينو والهاردوير، تُحاكى قبل ما تتبني." } }
  ],
  process: [
    { title: { en: "Discover", ar: "نفهم" }, desc: { en: "We listen, ask and define the real problem.", ar: "بنسمع ونسأل ونحدد المشكلة الحقيقية." } },
    { title: { en: "Design", ar: "نصمم" }, desc: { en: "Architecture and UI prototypes you can react to.", ar: "هيكل ونماذج واجهات تقدر تعلّق عليها." } },
    { title: { en: "Build", ar: "نبني" }, desc: { en: "Clean code, tested, shipped in short iterations.", ar: "كود نظيف ومختبر ويتسلّم على دفعات قصيرة." } },
    { title: { en: "Support", ar: "ندعم" }, desc: { en: "We stay with you after launch.", ar: "بنفضل معاك بعد الإطلاق." } }
  ],

  values: [
    { icon: "bolt", title: { en: "Performance first", ar: "الأداء أولاً" }, desc: { en: "If it is slow, it is not finished.", ar: "لو بطيء يبقى لسه ما خلصش." } },
    { icon: "palette", title: { en: "Design with taste", ar: "تصميم بذوق" }, desc: { en: "Beauty is part of usability.", ar: "الجمال جزء من سهولة الاستخدام." } },
    { icon: "shield", title: { en: "Honest security", ar: "أمان صادق" }, desc: { en: "Zero-knowledge ideas, salted hashes, offline-first.", ar: "أفكار المعرفة الصفرية وتجزئة مملحة وعمل دون اتصال." } },
    { icon: "heart", title: { en: "Built with care", ar: "مبني بحب" }, desc: { en: "We use what we build every day.", ar: "بنستخدم اللي بنبنيه كل يوم." } }
  ],

  about: {
    story: {
      en: ["Kadysoft started with a simple frustration: too many tools, too much jumping between windows. Our founder began building a code editor that would not freeze, then added an AI that could plan whole projects, a visual builder, and finally a hardware simulator.", "Today those pieces live together in Eagle IDE, and the same philosophy drives every custom project we deliver to clients."],
      ar: ["بدأت كادي سوفت من إحباط بسيط: أدوات كتير وتنقل مستمر بين النوافذ. مؤسسنا بدأ ببناء محرر أكواد ما بيهنجش، وبعدين أضاف ذكاء اصطناعي يخطط مشاريع كاملة، وباني مرئي، وأخيراً محاكي أجهزة.", "النهاردة القطع دي عايشة مع بعض في Eagle IDE، ونفس الفلسفة بتحكم كل مشروع مخصص بنسلمه لعملائنا."]
    },
    mission: { en: "Make building software and hardware as fluid as thinking.", ar: "نخلّي بناء البرمجيات والهاردوير سلساً زي التفكير." },
    vision: { en: "A world where one focused workspace replaces ten scattered tools.", ar: "عالم فيه مساحة عمل واحدة تحل محل عشر أدوات متفرقة." },
    timeline: [  // ← عدّل التواريخ والأحداث
      { year: "2023", title: { en: "The first editor", ar: "أول محرر" }, desc: { en: "A JavaFX editor that stays fast on large files.", ar: "محرر JavaFX يفضل سريع مع الملفات الكبيرة." } },
      { year: "2024", title: { en: "AI joins in", ar: "دخول الذكاء الاصطناعي" }, desc: { en: "Planner, parallel generation and self-healing audits.", ar: "المخطط والتوليد المتوازي ومراجعات الإصلاح الذاتي." } },
      { year: "2025", title: { en: "Visual Builder & Simulator", ar: "الباني المرئي والمحاكي" }, desc: { en: "Drag & drop 3D design and a real physics engine.", ar: "تصميم 3D بالسحب والإفلات ومحرك فيزياء حقيقي." } },
      { year: "2026", title: { en: "Eagle IDE 2.1.0", ar: "Eagle IDE 2.1.0" }, desc: { en: "Full hardware and software convergence.", ar: "تكامل كامل بين الهاردوير والسوفتوير." } }
    ],
    team: [   // ← ضيف أعضاء الفريق (avatar: ضع صورة في assets/img)
      { name: { en: "Ahmed Elkady", ar: "أحمد القاضي" }, role: { en: "Founder & Lead Engineer", ar: "المؤسس وكبير المهندسين" }, avatar: "assets/img/avatar.png" }
    ]
  }
};
