// Portfolio website behavior
const translations = {
  ar: {
    "hero.eyebrow": "Digital Brand Designer & Web Developer",
    "hero.title": "مصمم هويات العلامات التجارية ومطور ويب رقمي",
    "hero.text": "أجمع بين الدقة والتنظيم اللذين اكتسبتهما من العمل في بيئة الموانئ والعمليات التجارية بـ Tanger Med، وبين الإبداع في تصميم الهويات البصرية وتطوير المواقع والتجارب الرقمية. أهدف إلى تقديم حلول احترافية تجمع بين الجمالية والوظيفة، وتعزز حضور العلامات التجارية وثقة عملائها.",
    "hero.primaryBtn": "تصفح أعمالي",
    "hero.secondaryBtn": "تواصل معي",
    "hero.meta1": "خبرة ميدانية في الموانئ",
    "hero.meta2": "مصمم مستقل ومبدع رقمي",
    "hero.meta3": "متعدد اللغات",
    "hero.role": "Digital Brand Designer & Web Developer",
    "hero.statYears": "سنوات خبرة",
    "hero.statProjects": "مشاريع",
    "about.eyebrow": "من أنا",
    "about.title": "مبدع رقمي ومطور ويب يجمع بين التفكير الإبداعي والحلول التقنية.",
    "about.paragraph1": "أنا حمزة ر، مبدع رقمي ومطور ويب مستقل، أجمع بين التفكير الإبداعي والحلول التقنية لتطوير تجارب رقمية ذات قيمة.",
    "about.paragraph2": "أعمل على تطوير المواقع الإلكترونية، بناء الهويات التجارية، تصميم التجارب البصرية، وصناعة المحتوى الرقمي. كما أستكشف إمكانيات الذكاء الاصطناعي والأدوات الحديثة لتسريع العمل وتحسين جودة النتائج.",
    "about.paragraph3": "تجاربي المهنية والتقنية المتنوعة، من العمل في Tanger Med وEurogate إلى خلفيتي في نجارة الألومنيوم، ساهمت في بناء شخصية عملية تهتم بالدقة والتنظيم والتفاصيل.",
    "about.paragraph4": "أؤمن بأن التطور الرقمي رحلة مستمرة، وأسعى إلى توسيع مهاراتي وتقديم أعمال تجمع بين الإبداع والوظيفة والتكنولوجيا.",
    "services.eyebrow": "خدماتي",
    "services.title": "حلول تصميمية متكاملة لكل مرحلة من علامتك.",
    "services.card1.title": "تصميم الهوية البصرية واللوجوهات",
    "services.card1.text": "تصميم هوية بصرية متكاملة، شعارات، أنماط مرئية، وتطبيقات احترافية عبر Mockups ثلاثية الأبعاد.",
    "services.card2.title": "تصميم واجهات وصفحات الهبوط",
    "services.card2.text": "تصميم واجهات حديثة، تنسيق صفحات هبوط فعالة، وتجربة مستخدم متوازنة بين الجمال والوضوح.",
    "services.card3.title": "إعلانات السوشيال ميديا",
    "services.card3.text": "تصميم منشورات، ستوريات، إعلانات، وبوستات جاهزة للنشر عبر المنصات الرقمية.",
    "services.card4.title": "كتابة السير الذاتية والمحتوى التسويقي",
    "services.card4.text": "صياغة سيرة ذاتية احترافية، كتابة محتوى تسويقي، ورسائل بصرية تركز على التميز والوضوح.",
    "portfolio.eyebrow": "معرض الأعمال",
    "portfolio.title": "أحدث المشاريع والإنجازات.",
    "skills.eyebrow": "مهاراتي وأدواتي",
    "skills.title": "التصميم، التشغيل، واللغة في خدمة المشاريع.",
    "skills.text": "أعمل على خلق حلول مرئية عملية تعزز الهوية وتجربة المستخدم، مع توازن بين البعد الفني والبصري والفهم العملي في بيئات تشغيلية متنوعة.",
    "skills.designTools": "أدوات التصميم",
    "skills.fieldSkills": "مهارات ميدانية وتقنية",
    "skills.portOperations": "عمليات الموانئ",
    "skills.containerInspection": "فحص الحاويات",
    "skills.multilingual": "متعدد اللغات",
    "contact.eyebrow": "تواصل",
    "contact.title": "دعنا نبني شيئًا مميزًا معًا.",
    "contact.text": "إذا كنت تحتاج هوية بصرية، تصميم منشورات، أو صفحة هبوط أنيقة وواضحة، يمكنني مساعدتك في تحويل الفكرة إلى تجربة بصرية قوية.",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "الرسالة",
    "contact.submit": "إرسال",
    "nav.about": "عنّي",
    "nav.services": "الخدمات",
    "nav.portfolio": "أعمالي",
    "nav.skills": "مهاراتي",
    "nav.contact": "تواصل",
    "contact.sent": "تم الإرسال",
    "contact.namePlaceholder": "أدخل اسمك",
    "contact.messagePlaceholder": "اكتب رسالتك...",
    "contact.sending": "جارٍ الإرسال...",
    "contact.success": "تم إرسال رسالتك بنجاح. سأرد عليك قريبًا.",
    "contact.error": "تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلني عبر البريد الإلكتروني."
  },
  en: {
    "hero.eyebrow": "Digital Brand Designer & Web Developer",
    "hero.title": "Hamza — Digital Brand Designer & Web Developer",
    "hero.text": "I combine the precision and organizational skills gained from working in port and trade operations at Tanger Med with creativity in brand identity design, web development, and digital experiences. My goal is to create professional solutions that balance visual appeal and functionality while strengthening brand presence and customer trust.",
    "hero.primaryBtn": "View my work",
    "hero.secondaryBtn": "Contact me",
    "hero.meta1": "Hands-on port experience",
    "hero.meta2": "Freelance designer & digital creator",
    "hero.meta3": "Multilingual",
    "hero.role": "Digital Brand Designer & Web Developer",
    "hero.statYears": "Years of experience",
    "hero.statProjects": "Projects",
    "about.eyebrow": "About me",
    "about.title": "A digital creative and web developer combining creative thinking with technical solutions.",
    "about.paragraph1": "I'm Hamza R., an independent digital creative and web developer, combining creative thinking with technical solutions to build meaningful digital experiences.",
    "about.paragraph2": "My work focuses on website development, brand identity creation, visual experience design, and digital content creation. I also explore the potential of artificial intelligence and modern tools to streamline workflows and improve the quality of results.",
    "about.paragraph3": "My diverse professional and technical background, from working in environments such as Tanger Med and Eurogate to my experience in aluminum carpentry, has shaped my practical mindset and strengthened my attention to detail, organization, and precision.",
    "about.paragraph4": "I believe digital growth is a continuous journey, and I strive to expand my skills and create work that brings together creativity, functionality, and technology.",
    "services.eyebrow": "Services",
    "services.title": "Complete design solutions for every stage of your brand.",
    "services.card1.title": "Brand Identity & Logo Design",
    "services.card1.text": "Complete visual identities, logos, visual patterns, and professional applications through 3D mockups.",
    "services.card2.title": "Interface & Landing Page Design",
    "services.card2.text": "Modern interface design, effective landing pages, and a user experience that balances beauty and clarity.",
    "services.card3.title": "Social Media Ads",
    "services.card3.text": "Posts, stories, ads, and ready-to-publish content for digital platforms.",
    "services.card4.title": "CV Writing & Marketing Content",
    "services.card4.text": "Professional CV writing, marketing content, and visual messages focused on distinction and clarity.",
    "portfolio.eyebrow": "Portfolio",
    "portfolio.title": "Latest projects and achievements.",
    "skills.eyebrow": "Skills & tools",
    "skills.title": "Design, operations, and language at the service of projects.",
    "skills.text": "I create practical visual solutions that strengthen identity and user experience, balancing artistic skill with hands-on understanding of different operational environments.",
    "skills.designTools": "Design tools",
    "skills.fieldSkills": "Field & technical skills",
    "skills.portOperations": "Port Operations",
    "skills.containerInspection": "Container Inspection",
    "skills.multilingual": "Multilingual",
    "contact.eyebrow": "Contact",
    "contact.title": "Let's build something special together.",
    "contact.text": "If you need a brand identity, social media designs, or a clean and clear landing page, I can help you turn your idea into a strong visual experience.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.submit": "Send",
    "contact.sent": "Sent",
    "contact.namePlaceholder": "Enter your name",
    "contact.messagePlaceholder": "Write your message...",
    "contact.sending": "Sending...",
    "contact.success": "Your message was sent. I'll reply soon.",
    "contact.error": "Your message could not be sent. Please try again or email me directly.",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.skills": "Skills",
    "nav.contact": "Contact"
  },
  de: {
    "hero.eyebrow": "Designer für digitale Markenidentitäten & Webentwickler",
    "hero.title": "Designer für digitale Markenidentitäten & Webentwickler",
    "hero.text": "Ich verbinde die Präzision und das Organisationstalent, die ich durch meine Arbeit im Hafen- und Handelsumfeld von Tanger Med erworben habe, mit Kreativität in den Bereichen Markenidentität, Webentwicklung und digitale Erlebnisse. Mein Ziel ist es, professionelle Lösungen zu schaffen, die Ästhetik und Funktionalität vereinen und die Markenpräsenz sowie das Vertrauen der Kunden stärken.",
    "hero.primaryBtn": "Meine Arbeiten",
    "hero.secondaryBtn": "Kontakt aufnehmen",
    "hero.meta1": "Praxis in Hafenbetrieben",
    "hero.meta2": "Selbstständiger Designer & Kreativer",
    "hero.meta3": "Mehrsprachig",
    "hero.role": "Designer für digitale Markenidentitäten & Webentwickler",
    "hero.statYears": "Jahre Erfahrung",
    "hero.statProjects": "Projekte",
    "about.eyebrow": "Über mich",
    "about.title": "Digital Creative und Webentwickler – ich verbinde kreatives Denken mit technischen Lösungen.",
    "about.paragraph1": "Ich bin Hamza R, unabhängiger Digital Creative und Webentwickler. Ich verbinde kreatives Denken mit technischen Lösungen, um digitale Erlebnisse mit echtem Mehrwert zu schaffen.",
    "about.paragraph2": "Meine Arbeit umfasst die Entwicklung von Websites, den Aufbau von Markenidentitäten, die Gestaltung visueller Erlebnisse und die Erstellung digitaler Inhalte. Außerdem beschäftige ich mich mit den Möglichkeiten künstlicher Intelligenz und moderner Tools, um Arbeitsabläufe effizienter zu gestalten und die Qualität der Ergebnisse zu verbessern.",
    "about.paragraph3": "Meine vielfältigen beruflichen und technischen Erfahrungen – von meiner Tätigkeit in Arbeitsumgebungen wie Tanger Med und Eurogate bis hin zu meinem Hintergrund im Aluminiumbau – haben meine praktische Denkweise geprägt und meine Fähigkeiten in den Bereichen Genauigkeit, Organisation und Detailorientierung gestärkt.",
    "about.paragraph4": "Ich betrachte die digitale Entwicklung als einen kontinuierlichen Prozess und möchte meine Fähigkeiten stetig erweitern, um kreative, funktionale und technologieorientierte Arbeiten zu schaffen.",
    "services.eyebrow": "Leistungen",
    "services.title": "Umfassende Designlösungen für jede Phase Ihrer Marke.",
    "services.card1.title": "Logo & visuelle Identität",
    "services.card1.text": "Entwicklung einer vollständigen visuellen Markenidentität, Logos, Stilrichtlinien und professioneller Mockups in 3D.",
    "services.card2.title": "Landingpage & UI-Design",
    "services.card2.text": "Moderne Interface-Designs, optimierte Landingpages und ein ausgewogenes Nutzererlebnis zwischen Ästhetik und Klarheit.",
    "services.card3.title": "Social-Media-Design",
    "services.card3.text": "Design von Postern, Stories, Anzeigen und visuellen Assets für digitale Kampagnen und Plattformen.",
    "services.card4.title": "Lebenslauf & Content Creation",
    "services.card4.text": "Professionelle Lebenslauf- und Bewerbungsgestaltung, Marketingcopy und visuelle Botschaften mit Fokus auf Klarheit und Wirkung.",
    "portfolio.eyebrow": "Portfolio",
    "portfolio.title": "Neueste Projekte und Erfolge.",
    "skills.eyebrow": "Fähigkeiten & Tools",
    "skills.title": "Design, Praxis und Sprache im Service Ihrer Projekte.",
    "skills.text": "Ich schaffe visuelle Lösungen, die Identität und Nutzererfahrung stärken und gleichzeitig die praktische Umsetzung in verschiedenen betrieblichen Umgebungen berücksichtigen.",
    "skills.designTools": "Design-Tools",
    "skills.fieldSkills": "Technische & praktische Fähigkeiten",
    "skills.portOperations": "Hafenbetrieb",
    "skills.containerInspection": "Containerinspektion",
    "skills.multilingual": "Mehrsprachig",
    "contact.eyebrow": "Kontakt",
    "contact.title": "Lassen Sie uns gemeinsam etwas Besonderes schaffen.",
    "contact.text": "Wenn Sie eine starke visuelle Identität, Social-Media-Design oder eine saubere Landingpage benötigen, unterstütze ich Sie dabei, Ihre Idee in ein starkes digitales Erlebnis zu verwandeln.",
    "contact.name": "Name",
    "contact.email": "E-Mail",
    "contact.message": "Nachricht",
    "contact.submit": "Senden",
    "nav.about": "Über mich",
    "nav.services": "Leistungen",
    "nav.portfolio": "Projekte",
    "nav.skills": "Fähigkeiten",
    "nav.contact": "Kontakt",
    "contact.sent": "Gesendet",
    "contact.namePlaceholder": "Namen eingeben",
    "contact.messagePlaceholder": "Nachricht schreiben...",
    "contact.sending": "Wird gesendet...",
    "contact.success": "Ihre Nachricht wurde gesendet. Ich melde mich bald.",
    "contact.error": "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir per E-Mail."
  },
  fr: {
    "hero.eyebrow": "Designer d’identité de marque digitale & développeur web",
    "hero.title": "Designer d’identité de marque digitale & Développeur web",
    "hero.text": "J’associe la rigueur et le sens de l’organisation acquis dans l’environnement portuaire et les opérations commerciales de Tanger Med à ma créativité dans la conception d’identités visuelles, le développement web et les expériences numériques. Mon objectif est de créer des solutions professionnelles alliant esthétique et fonctionnalité, tout en renforçant la présence des marques et la confiance de leurs clients.",
    "hero.primaryBtn": "Voir mes projets",
    "hero.secondaryBtn": "Me contacter",
    "hero.meta1": "Expérience terrain portuaire",
    "hero.meta2": "Designer freelance & créateur digital",
    "hero.meta3": "Multilingue",
    "hero.role": "Designer d’identité de marque digitale & développeur web",
    "hero.statYears": "Années d'expérience",
    "hero.statProjects": "Projets",
    "about.eyebrow": "À propos",
    "about.title": "Créatif numérique et développeur web, j’associe réflexion créative et solutions techniques.",
    "about.paragraph1": "Je suis Hamza R, créatif numérique indépendant et développeur web. J'associe la réflexion créative aux solutions techniques pour concevoir des expériences numériques à forte valeur ajoutée.",
    "about.paragraph2": "Mon travail porte sur le développement de sites web, la création d'identités de marque, la conception d'expériences visuelles et la production de contenu numérique. J'explore également le potentiel de l'intelligence artificielle et des outils modernes afin d'optimiser les processus de travail et d'améliorer la qualité des résultats.",
    "about.paragraph3": "Mon parcours professionnel et technique varié, allant de mes expériences dans des environnements tels que Tanger Med et Eurogate à mon expérience en menuiserie aluminium, a développé mon esprit pratique ainsi que mon sens de la précision, de l'organisation et du détail.",
    "about.paragraph4": "Je considère le développement numérique comme un apprentissage continu et je cherche constamment à élargir mes compétences pour créer des projets qui allient créativité, fonctionnalité et technologie.",
    "services.eyebrow": "Services",
    "services.title": "Des solutions de design complètes à chaque étape de votre marque.",
    "services.card1.title": "Identité visuelle & logo",
    "services.card1.text": "Identité visuelle complète, logos, systèmes graphiques et applications professionnelles en mockups 3D.",
    "services.card2.title": "Interfaces & landing pages",
    "services.card2.text": "Design d'interfaces modernes, landing pages efficaces et expérience utilisateur équilibrée entre beauté et lisibilité.",
    "services.card3.title": "Publicités réseaux sociaux",
    "services.card3.text": "Posts, stories, annonces et contenus prêts à publier sur les plateformes digitales.",
    "services.card4.title": "Rédaction de CV & contenu marketing",
    "services.card4.text": "CV professionnel, contenu marketing et messages visuels centrés sur la clarté et la distinction.",
    "portfolio.eyebrow": "Portfolio",
    "portfolio.title": "Les derniers projets et réalisations.",
    "skills.eyebrow": "Compétences & outils",
    "skills.title": "Design, terrain et langues au service des projets.",
    "skills.text": "Je crée des solutions visuelles concrètes qui renforcent l'identité et l'expérience utilisateur, en équilibrant sens artistique, lisibilité et compréhension des environnements opérationnels.",
    "skills.designTools": "Outils de design",
    "skills.fieldSkills": "Compétences terrain & techniques",
    "skills.portOperations": "Opérations portuaires",
    "skills.containerInspection": "Inspection des conteneurs",
    "skills.multilingual": "Multilingue",
    "contact.eyebrow": "Contact",
    "contact.title": "Construisons ensemble quelque chose de marquant.",
    "contact.text": "Besoin d'une identité visuelle, de créations pour les réseaux sociaux ou d'une landing page claire et soignée ? Je peux transformer votre idée en expérience visuelle forte.",
    "contact.name": "Nom",
    "contact.email": "E-mail",
    "contact.message": "Message",
    "contact.submit": "Envoyer",
    "contact.sent": "Envoyé",
    "contact.namePlaceholder": "Saisissez votre nom",
    "contact.messagePlaceholder": "Écrivez votre message...",
    "contact.sending": "Envoi en cours...",
    "contact.success": "Votre message a bien été envoyé. Je réponds rapidement.",
    "contact.error": "Le message n'a pas pu être envoyé. Réessayez ou écrivez-moi directement par e-mail.",
    "nav.about": "À propos",
    "nav.services": "Services",
    "nav.portfolio": "Projets",
    "nav.skills": "Compétences",
    "nav.contact": "Contact"
  }
};

const body = document.body;
const langButtons = document.querySelectorAll('.lang-btn');
const elements = document.querySelectorAll('[data-i18n]');
const navLinks = document.querySelectorAll('.main-nav a');
const lightbox = document.getElementById('lightbox');
const closeLightbox = document.querySelector('.close-lightbox');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const SUPPORTED_LANGS = ['ar', 'en', 'de', 'fr'];
let formStatusKey = null;
let formStatusIsError = false;

function setFormStatus(key, isError = false) {
  formStatusKey = key;
  formStatusIsError = isError;
  renderFormStatus();
}

function renderFormStatus() {
  if (!formStatus) return;
  formStatus.textContent = formStatusKey ? translations[currentLang][formStatusKey] : '';
  formStatus.classList.toggle('error', Boolean(formStatusKey) && formStatusIsError);
}
let currentLang = 'ar';

function getInitialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (e) {}
  return 'ar';
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  try {
    localStorage.setItem('lang', lang);
  } catch (e) {}

  const t = translations[lang];

  const navKeys = ['nav.about', 'nav.services', 'nav.portfolio', 'nav.skills', 'nav.contact'];
  navLinks.forEach((link, i) => {
    if (navKeys[i]) link.textContent = t[navKeys[i]];
  });

  const footerLinks = document.querySelectorAll('.footer-links a');
  const footerKeys = ['nav.about', 'nav.portfolio', 'nav.contact'];
  footerLinks.forEach((link, i) => {
    if (footerKeys[i]) link.textContent = t[footerKeys[i]];
  });

  elements.forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key]) {
      el.setAttribute('placeholder', t[key]);
    }
  });

  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  renderFormStatus();
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

closeLightbox.addEventListener('click', () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const resetLabel = () => {
    submitButton.textContent = translations[currentLang]['contact.submit'];
  };

  submitButton.disabled = true;
  submitButton.textContent = translations[currentLang]['contact.sending'];
  setFormStatus(null);

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error('Form request failed: ' + response.status);
    }

    contactForm.reset();
    submitButton.textContent = translations[currentLang]['contact.sent'];
    setFormStatus('contact.success');
    setTimeout(resetLabel, 2000);
  } catch (error) {
    console.error(error);
    resetLabel();
    setFormStatus('contact.error', true);
  } finally {
    submitButton.disabled = false;
  }
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

setLanguage(getInitialLanguage());

const themeToggleBtn = document.getElementById('theme-toggle');

// التحقق من الثيم المخزن مسبقاً
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
        document.body.classList.toggle('light-mode');
        
        let theme = 'dark';
        if (document.body.classList.contains('light-mode')) {
            theme = 'light';
        }
        localStorage.setItem('theme', theme);
    });
}

/* ===== Mobile header menus (hamburger + language dropdown) ===== */
(function () {
  const menuBtn = document.getElementById('menuToggle');
  const langBtn = document.getElementById('langToggle');
  const nav = document.querySelector('.main-nav');
  const langBox = document.querySelector('.lang-switch');
  if (!menuBtn || !langBtn || !nav || !langBox) return;

  const label = langBtn.querySelector('.lang-toggle-label');
  const syncLabel = () => {
    const active = document.querySelector('.lang-btn.active');
    label.textContent = ((active && active.dataset.lang) || 'ar').toUpperCase();
  };

  function setOpen(btn, panel, open) {
    panel.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeAll() {
    setOpen(menuBtn, nav, false);
    setOpen(langBtn, langBox, false);
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !nav.classList.contains('open');
    closeAll();
    setOpen(menuBtn, nav, willOpen);
  });
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !langBox.classList.contains('open');
    closeAll();
    setOpen(langBtn, langBox, willOpen);
  });

  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeAll));
  document.querySelectorAll('.lang-btn').forEach((b) =>
    b.addEventListener('click', () => {
      setTimeout(syncLabel, 0);
      closeAll();
    })
  );
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  nav.id = nav.id || 'mainNav';
  langBox.id = langBox.id || 'langSwitch';
  syncLabel();
})();



/* ===== Cursor glow for the animated background ===== */
(function () {
  const fx = document.querySelector('.bg-fx');
  if (!fx) return;
  const glow = fx.querySelector('.cursor-glow');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!glow || !fine || calm) return;

  let x = -999, y = -999, ticking = false;
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    fx.classList.add('has-pointer');
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        fx.style.setProperty('--mx', x + 'px');
        fx.style.setProperty('--my', y + 'px');
        ticking = false;
      });
    }
  }, { passive: true });
  document.addEventListener('pointerleave', () => fx.classList.remove('has-pointer'));
})();