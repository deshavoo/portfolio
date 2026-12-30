export type Lang = "en" | "ar";
export const langs: Lang[] = ["en", "ar"];

/** Path of a page in a language: English lives at the root, Arabic under /ar. */
export const path = (lang: Lang, to = "") => (lang === "ar" ? `/ar${to}` : to || "/");

const en = {
  name: "Mostafa Hadeer",
  title: "Software Engineer | Full-Stack Developer",
  metaTitle: "Mostafa Hadeer | Software Engineer, Full-Stack Developer",
  metaDescription:
    "Mostafa Hadeer is a full-stack software engineer in New Cairo, Egypt. 3+ years building web apps with React, Next.js, NestJS and PostgreSQL, from database to deployment.",
  skip: "Skip to content",
  home: "Deshavoo, home",
  mainNav: "Main",
  menu: "Menu",
  openMenu: "Open menu",
  theme: "Switch between light and dark",
  language: "Language",
  nav: { about: "About", systems: "Systems", websites: "Websites", experience: "Experience", skills: "Skills" },
  contactMe: "Contact me",
  h1: "You bring the idea. I\u00a0build the whole system.",
  intro: "I'm a full-stack software engineer. I design the database, build the website or app your team and customers use, put it online and keep it running.",
  seeWork: "See my work",
  downloadCv: "Download CV",
  sendRequest: "See inside a real system. Pick an action:",
  sendRequestLabel: "Pick an action to follow through a system",
  seeHow: "See how this system works",
  route: "Route",
  about: {
    "title": "I build it, launch it and keep it running",
    "paragraphs": [
      "I'm Mostafa. I started in IT support, fixing computers, networks and user accounts. Working next to the people who use software every day still shapes how I build it: clear screens, and no surprises.",
      "Then I moved to front-end development, including a year on the corporate website of Contact Financial Holding. Today I'm a software engineer at A2Z, a Saudi marketing agency. I built the platform its teams use for attendance, payroll, tasks and sales, and I look after the server it runs on.",
      "I use AI tools in my daily work and build AI features into the products themselves, like an assistant that understands spoken Egyptian Arabic. Whether you need one website or a full system, you work with one person from the first idea to launch and after it."
    ],
    "facts": [
      [
        "Based in",
        "New Cairo, Egypt"
      ],
      [
        "Experience",
        "3+ years building web applications"
      ],
      [
        "Studied",
        "Bachelor's in Computer Science, Very Good"
      ],
      [
        "Available for",
        "Full-time roles and freelance projects"
      ]
    ]
  },
  systemsTitle: "Systems that run a business",
  systemsIntro: "Payroll, sales, phone calls, online orders. Follow the dot in each one to see what happens behind the screen.",
  how: "See how it works",
  websitesTitle: "Live websites I've worked on",
  visit: "Visit site",
  builtWith: "Built with",
  themeName: "Deshavoo store theme",
  themeStatus: "In progress",
  themeText: "A fashion store theme I'm building with Next.js, TypeScript and Tailwind CSS. Play the video for a first look.",
  themeVideo: "Screen recording of the Deshavoo fashion store theme",
  experienceTitle: "From the help desk to the whole stack",
  experienceIntro: "Every job added a layer: computers and networks first, then interfaces, then complete systems.",
  skillsTitle: "Tools I work with",
  education: "Education",
  degree: "Bachelor's Degree in Computer Science",
  school: "Overall grade: Very Good. 2020 to 2024",
  courses:
    "Data structures and algorithms, OOP, database systems, operating systems, computer networks (CCNA basics) and software engineering.",
  certifications: "Certifications",
  contactTitle: "Tell me what you need built",
  contactIntro: "I'm open to full-time roles and freelance projects. Tell me what you have in mind and I'll reply by email.",
  cvPdf: "Download CV (PDF)",
  place: "New Cairo, Egypt",
  form: {
    stops: ["Project", "Details", "You", "Sent"],
    kind: "What is it about?",
    kinds: [
      { label: "Website", hint: "What's the business, and do you already have a design or content?" },
      { label: "Online store", hint: "What do you sell, and how do you want to take payments?" },
      { label: "Full system", hint: "What does your team do by hand today that the system should handle?" },
      { label: "Job offer", hint: "What's the role, the stack, and is it remote or on site?" },
      { label: "Something else", hint: "A few lines are enough to start." },
    ],
    message: "What do you need?",
    hint: "A few lines are enough to start.",
    name: "Your name",
    email: "Your email",
    errors: {
      message: "Write a line or two about what you need.",
      name: "Enter your name.",
      email: "Enter an email like name@example.com.",
    },
    send: "Send message",
    sending: "Sending",
    sentTitle: "Message sent",
    sentText: "I'll reply to",
    again: "Send another message",
    failed: "The message didn't send. Your text is still here.",
    byEmail: "Send it by email instead",
  },
  whatsapp: { label: "Message me on WhatsApp", text: "Hi Mostafa, I saw your portfolio and I'd like to talk about a project." },
  photo: "Portrait of Mostafa Hadeer",
  copyEmail: { copy: "Copy", copied: "Copied" },
  footer: {
    line: "You bring the idea. I build the whole system.",
    map: "Sections",
    contact: "Contact",
    live: "Live websites",
    allSites: "All websites",
    more: "More about me",
    top: "Back to top",
  },
  gallery: { shots: "Screenshots of", shot: "screenshot", of: "of", previous: "Previous screenshot of", next: "Next screenshot of" },
  allSystems: "All systems",
  inside: "Inside the system",
  live: "See them live",
  visitName: "Visit",
  whatItDoes: "What it does",
  nextSystem: "Next system",
  comma: ", ",
};

const ar: typeof en = {
  name: "مصطفى هدير",
  title: "مهندس برمجيات | مطوّر Full-Stack",
  metaTitle: "مصطفى هدير | مهندس برمجيات ومطوّر Full-Stack",
  metaDescription:
    "مصطفى هدير، مهندس برمجيات ومطوّر Full-Stack في القاهرة الجديدة، مصر. أكثر من 3 سنوات في بناء تطبيقات الويب بـ React وNext.js وNestJS وPostgreSQL، من قاعدة البيانات إلى النشر.",
  skip: "انتقل إلى المحتوى",
  home: "Deshavoo، الصفحة الرئيسية",
  mainNav: "القائمة الرئيسية",
  menu: "القائمة",
  openMenu: "افتح القائمة",
  theme: "بدّل بين الوضع الفاتح والداكن",
  language: "اللغة",
  nav: { about: "عني", systems: "الأنظمة", websites: "المواقع", experience: "الخبرات", skills: "المهارات" },
  contactMe: "تواصل معي",
  h1: "منك الفكرة، ومني النظام كاملًا",
  intro: "أنا مهندس برمجيات Full-Stack. أصمم قاعدة البيانات، وأبني الموقع أو التطبيق الذي يستخدمه فريقك وعملاؤك، ثم أنشره وأحافظ على تشغيله.",
  seeWork: "شاهد أعمالي",
  downloadCv: "السيرة الذاتية",
  sendRequest: "شاهد نظامًا حقيقيًا من الداخل. اختر عملية:",
  sendRequestLabel: "اختر عملية لتتبع مسارها داخل النظام",
  seeHow: "شاهد كيف يعمل هذا النظام",
  route: "المسار",
  about: {
    "title": "أبني النظام، وأطلقه، وأحافظ على تشغيله",
    "paragraphs": [
      "أنا مصطفى. بدأت في الدعم الفني: أجهزة وشبكات وحسابات مستخدمين. والعمل بجانب من يستخدمون البرامج كل يوم ما زال يؤثر في طريقة بنائي لها: شاشات واضحة، ومن دون مفاجآت.",
      "بعدها انتقلت إلى تطوير الواجهات، ومنها عام كامل على موقع شركة Contact Financial Holding. واليوم أعمل مهندس برمجيات في A2Z، وهي وكالة تسويق سعودية. بنيت المنصة التي تستخدمها فرقها في الحضور والرواتب والمهام والمبيعات، وأتولى الخادم الذي تعمل عليه.",
      "أستخدم أدوات الذكاء الاصطناعي في عملي اليومي، وأضيفها إلى الأنظمة نفسها، مثل مساعد يفهم العامية المصرية بالصوت. وسواء احتجت موقعًا واحدًا أو نظامًا كاملًا، ستعمل مع شخص واحد من أول فكرة حتى الإطلاق وما بعده."
    ],
    "facts": [
      [
        "المكان",
        "القاهرة الجديدة، مصر"
      ],
      [
        "الخبرة",
        "أكثر من 3 سنوات في بناء تطبيقات الويب"
      ],
      [
        "الدراسة",
        "بكالوريوس علوم حاسب، جيد جدًا"
      ],
      [
        "متاح لـ",
        "وظائف بدوام كامل ومشاريع حرة"
      ]
    ]
  },
  systemsTitle: "أنظمة تدير العمل اليومي",
  systemsIntro: "رواتب ومبيعات ومكالمات وطلبات. تابع النقطة في كل نظام لترى ما يحدث خلف الشاشة.",
  how: "شاهد كيف يعمل",
  websitesTitle: "مواقع منشورة عملت عليها",
  visit: "زيارة الموقع",
  builtWith: "التقنيات:",
  themeName: "قالب متجر Deshavoo",
  themeStatus: "قيد التطوير",
  themeText: "قالب متجر أزياء أعمل عليه بـ Next.js وTypeScript وTailwind CSS. شغّل التسجيل لنظرة أولى.",
  themeVideo: "تسجيل شاشة لقالب متجر الأزياء Deshavoo",
  experienceTitle: "من الدعم التقني إلى بناء الأنظمة كاملة",
  experienceIntro: "كل وظيفة أضافت طبقة جديدة: الأجهزة والشبكات أولًا، ثم الواجهات، ثم الأنظمة الكاملة.",
  skillsTitle: "الأدوات التي أعمل بها",
  education: "التعليم",
  degree: "بكالوريوس علوم حاسب",
  school: "التقدير العام: جيد جدًا. من 2020 إلى 2024",
  courses: "هياكل البيانات والخوارزميات، والبرمجة كائنية التوجه، وقواعد البيانات، وأنظمة التشغيل، وشبكات الحاسب (أساسيات CCNA)، وهندسة البرمجيات.",
  certifications: "الشهادات",
  contactTitle: "أخبرني بما تريد بناءه",
  contactIntro: "متاح للوظائف بدوام كامل والمشاريع الحرة. اكتب لي ما تفكر فيه، وسأرد عليك بالبريد.",
  cvPdf: "تحميل السيرة الذاتية (PDF بالإنجليزية)",
  place: "القاهرة الجديدة، مصر",
  form: {
    stops: ["المشروع", "التفاصيل", "بياناتك", "أُرسلت"],
    kind: "ما موضوع رسالتك؟",
    kinds: [
      { label: "موقع", hint: "ما نشاطك؟ وهل لديك تصميم أو محتوى جاهز؟" },
      { label: "متجر إلكتروني", hint: "ماذا تبيع؟ وكيف تريد استلام المدفوعات؟" },
      { label: "نظام كامل", hint: "ما الذي ينجزه فريقك يدويًا اليوم وتريد أن يتولاه النظام؟" },
      { label: "عرض وظيفة", hint: "ما الدور والتقنيات؟ وهل العمل عن بُعد أم من المقر؟" },
      { label: "شيء آخر", hint: "تكفي بضعة أسطر للبداية." },
    ],
    message: "ما الذي تحتاجه؟",
    hint: "تكفي بضعة أسطر للبداية.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    errors: {
      message: "اكتب سطرًا أو سطرين عما تحتاجه.",
      name: "اكتب اسمك.",
      email: "اكتب بريدًا مثل name@example.com.",
    },
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال",
    sentTitle: "أُرسلت الرسالة",
    sentText: "سيصلك الرد على",
    again: "إرسال رسالة أخرى",
    failed: "لم تُرسل الرسالة، ونصها ما زال هنا.",
    byEmail: "أرسلها بالبريد بدلًا من ذلك",
  },
  whatsapp: { label: "راسلني على واتساب", text: "مرحبًا مصطفى، شاهدت أعمالك وأريد التحدث معك عن مشروع." },
  photo: "صورة مصطفى هدير",
  copyEmail: { copy: "نسخ", copied: "تم النسخ" },
  footer: {
    line: "منك الفكرة، ومني النظام كاملًا",
    map: "الأقسام",
    contact: "التواصل",
    live: "مواقع منشورة",
    allSites: "كل المواقع",
    more: "المزيد عني",
    top: "العودة إلى الأعلى",
  },
  gallery: { shots: "لقطات من", shot: "لقطة", of: "من", previous: "اللقطة السابقة من", next: "اللقطة التالية من" },
  allSystems: "كل الأنظمة",
  inside: "النظام من الداخل",
  live: "شاهدهما مباشرة",
  visitName: "زيارة",
  whatItDoes: "ما يقدمه النظام",
  nextSystem: "النظام التالي",
  comma: "، ",
};

export type Ui = typeof en;
export const ui: Record<Lang, Ui> = { en, ar };
