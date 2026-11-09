window.PORTFOLIO_CONTENT = {
  en: {
    title: "Youssef Fathy | Data Analytics & BI",
    description: "Youssef Fathy is an early-career data analyst building practical Python, SQL, ETL, and business intelligence projects.",
    skip: "Skip to content",
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
      cv: "Print CV",
      label: "Main navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu"
    },
    language: { switch: "العربية", aria: "Switch language to Arabic" },
    theme: {
      light: "Light",
      dark: "Dark",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode"
    },
    social: {
      label: "Social links",
      github: "Open GitHub profile in a new tab",
      linkedin: "Open LinkedIn profile in a new tab"
    },
    hero: {
      eyebrow: "Computer Science graduate · Cairo, Egypt",
      name: "Youssef Fathy ElSayed Ibrahim",
      role: "Computer Science graduate building practical experience in Data Analytics and Data Engineering.",
      summary: "I build practical data workflows and applications with Python and SQL, while growing my interest in Data Science.",
      projectsCta: "Explore selected work",
      contactCta: "Get in touch",
      visualCaption: "A data workflow, end to end",
      pipelineAlt: "Weather data workflow from the Open-Meteo API through Python and Pandas into PostgreSQL and dashboard reporting.",
      pipelineLabel: "WEATHER ETL · PROJECT FLOW",
      projectBuild: "Project build",
      flowSource: "Hourly source",
      flowDatabase: "Structured data",
      flowOutput: "Streamlit & Power BI reporting",
      visualFooter: "Source code and project details",
      sourceLink: "Open Weather ETL repository in a new tab"
    },
    focus: {
      aria: "Professional focus",
      label: "CURRENT FOCUS",
      analytics: "Data analytics",
      engineering: "Data engineering foundations",
      science: "Data science · long-term interest"
    },
    about: {
      kicker: "01 / ABOUT",
      title: "Curious about the full path from data to understanding.",
      paragraphOne: "I’m a recent Computer Science graduate from Nahda University, building practical experience through independent projects and technical learning. I’m interested in making data useful by taking it from its source to a well-shaped, queryable result.",
      paragraphTwo: "I learn by building complete workflows and applications—connecting Python and SQL, databases, dashboards, tests, and operational tooling rather than treating components in isolation. My focus is Data Analytics and Data Engineering, with a growing interest in Data Science.",
      note: "Early-career, project-focused, and careful to distinguish implemented work from plans."
    },
    projects: {
      kicker: "02 / SELECTED WORK",
      title: "Projects that show how I work.",
      intro: "A small selection of source-backed work. Each repository links to its implementation and current limitations.",
      note: "No hosted demos have been verified; project links open the source repositories.",
      repository: "View source",
      projectLink: "Open project repository in a new tab",
      technologiesLabel: "Technologies used",
      categoryData: "Data engineering & BI",
      categoryObservability: "Application observability",
      categorySoftware: "Software development",
      statusLocal: "Local project · not deployed",
      statusCourse: "Course project · local demo",
      statusSide: "Personal project · local setup",
      weather: {
        title: "Weather ETL & Analytics",
        description: "An hourly forecast pipeline that transforms Open-Meteo data, upserts it into PostgreSQL, and makes it explorable through Streamlit and Power BI.",
        demonstrates: "Demonstrates",
        proof: "API ingestion · Pandas validation · PostgreSQL upsert · dashboard reporting",
        limitation: "Repository includes transformation tests; they were not run as part of this website build. No hosted demo is available.",
        technologies: ["Python", "Pandas", "PostgreSQL", "SQLAlchemy", "Streamlit", "Power BI", "Pytest"],
        workflowTitle: "PIPELINE AT A GLANCE",
        workflow: ["Open-Meteo API", "Python + Pandas", "PostgreSQL upsert", "Streamlit / Power BI"]
      },
      orderTracker: {
        title: "Order Tracker · Observability",
        description: "An AI Dev Tools Zoomcamp order-tracking app with OpenTelemetry and a local Grafana stack. Alerts create incidents; resolution requires operator approval, passing tests, and a healthy application check.",
        demonstrates: "Demonstrates",
        proof: "API telemetry · incident response · human approval · test and health verification · Docker Compose",
        limitation: "The agent runner is configurable and was not independently exercised here. This is a local project, not a hosted service.",
        technologies: ["Python", "FastAPI", "OpenTelemetry", "Prometheus", "Grafana", "Loki", "Tempo", "Docker Compose"]
      },
      scoreboard: {
        title: "Sports League Scoreboard",
        description: "A local full-stack app for recording match scores and calculating league standings through a React interface and FastAPI backend.",
        demonstrates: "Demonstrates",
        proof: "React UI · API validation · SQLAlchemy models · standings logic",
        limitation: "A small backend test suite is present in the repository; no deployed demo or user outcomes were verified.",
        technologies: ["React", "JavaScript", "FastAPI", "SQLite", "SQLAlchemy", "Pytest"]
      }
    },
    skills: {
      kicker: "03 / SKILLS",
      title: "A practical foundation, still growing.",
      intro: "Grouped by what I’ve used in project code. No percentage bars or implied expert ratings.",
      practical: "Developing project practice",
      introductory: "Introductory project use",
      groups: [
        {
          title: "Data analysis",
          items: [
            { name: "Python", level: "Developing" },
            { name: "Pandas", level: "Developing" },
            { name: "KPI aggregation", level: "Beginner" },
            { name: "Data validation", level: "Beginner" }
          ]
        },
        {
          title: "SQL & databases",
          items: [
            { name: "SQL", level: "Developing" },
            { name: "PostgreSQL", level: "Developing" },
            { name: "SQLite", level: "Beginner" },
            { name: "Relational schemas", level: "Developing" }
          ]
        },
        {
          title: "Data pipelines",
          items: [
            { name: "ETL", level: "Developing" },
            { name: "API ingestion", level: "Beginner" },
            { name: "SQLAlchemy", level: "Developing" },
            { name: "Docker Compose", level: "Basic exposure" }
          ]
        },
        {
          title: "BI & visualization",
          items: [
            { name: "Streamlit", level: "Developing" },
            { name: "Power BI", level: "Basic exposure" },
            { name: "Plotly", level: "Beginner" }
          ]
        },
        {
          title: "Software quality",
          items: [
            { name: "Pytest", level: "Developing" },
            { name: "API tests", level: "Developing" },
            { name: "Technical documentation", level: "Developing" }
          ]
        }
      ],
      note: "Data science is a longer-term interest. No machine-learning implementation or cloud deployment is claimed here.",
      levelNames: {
        Developing: "Developing",
        Beginner: "Beginner",
        "Basic exposure": "Basic exposure"
      }
    },
    education: {
      kicker: "04 / EDUCATION",
      title: "The academic foundation.",
      degree: "B.Sc. in Computer Science",
      school: "Nahda University (NUB)",
      years: "2020 — 2024",
      gpa: "GPA 3.32 / 4.0 · Very Good",
      context: "Project work and continued practice complement my degree.",
      extra: "Graduation project: Chat NUB (Excellence / A). Languages: Arabic (Native) · English (C1 Advanced; EF SET 65/100, June 2026)."
    },
    contact: {
      kicker: "05 / CONTACT",
      title: "Have a data problem worth understanding?",
      body: "I’m interested in early-career Data Analyst and BI opportunities, project feedback, and thoughtful collaboration.",
      cta: "Connect on LinkedIn",
      directLabel: "OTHER LINKS",
      printCv: "Print or save CV",
      emailNote: ""
    },
    footer: {
      descriptor: "Early-career data analyst · Practical project work",
      github: "GitHub",
      linkedin: "LinkedIn"
    },
    resume: {
      label: "CURRICULUM VITAE",
      name: "Youssef Fathy ElSayed Ibrahim",
      headline: "Early-career Data Analyst",
      summary: "Computer Science graduate building practical projects in data analysis, Python, SQL, ETL, and business intelligence. Interested in reliable data preparation and clear reporting, with data engineering as a supporting direction.",
      location: "Cairo, Egypt",
      links: "GitHub · LinkedIn",
      educationTitle: "Education",
      degree: "B.Sc. in Computer Science · Nahda University (NUB)",
      educationMeta: "2020–2024 · GPA 3.32/4.0 · Very Good",
      educationExtra: "Graduation project: Chat NUB · Grade: Excellence (A)",
      projectsTitle: "Selected project work",
      projectOneTitle: "Weather ETL & Analytics",
      projectOne: "Project source includes a Python pipeline that extracts Open-Meteo forecasts, transforms and validates data with Pandas, upserts into PostgreSQL, and reports through Streamlit and a Power BI artifact.",
      projectTwoTitle: "Order Tracker · Observability",
      projectTwo: "The AI Dev Tools Zoomcamp project links alerts to local incident records. Resolution is gated by explicit operator approval, passing tests, and a healthy application check; the configurable agent runner was not independently exercised here.",
      projectThreeTitle: "Sports League Scoreboard",
      projectThree: "Project source includes a React and FastAPI application for recording match scores and calculating league standings with SQLite persistence.",
      skillsTitle: "Technical toolkit",
      skills: "Python · SQL · Pandas · PostgreSQL · SQLite · SQLAlchemy · Streamlit · Power BI · FastAPI · React · Pytest · Docker Compose",
      languagesTitle: "Languages",
      languages: "Arabic — Native · English — C1 Advanced (EF SET 65/100, June 2026)",
      note: "Project work is personal/educational. No paid employment, client work, or deployment is claimed in this CV.",
      printHint: "Use your browser’s Print dialog and choose Save as PDF."
    }
  },
  ar: {
    title: "يوسف فتحي | تحليل البيانات وذكاء الأعمال",
    description: "يوسف فتحي خريج علوم حاسب في بداية مساره المهني، يبني مشروعات عملية في بايثون وSQL وعمليات ETL وذكاء الأعمال.",
    skip: "تخطَّ إلى المحتوى",
    nav: {
      about: "نبذة",
      projects: "المشروعات",
      skills: "المهارات",
      education: "التعليم",
      contact: "تواصل",
      cv: "طباعة السيرة",
      label: "التنقل الرئيسي",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل"
    },
    language: { switch: "English", aria: "Switch language to English" },
    theme: {
      light: "فاتح",
      dark: "داكن",
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchToDark: "التبديل إلى الوضع الداكن"
    },
    social: {
      label: "روابط التواصل",
      github: "فتح ملف GitHub في تبويب جديد",
      linkedin: "فتح ملف LinkedIn في تبويب جديد"
    },
    hero: {
      eyebrow: "خريج علوم حاسب · القاهرة، مصر",
      name: "يوسف فتحي السيد إبراهيم",
      role: "خريج علوم حاسب أبني خبرة عملية في تحليل البيانات وهندسة البيانات.",
      summary: "أبني مسارات بيانات وتطبيقات عملية باستخدام Python وSQL، مع تنمية اهتمامي بعلم البيانات.",
      projectsCta: "استكشف المشروعات",
      contactCta: "تواصل معي",
      visualCaption: "مسار بيانات متكامل",
      pipelineAlt: "مسار بيانات الطقس من واجهة Open-Meteo إلى Python وPandas ثم PostgreSQL ولوحات المعلومات.",
      pipelineLabel: "مشروع ETL للطقس · مسار البيانات",
      projectBuild: "مشروع عملي",
      flowSource: "مصدر بيانات ساعي",
      flowDatabase: "بيانات منظمة",
      flowOutput: "تقارير Streamlit وPower BI",
      visualFooter: "الكود وتفاصيل المشروع",
      sourceLink: "فتح مستودع Weather ETL في تبويب جديد"
    },
    focus: {
      aria: "مجالات التركيز المهني",
      label: "مجالات التركيز",
      analytics: "تحليل البيانات",
      engineering: "أساسيات هندسة البيانات",
      science: "علم البيانات · اهتمام على المدى البعيد"
    },
    about: {
      kicker: "01 / نبذة",
      title: "أهتم برحلة البيانات كاملةً، من المصدر إلى الفهم.",
      paragraphOne: "أنا خريج حديث لعلوم الحاسب من جامعة النهضة، وأبني خبرة عملية من خلال المشروعات المستقلة والتعلم التقني. أهتم بتحويل البيانات إلى نتائج مفيدة، بدءًا من مصدرها وحتى إعدادها وتنظيمها للتحليل.",
      paragraphTwo: "أتعلم ببناء مسارات وتطبيقات متكاملة تربط بين Python وSQL وقواعد البيانات ولوحات المعلومات والاختبارات وأدوات التشغيل. تركيزي على تحليل البيانات وهندسة البيانات، مع اهتمام متزايد بعلم البيانات.",
      note: "في بداية المسار المهني، أتعلم من خلال المشروعات وأوضح ما نُفّذ فعليًا وما لا يزال ضمن الخطط."
    },
    projects: {
      kicker: "02 / مشروعات مختارة",
      title: "مشروعات توضح أسلوبي في العمل.",
      intro: "مجموعة صغيرة من الأعمال المدعومة بمستودعات عامة؛ يوضح كل مستودع التنفيذ والقيود الحالية.",
      note: "لم يتم التحقق من وجود عروض تجريبية مستضافة؛ الروابط تفتح مستودعات المصدر.",
      repository: "عرض المصدر",
      projectLink: "فتح مستودع المشروع في تبويب جديد",
      technologiesLabel: "التقنيات المستخدمة",
      categoryData: "هندسة البيانات وذكاء الأعمال",
      categoryObservability: "مراقبة التطبيقات",
      categorySoftware: "تطوير البرمجيات",
      statusLocal: "مشروع محلي · غير منشور",
      statusCourse: "مشروع تعليمي · تشغيل محلي",
      statusSide: "مشروع شخصي · إعداد محلي",
      weather: {
        title: "ETL وتحليلات الطقس",
        description: "مسار بيانات لتوقعات الطقس بالساعة، يحوّل بيانات Open-Meteo ويحفظها في PostgreSQL ويعرضها عبر Streamlit وPower BI.",
        demonstrates: "ما يوضحه",
        proof: "استيراد API · تحقق باستخدام Pandas · upsert في PostgreSQL · تقارير ولوحات معلومات",
        limitation: "يتضمن المستودع اختبارات للتحويل، لكنها لم تُشغّل أثناء بناء هذا الموقع. لا توجد نسخة تجريبية مستضافة.",
        technologies: ["Python", "Pandas", "PostgreSQL", "SQLAlchemy", "Streamlit", "Power BI", "Pytest"],
        workflowTitle: "نظرة سريعة على المسار",
        workflow: ["واجهة Open-Meteo", "Python وPandas", "حفظ في PostgreSQL", "Streamlit وPower BI"]
      },
      orderTracker: {
        title: "Order Tracker · مراقبة التطبيقات",
        description: "تطبيق متابعة طلبات ضمن AI Dev Tools Zoomcamp، مع OpenTelemetry ومنظومة Grafana محلية. تنشئ التنبيهات حوادث، ويتطلب إغلاقها موافقة المشغل واجتياز الاختبارات وفحص صحة التطبيق.",
        demonstrates: "ما يوضحه",
        proof: "قياس مؤشرات API · الاستجابة للحوادث · موافقة بشرية · التحقق بالاختبارات والصحة · Docker Compose",
        limitation: "لم يتم التحقق من تشغيل الوكيل القابل للتهيئة أثناء هذه المراجعة. المشروع محلي وغير مستضاف.",
        technologies: ["Python", "FastAPI", "OpenTelemetry", "Prometheus", "Grafana", "Loki", "Tempo", "Docker Compose"]
      },
      scoreboard: {
        title: "لوحة نتائج الدوري الرياضي",
        description: "تطبيق محلي متكامل لتسجيل نتائج المباريات وحساب ترتيب الدوري من خلال واجهة React وخلفية FastAPI.",
        demonstrates: "ما يوضحه",
        proof: "واجهة React · التحقق في API · نماذج SQLAlchemy · منطق ترتيب الفرق",
        limitation: "يتضمن المستودع مجموعة صغيرة من اختبارات الخلفية؛ لم يتم التحقق من نسخة منشورة أو نتائج استخدام.",
        technologies: ["React", "JavaScript", "FastAPI", "SQLite", "SQLAlchemy", "Pytest"]
      }
    },
    skills: {
      kicker: "03 / المهارات",
      title: "أساس عملي يتطور باستمرار.",
      intro: "مرتبة حسب الاستخدام في كود المشروعات، دون نسب مئوية أو ادعاء الخبرة المتقدمة.",
      practical: "ممارسة عملية قيد التطوير",
      introductory: "استخدام أولي في المشروعات",
      groups: [
        {
          title: "تحليل البيانات",
          items: [
            { name: "Python", level: "Developing" },
            { name: "Pandas", level: "Developing" },
            { name: "تجميع المؤشرات", level: "Beginner" },
            { name: "التحقق من البيانات", level: "Beginner" }
          ]
        },
        {
          title: "SQL وقواعد البيانات",
          items: [
            { name: "SQL", level: "Developing" },
            { name: "PostgreSQL", level: "Developing" },
            { name: "SQLite", level: "Beginner" },
            { name: "المخططات العلائقية", level: "Developing" }
          ]
        },
        {
          title: "مسارات البيانات",
          items: [
            { name: "ETL", level: "Developing" },
            { name: "استيراد API", level: "Beginner" },
            { name: "SQLAlchemy", level: "Developing" },
            { name: "Docker Compose", level: "Basic exposure" }
          ]
        },
        {
          title: "ذكاء الأعمال والتصور",
          items: [
            { name: "Streamlit", level: "Developing" },
            { name: "Power BI", level: "Basic exposure" },
            { name: "Plotly", level: "Beginner" }
          ]
        },
        {
          title: "جودة البرمجيات",
          items: [
            { name: "Pytest", level: "Developing" },
            { name: "اختبارات API", level: "Developing" },
            { name: "التوثيق التقني", level: "Developing" }
          ]
        }
      ],
      note: "علم البيانات اهتمام طويل الأمد. لا أدّعي هنا تنفيذ نماذج تعلم آلي أو نشرًا سحابيًا.",
      levelNames: {
        Developing: "ممارسة قيد التطوير",
        Beginner: "مبتدئ",
        "Basic exposure": "معرفة أولية"
      }
    },
    education: {
      kicker: "04 / التعليم",
      title: "الأساس الأكاديمي.",
      degree: "بكالوريوس علوم الحاسب",
      school: "جامعة النهضة (NUB)",
      years: "2020 — 2024",
      gpa: "المعدل 3.32 / 4.0 · جيد جدًا",
      context: "تكمل المشروعات والتعلم المستمر دراستي الأكاديمية.",
      extra: "مشروع التخرج: Chat NUB (امتياز / A). اللغات: العربية (اللغة الأم) · الإنجليزية (C1 Advanced؛ EF SET: 65/100، يونيو 2026)."
    },
    contact: {
      kicker: "05 / التواصل",
      title: "هل لديك مسألة بيانات تستحق الفهم؟",
      body: "أهتم بفرص تحليل البيانات وذكاء الأعمال للمبتدئين، وبملاحظات المشروعات والتعاون الهادف.",
      cta: "تواصل عبر LinkedIn",
      directLabel: "روابط أخرى",
      printCv: "طباعة السيرة أو حفظها",
      emailNote: ""
    },
    footer: {
      descriptor: "محلل بيانات في بداية مساره · مشروعات عملية",
      github: "GitHub",
      linkedin: "LinkedIn"
    },
    resume: {
      label: "السيرة الذاتية",
      name: "يوسف فتحي السيد إبراهيم",
      headline: "محلل بيانات في بداية المسار المهني",
      summary: "خريج علوم حاسب أبني مشروعات عملية في تحليل البيانات وPython وSQL وETL وذكاء الأعمال. أهتم بإعداد البيانات الموثوق والتقارير الواضحة، مع التركيز على هندسة البيانات.",
      location: "القاهرة، مصر",
      links: "GitHub · LinkedIn",
      educationTitle: "التعليم",
      degree: "بكالوريوس علوم الحاسب · جامعة النهضة (NUB)",
      educationMeta: "2020–2024 · المعدل 3.32/4.0 · جيد جدًا",
      educationExtra: "مشروع التخرج: Chat NUB · التقدير: امتياز (A)",
      projectsTitle: "مشروعات مختارة",
      projectOneTitle: "ETL وتحليلات الطقس",
      projectOne: "يتضمن مصدر المشروع مسار Python لجلب توقعات Open-Meteo وتحويل البيانات والتحقق منها باستخدام Pandas وحفظها في PostgreSQL وعرضها عبر Streamlit وملف Power BI.",
      projectTwoTitle: "Order Tracker · مراقبة التطبيقات",
      projectTwo: "يربط مشروع AI Dev Tools Zoomcamp التنبيهات بسجلات الحوادث محليًا. ويتطلب الإغلاق موافقة صريحة من المشغل واجتياز الاختبارات وفحص صحة التطبيق؛ لم يتم التحقق من تشغيل الوكيل القابل للتهيئة.",
      projectThreeTitle: "لوحة نتائج الدوري الرياضي",
      projectThree: "يتضمن مصدر المشروع تطبيق React وFastAPI لتسجيل نتائج المباريات وحساب ترتيب الدوري مع تخزين البيانات في SQLite.",
      skillsTitle: "الأدوات التقنية",
      skills: "Python · SQL · Pandas · PostgreSQL · SQLite · SQLAlchemy · Streamlit · Power BI · FastAPI · React · Pytest · Docker Compose",
      languagesTitle: "اللغات",
      languages: "العربية — اللغة الأم · الإنجليزية — C1 Advanced (EF SET 65/100، يونيو 2026)",
      note: "هذه مشروعات شخصية/تعليمية. لا أدّعي خبرة مدفوعة أو عملاء أو نشرًا إنتاجيًا في هذه السيرة.",
      printHint: "من نافذة الطباعة في المتصفح، اختر حفظ كملف PDF."
    }
  }
};
