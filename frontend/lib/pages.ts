import type { Lang } from "./translations";

export type Pages = {
  footer: {
    role: string;
    techStack: string;
    location: string;
    locationText: string;
    rights: string;
    tagline: string;
  };
  about: {
    highlights: { label: string; desc: string }[];
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    groups: { title: string; items: string[] }[];
    languagesTitle: string;
    languages: string[];
  };
  skillsPage: {
    eyebrow: string;
    title: string;
    text: string;
    core: string;
    items: { title: string; description: string; useCases: string[] }[];
    techTitle: string;
    categories: string[];
  };
  contact: {
    title: string;
    text: string;
    emailTitle: string;
    fastTitle: string;
    fastText: string;
    availTitle: string;
    availText: string;
  };
  form: {
    name: string;
    namePh: string;
    email: string;
    emailPh: string;
    company: string;
    companyPh: string;
    phone: string;
    phonePh: string;
    projectType: string;
    types: { value: string; label: string }[];
    budget: string;
    budgetPh: string;
    timeframe: string;
    timeframePh: string;
    description: string;
    descriptionPh: string;
    submit: string;
    sending: string;
    success: string;
    degraded: string;
    tooMany: string;
    server: string;
    unreachable: string;
    generic: string;
    fields: Record<string, string>;
  };
};

const TYPE_VALUES = [
  "Odoo",
  "Python",
  "Django",
  "Flask",
  "API / Integration",
  "KI / Chatbot",
  "Automatisierung",
  "Digitalisierung",
  "Andere",
];

const typesOf = (labels: string[]) =>
  TYPE_VALUES.map((value, i) => ({ value, label: labels[i] }));

const MAIL = "tadib24@gmail.com";

const de: Pages = {
  footer: {
    role: "Freelance Odoo Developer & Python Backend Engineer",
    techStack: "Tech Stack",
    location: "Standort",
    locationText: "Düsseldorf, NRW · Offen für Remote",
    rights: "Alle Rechte vorbehalten.",
    tagline: "Softwareentwickler aus Düsseldorf",
  },
  about: {
    highlights: [
      { label: "5+ Jahre", desc: "Erfahrung in der Softwareentwicklung" },
      { label: "2+ Jahre", desc: "Spezialisierung auf Odoo 16" },
      { label: "33 Gesellschaften", desc: "Erfahrung mit Multi-Company-ERP" },
      { label: "5 Enterprise-Systeme", desc: "Komplexe Integrationen" },
    ],
    eyebrow: "Profil",
    title: "Enterprise-Entwickler mit breiter Expertise",
    p1: "Ich bin ein ergebnisorientierter Entwickler mit Fokus auf Odoo-Lösungen und Python-Backend-Systeme. Meine Stärke liegt darin, komplexe ERP-Anforderungen in skalierbare, wartbare Architekturen zu übersetzen.",
    p2: "Bei EMKA arbeite ich als Odoo Developer & Integration Lead und bin verantwortlich für die Architektur und Umsetzung von 10+ Custom-Modulen sowie die technische Leitung von Enterprise-Integrationen mit externen Systemen.",
    groups: [
      {
        title: "ERP & Plattform",
        items: [
          "Odoo 16 (Custom Module, ORM, QWeb, Odoo.sh)",
          "Multi-Company-Design",
          "SAP DMS",
        ],
      },
      {
        title: "Backend & APIs",
        items: ["Python 3.12", "Django, Flask", "REST API Design", "PostgreSQL"],
      },
      {
        title: "Integration & Middleware",
        items: [
          "Lobster Data Platform (ETL/ELT)",
          "REST/XML-RPC APIs",
          "System-to-System-Integration",
          "Middleware-Architektur",
        ],
      },
      {
        title: "DevOps & Tools",
        items: ["Git, Odoo.sh", "Docker", "Agile / Scrum", "Postman, VS Code"],
      },
    ],
    languagesTitle: "Sprachen",
    languages: [
      "Deutsch (Muttersprache)",
      "Arabisch (Muttersprache)",
      "Englisch (C1)",
      "Französisch (C1)",
    ],
  },
  skillsPage: {
    eyebrow: "Kompetenzen",
    title: "Spezialisiert auf Enterprise-Lösungen",
    text: "Meine Expertise liegt in der Architektur komplexer, produktiver Systeme für Unternehmen mit anspruchsvollen Anforderungen.",
    core: "Kern",
    items: [
      {
        title: "Odoo-ERP-Entwicklung",
        description:
          "Custom-Odoo-Module, Workflows, Berichte und Multi-Company-Umgebungen. Architektur für komplexe Geschäftsprozesse in Produktions-, Handels- und Dienstleistungsunternehmen.",
        useCases: ["Custom-Module", "Workflow-Automatisierung", "Multi-Company-Design"],
      },
      {
        title: "Python-Backend & APIs",
        description:
          "Django, Flask und REST-APIs für robuste Backend-Systeme. Datenbankdesign, Query-Optimierung und Anbindung von Drittsystemen.",
        useCases: ["Django/Flask", "REST-APIs", "PostgreSQL"],
      },
      {
        title: "Enterprise-Integrationen",
        description:
          "Anbindung von Odoo an externe Systeme (ERP, MES, QM, Zoll). Lobster Data Platform, Middleware-Design und ETL/ELT-Orchestrierung.",
        useCases: ["System-to-System-Integration", "Datenfluss-Architektur", "API-Gateways"],
      },
      {
        title: "KI-Automatisierung & Chatbots",
        description:
          "Intelligente Prozessautomatisierung, Dokumentenverarbeitung und KI-Assistenten. Integration mit Odoo und Django für anpassungsfähige Geschäftsprozesse.",
        useCases: ["Workflow-Automatisierung", "Dokumentenverarbeitung", "KI-Integration"],
      },
    ],
    techTitle: "Tech Stack",
    categories: ["ERP", "Backend", "Frameworks", "Datenbank", "Integration", "ETL/ELT", "DevOps", "Werkzeuge"],
  },
  contact: {
    title: "Lass uns in Kontakt treten",
    text: "Hast du ein Projekt oder eine Frage? Schreib mir eine Nachricht und ich melde mich so schnell wie möglich.",
    emailTitle: "E-Mail",
    fastTitle: "Schnelle Antwort",
    fastText: "Ich antworte normalerweise innerhalb von 24 Stunden auf alle Anfragen.",
    availTitle: "Verfügbarkeit",
    availText: "Ich bin verfügbar für Vollzeitprojekte, Freelance-Arbeiten und Consulting.",
  },
  form: {
    name: "Name *",
    namePh: "Dein Name",
    email: "E-Mail *",
    emailPh: "deine@email.com",
    company: "Unternehmen",
    companyPh: "Dein Unternehmen (optional)",
    phone: "Telefon",
    phonePh: "+49 123 456789 (optional)",
    projectType: "Projekttyp *",
    types: typesOf(["Odoo", "Python", "Django", "Flask", "API / Integration", "KI / Chatbot", "Automatisierung", "Digitalisierung", "Andere"]),
    budget: "Budget",
    budgetPh: "z. B. 5.000 - 10.000 € (optional)",
    timeframe: "Zeitrahmen",
    timeframePh: "z. B. so bald wie möglich, innerhalb von 2 Wochen (optional)",
    description: "Beschreibung *",
    descriptionPh: "Beschreibe dein Projekt... (mindestens 20 Zeichen)",
    submit: "Anfrage senden",
    sending: "Wird versendet...",
    success: "Anfrage erfolgreich versendet! Ich werde mich bald bei dir melden.",
    degraded: `Anfrage erhalten! Die E-Mail-Benachrichtigung hat gerade nicht funktioniert. Schreibe mir sicherheitshalber direkt an ${MAIL}.`,
    tooMany: `Zu viele Anfragen. Bitte versuche es in einer Stunde erneut oder schreibe mir direkt an ${MAIL}.`,
    server: "Server-Fehler ({status}). Bitte versuche es später erneut.",
    unreachable: `Der Server ist gerade nicht erreichbar. Bitte versuche es später erneut oder schreibe mir direkt an ${MAIL}.`,
    generic: "Ein Fehler ist aufgetreten. Bitte versuche es später erneut.",
    fields: { name: "Name", email: "E-Mail", phone: "Telefon", project_type: "Projekttyp", description: "Beschreibung" },
  },
};

const en: Pages = {
  footer: {
    role: "Freelance Odoo Developer & Python Backend Engineer",
    techStack: "Tech Stack",
    location: "Location",
    locationText: "Düsseldorf, Germany · Open to remote",
    rights: "All rights reserved.",
    tagline: "Software developer from Düsseldorf",
  },
  about: {
    highlights: [
      { label: "5+ years", desc: "Software development experience" },
      { label: "2+ years", desc: "Odoo 16 specialization" },
      { label: "33 companies", desc: "Multi-company ERP experience" },
      { label: "5 enterprise systems", desc: "Complex integrations" },
    ],
    eyebrow: "Profile",
    title: "Enterprise developer with broad expertise",
    p1: "I am a results-driven developer focused on Odoo solutions and Python backend systems. My strength is turning complex ERP requirements into scalable, maintainable architectures.",
    p2: "At EMKA I work as Odoo Developer & Integration Lead. I am responsible for the architecture and delivery of 10+ custom modules and for the technical lead of enterprise integrations with external systems.",
    groups: de.about.groups.map((g, i) =>
      i === 0
        ? { title: "ERP & platform", items: g.items }
        : i === 2
          ? { title: "Integration & middleware", items: ["Lobster Data Platform (ETL/ELT)", "REST/XML-RPC APIs", "System-to-system integration", "Middleware architecture"] }
          : g,
    ),
    languagesTitle: "Languages",
    languages: [
      "German (native)",
      "Arabic (native)",
      "English (C1)",
      "French (C1)",
    ],
  },
  skillsPage: {
    eyebrow: "Skills",
    title: "Specialized in enterprise solutions",
    text: "My expertise is the architecture of complex, production systems for companies with demanding requirements.",
    core: "Core",
    items: [
      {
        title: "Odoo ERP development",
        description:
          "Custom Odoo modules, workflows, reports and multi-company environments. Architecture for complex business processes in manufacturing, trading and service companies.",
        useCases: ["Custom modules", "Workflow automation", "Multi-company design"],
      },
      {
        title: "Python backend & APIs",
        description:
          "Django, Flask and REST APIs for robust backend systems. Database design, query optimization and third-party integrations.",
        useCases: ["Django/Flask", "REST APIs", "PostgreSQL"],
      },
      {
        title: "Enterprise integrations",
        description:
          "Connecting Odoo to external systems (ERP, MES, QM, customs). Lobster Data Platform, middleware design and ETL/ELT orchestration.",
        useCases: ["System-to-system integration", "Data flow architecture", "API gateways"],
      },
      {
        title: "AI automation & chatbots",
        description:
          "Intelligent process automation, document processing and AI assistants. Integration with Odoo and Django for adaptive business processes.",
        useCases: ["Workflow automation", "Document processing", "AI integration"],
      },
    ],
    techTitle: "Tech stack",
    categories: ["ERP", "Backend", "Frameworks", "Database", "Integration", "ETL/ELT", "DevOps", "Tools"],
  },
  contact: {
    title: "Let's get in touch",
    text: "Do you have a project or a question? Send me a message and I will reply as soon as possible.",
    emailTitle: "Email",
    fastTitle: "Quick reply",
    fastText: "I usually answer all requests within 24 hours.",
    availTitle: "Availability",
    availText: "I am available for full-time projects, freelance work and consulting.",
  },
  form: {
    name: "Name *",
    namePh: "Your name",
    email: "Email *",
    emailPh: "you@email.com",
    company: "Company",
    companyPh: "Your company (optional)",
    phone: "Phone",
    phonePh: "+49 123 456789 (optional)",
    projectType: "Project type *",
    types: typesOf(["Odoo", "Python", "Django", "Flask", "API / Integration", "AI / Chatbot", "Automation", "Digitalization", "Other"]),
    budget: "Budget",
    budgetPh: "e.g. €5,000 - 10,000 (optional)",
    timeframe: "Timeframe",
    timeframePh: "e.g. ASAP, within 2 weeks (optional)",
    description: "Description *",
    descriptionPh: "Describe your project... (at least 20 characters)",
    submit: "Send request",
    sending: "Sending...",
    success: "Request sent successfully! I will get back to you soon.",
    degraded: `Request received! The email notification did not work just now. To be safe, write to me directly at ${MAIL}.`,
    tooMany: `Too many requests. Please try again in an hour or write to me directly at ${MAIL}.`,
    server: "Server error ({status}). Please try again later.",
    unreachable: `The server is not reachable right now. Please try again later or write to me directly at ${MAIL}.`,
    generic: "An error occurred. Please try again later.",
    fields: { name: "Name", email: "Email", phone: "Phone", project_type: "Project type", description: "Description" },
  },
};

const fr: Pages = {
  footer: {
    role: "Développeur Odoo freelance & ingénieur backend Python",
    techStack: "Stack technique",
    location: "Localisation",
    locationText: "Düsseldorf, Allemagne · Ouvert au télétravail",
    rights: "Tous droits réservés.",
    tagline: "Développeur logiciel à Düsseldorf",
  },
  about: {
    highlights: [
      { label: "5+ ans", desc: "d'expérience en développement logiciel" },
      { label: "2+ ans", desc: "de spécialisation Odoo 16" },
      { label: "33 sociétés", desc: "d'expérience ERP multi-sociétés" },
      { label: "5 systèmes d'entreprise", desc: "Intégrations complexes" },
    ],
    eyebrow: "Profil",
    title: "Développeur d'entreprise à l'expertise étendue",
    p1: "Je suis un développeur orienté résultats, spécialisé dans les solutions Odoo et les systèmes backend Python. Ma force est de traduire des exigences ERP complexes en architectures évolutives et maintenables.",
    p2: "Chez EMKA, je travaille comme Odoo Developer & Integration Lead. Je suis responsable de l'architecture et de la réalisation de plus de 10 modules sur mesure, ainsi que de la direction technique des intégrations d'entreprise avec des systèmes externes.",
    groups: [
      {
        title: "ERP & plateforme",
        items: ["Odoo 16 (modules sur mesure, ORM, QWeb, Odoo.sh)", "Conception multi-sociétés", "SAP DMS"],
      },
      {
        title: "Backend & APIs",
        items: ["Python 3.12", "Django, Flask", "Conception d'API REST", "PostgreSQL"],
      },
      {
        title: "Intégration & middleware",
        items: [
          "Lobster Data Platform (ETL/ELT)",
          "APIs REST/XML-RPC",
          "Intégration système à système",
          "Architecture middleware",
        ],
      },
      {
        title: "DevOps & outils",
        items: ["Git, Odoo.sh", "Docker", "Agile / Scrum", "Postman, VS Code"],
      },
    ],
    languagesTitle: "Langues",
    languages: [
      "Allemand (langue maternelle)",
      "Arabe (langue maternelle)",
      "Anglais (C1)",
      "Français (C1)",
    ],
  },
  skillsPage: {
    eyebrow: "Compétences",
    title: "Spécialisé dans les solutions d'entreprise",
    text: "Mon expertise : l'architecture de systèmes complexes et productifs pour des entreprises aux exigences élevées.",
    core: "Cœur",
    items: [
      {
        title: "Développement ERP Odoo",
        description:
          "Modules Odoo sur mesure, workflows, rapports et environnements multi-sociétés. Architecture pour des processus métier complexes dans l'industrie, le commerce et les services.",
        useCases: ["Modules sur mesure", "Automatisation des workflows", "Conception multi-sociétés"],
      },
      {
        title: "Backend Python & APIs",
        description:
          "Django, Flask et APIs REST pour des systèmes backend robustes. Conception de bases de données, optimisation des requêtes et intégrations tierces.",
        useCases: ["Django/Flask", "APIs REST", "PostgreSQL"],
      },
      {
        title: "Intégrations d'entreprise",
        description:
          "Connexion d'Odoo à des systèmes externes (ERP, MES, QM, douane). Lobster Data Platform, conception de middleware et orchestration ETL/ELT.",
        useCases: ["Intégration système à système", "Architecture des flux de données", "Passerelles d'API"],
      },
      {
        title: "Automatisation IA & chatbots",
        description:
          "Automatisation intelligente des processus, traitement de documents et assistants IA. Intégration avec Odoo et Django pour des processus métier adaptatifs.",
        useCases: ["Automatisation des workflows", "Traitement de documents", "Intégration d'IA"],
      },
    ],
    techTitle: "Stack technique",
    categories: ["ERP", "Backend", "Frameworks", "Base de données", "Intégration", "ETL/ELT", "DevOps", "Outils"],
  },
  contact: {
    title: "Entrons en contact",
    text: "Vous avez un projet ou une question ? Envoyez-moi un message et je vous réponds dès que possible.",
    emailTitle: "E-mail",
    fastTitle: "Réponse rapide",
    fastText: "Je réponds normalement à toutes les demandes sous 24 heures.",
    availTitle: "Disponibilité",
    availText: "Je suis disponible pour des projets à temps plein, du freelance et du conseil.",
  },
  form: {
    name: "Nom *",
    namePh: "Votre nom",
    email: "E-mail *",
    emailPh: "vous@email.com",
    company: "Entreprise",
    companyPh: "Votre entreprise (facultatif)",
    phone: "Téléphone",
    phonePh: "+49 123 456789 (facultatif)",
    projectType: "Type de projet *",
    types: typesOf(["Odoo", "Python", "Django", "Flask", "API / Intégration", "IA / Chatbot", "Automatisation", "Numérisation", "Autre"]),
    budget: "Budget",
    budgetPh: "p. ex. 5 000 - 10 000 € (facultatif)",
    timeframe: "Délai",
    timeframePh: "p. ex. dès que possible, sous 2 semaines (facultatif)",
    description: "Description *",
    descriptionPh: "Décrivez votre projet... (20 caractères minimum)",
    submit: "Envoyer la demande",
    sending: "Envoi en cours...",
    success: "Demande envoyée avec succès ! Je vous répondrai bientôt.",
    degraded: `Demande reçue ! La notification par e-mail n'a pas fonctionné à l'instant. Par précaution, écrivez-moi directement à ${MAIL}.`,
    tooMany: `Trop de demandes. Veuillez réessayer dans une heure ou m'écrire directement à ${MAIL}.`,
    server: "Erreur du serveur ({status}). Veuillez réessayer plus tard.",
    unreachable: `Le serveur est actuellement inaccessible. Veuillez réessayer plus tard ou m'écrire directement à ${MAIL}.`,
    generic: "Une erreur s'est produite. Veuillez réessayer plus tard.",
    fields: { name: "Nom", email: "E-mail", phone: "Téléphone", project_type: "Type de projet", description: "Description" },
  },
};

const ar: Pages = {
  footer: {
    role: "مطوّر Odoo مستقل ومهندس Backend بلغة Python",
    techStack: "التقنيات",
    location: "الموقع",
    locationText: "دوسلدورف، ألمانيا · متاح للعمل عن بُعد",
    rights: "جميع الحقوق محفوظة.",
    tagline: "مطوّر برمجيات من دوسلدورف",
  },
  about: {
    highlights: [
      { label: "+5 سنوات", desc: "خبرة في تطوير البرمجيات" },
      { label: "+2 سنة", desc: "تخصص في Odoo 16" },
      { label: "33 شركة", desc: "خبرة في ERP متعدد الشركات" },
      { label: "5 أنظمة مؤسسية", desc: "تكاملات معقدة" },
    ],
    eyebrow: "نبذة",
    title: "مطوّر أنظمة مؤسسية بخبرة واسعة",
    p1: "أنا مطوّر يركّز على النتائج، متخصص في حلول Odoo وأنظمة Python الخلفية. قوتي في تحويل متطلبات ERP المعقدة إلى بُنى قابلة للتوسع وسهلة الصيانة.",
    p2: "في شركة EMKA أعمل مطوّر Odoo وقائد تكامل الأنظمة. أتولى تصميم وتنفيذ أكثر من 10 وحدات مخصصة، والقيادة التقنية لتكاملات المؤسسة مع الأنظمة الخارجية.",
    groups: [
      {
        title: "ERP والمنصة",
        items: ["Odoo 16 (وحدات مخصصة، ORM، QWeb، Odoo.sh)", "تصميم متعدد الشركات", "SAP DMS"],
      },
      {
        title: "Backend وواجهات API",
        items: ["Python 3.12", "Django, Flask", "تصميم REST API", "PostgreSQL"],
      },
      {
        title: "التكامل والبرمجيات الوسيطة",
        items: [
          "Lobster Data Platform (ETL/ELT)",
          "REST/XML-RPC APIs",
          "التكامل بين الأنظمة",
          "هندسة البرمجيات الوسيطة",
        ],
      },
      {
        title: "DevOps والأدوات",
        items: ["Git, Odoo.sh", "Docker", "Agile / Scrum", "Postman, VS Code"],
      },
    ],
    languagesTitle: "اللغات",
    languages: [
      "الألمانية (لغة أم)",
      "العربية (لغة أم)",
      "الإنجليزية (C1)",
      "الفرنسية (C1)",
    ],
  },
  skillsPage: {
    eyebrow: "المهارات",
    title: "متخصص في الحلول المؤسسية",
    text: "خبرتي في تصميم أنظمة إنتاجية معقدة للشركات ذات المتطلبات العالية.",
    core: "أساسي",
    items: [
      {
        title: "تطوير Odoo ERP",
        description:
          "وحدات Odoo مخصصة وسير عمل وتقارير وبيئات متعددة الشركات. بنية للعمليات التجارية المعقدة في شركات الإنتاج والتجارة والخدمات.",
        useCases: ["وحدات مخصصة", "أتمتة سير العمل", "تصميم متعدد الشركات"],
      },
      {
        title: "Python Backend وواجهات API",
        description:
          "Django وFlask وREST APIs لأنظمة خلفية متينة. تصميم قواعد البيانات وتحسين الاستعلامات والتكامل مع أنظمة الأطراف الثالثة.",
        useCases: ["Django/Flask", "REST APIs", "PostgreSQL"],
      },
      {
        title: "التكاملات المؤسسية",
        description:
          "ربط Odoo بأنظمة خارجية (ERP وMES وQM والجمارك). Lobster Data Platform وتصميم البرمجيات الوسيطة وتنسيق ETL/ELT.",
        useCases: ["التكامل بين الأنظمة", "هندسة تدفق البيانات", "بوابات API"],
      },
      {
        title: "أتمتة الذكاء الاصطناعي وروبوتات المحادثة",
        description:
          "أتمتة ذكية للعمليات ومعالجة المستندات ومساعدات الذكاء الاصطناعي. تكامل مع Odoo وDjango لعمليات تجارية مرنة.",
        useCases: ["أتمتة سير العمل", "معالجة المستندات", "دمج الذكاء الاصطناعي"],
      },
    ],
    techTitle: "التقنيات",
    categories: ["ERP", "Backend", "أطر العمل", "قاعدة البيانات", "التكامل", "ETL/ELT", "DevOps", "الأدوات"],
  },
  contact: {
    title: "لنتواصل",
    text: "هل لديك مشروع أو سؤال؟ أرسل لي رسالة وسأرد عليك في أقرب وقت ممكن.",
    emailTitle: "البريد الإلكتروني",
    fastTitle: "رد سريع",
    fastText: "أرد عادةً على جميع الطلبات خلال 24 ساعة.",
    availTitle: "التوفر",
    availText: "أنا متاح للمشاريع بدوام كامل والعمل الحر والاستشارات.",
  },
  form: {
    name: "الاسم *",
    namePh: "اسمك",
    email: "البريد الإلكتروني *",
    emailPh: "you@email.com",
    company: "الشركة",
    companyPh: "شركتك (اختياري)",
    phone: "الهاتف",
    phonePh: "+49 123 456789 (اختياري)",
    projectType: "نوع المشروع *",
    types: typesOf(["Odoo", "Python", "Django", "Flask", "API / تكامل", "ذكاء اصطناعي / روبوت محادثة", "أتمتة", "رقمنة", "أخرى"]),
    budget: "الميزانية",
    budgetPh: "مثال: 5,000 - 10,000 يورو (اختياري)",
    timeframe: "الإطار الزمني",
    timeframePh: "مثال: في أقرب وقت، خلال أسبوعين (اختياري)",
    description: "الوصف *",
    descriptionPh: "صف مشروعك... (20 حرفًا على الأقل)",
    submit: "إرسال الطلب",
    sending: "جارٍ الإرسال...",
    success: "تم إرسال الطلب بنجاح! سأتواصل معك قريبًا.",
    degraded: `تم استلام الطلب! لم يعمل إشعار البريد الإلكتروني الآن. للتأكد، راسلني مباشرة على ${MAIL}.`,
    tooMany: `طلبات كثيرة جدًا. يرجى المحاولة بعد ساعة أو مراسلتي مباشرة على ${MAIL}.`,
    server: "خطأ في الخادم ({status}). يرجى المحاولة لاحقًا.",
    unreachable: `الخادم غير متاح حاليًا. يرجى المحاولة لاحقًا أو مراسلتي مباشرة على ${MAIL}.`,
    generic: "حدث خطأ. يرجى المحاولة لاحقًا.",
    fields: { name: "الاسم", email: "البريد الإلكتروني", phone: "الهاتف", project_type: "نوع المشروع", description: "الوصف" },
  },
};

export const pages: Record<Lang, Pages> = { de, en, fr, ar };
