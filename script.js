let currentLang = localStorage.getItem('hs_lang') || 'ar';

function hydrateBrandMarks() {
  const tpl = document.getElementById('hyper-brand-mark-template');
  if (!tpl || !tpl.content) return;
  document.querySelectorAll('.brand-mark-slot').forEach(slot => {
    slot.innerHTML = '';
    slot.appendChild(tpl.content.cloneNode(true));
  });
}

function getDirectionalArrow(forward = true) {
  const isAr = currentLang === 'ar';
  if (forward) return isAr ? '←' : '→';
  return isAr ? '→' : '←';
}

/* Interactive Mouse Spotlight Handler */
let spotlightFrame = null;
let pendingSpotlightEvent = null;

document.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  pendingSpotlightEvent = e;
  if (spotlightFrame !== null) return;

  spotlightFrame = requestAnimationFrame(() => {
    spotlightFrame = null;
    const pointerEvent = pendingSpotlightEvent;
    pendingSpotlightEvent = null;
    if (!pointerEvent || !(pointerEvent.target instanceof Element)) return;

    const card = pointerEvent.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${pointerEvent.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${pointerEvent.clientY - rect.top}px`);
  });
}, { passive: true });

const UI_STRINGS = {
  ar: {
    page_title: 'سورس هايبر | HYPER SOURCE — منظومة الأنظمة البرمجية ومصانع البوتات والمكتبات',
    brand_name: 'سورس هايبر',
    nav_main: 'التنقل الرئيسي',
    nav_systems: 'الأنظمة',
    nav_libraries: 'المكتبات',
    nav_studio: 'البنية التحتية',
    nav_index: 'الفهرس',
    nav_lineup: 'التشكيلة',
    nav_principles: 'المبادئ',
    nav_lab: 'المختبر',
    nav_browse: 'تصفح الأنظمة',
    nav_language: 'اللغة',
    nav_language_switcher: 'تبديل اللغة',
    nav_mobile_drawer: 'قائمة الهاتف',
    nav_mobile_menu_open: 'فتح القائمة',
    nav_mobile_menu_close: 'إغلاق القائمة',
    mob_home: 'الرئيسية',
    mob_overview: '01/ الأنظمة والمنظومة',
    mob_lineup: '02/ التشكيلة الكاملة',
    mob_principles: '03/ المبادئ الهندسية',
    mob_studio: '04/ سورس هايبر',
    mob_support: 'الدعم والتواصل',
    hero_title: 'أدوات برمجية متكاملة. مبنية بإتقان.',
    hero_desc: 'منظومة متكاملة من الأنظمة البرمجية، ومصانع البوتات المؤتمتة، ومكتبات بايثون غير المتزامنة، وقواعد بيانات التخزين العميق، التخزين السريع، ولوحات التحكم السحابية التي صممها فريق السورس للمطورين والفرق التقنية.',
    hero_cta_primary: 'تحميل المشغّل',
    hero_cta_secondary: 'استكشاف الأنظمة',
    hero_releases_link: 'جميع إصدارات المشغّل',
    hero_studio_prompt: 'هل تبحث عن أدوات الأتمتة والمحاكاة؟',
    hero_meta_1: 'معمارية معيارية وقابلة للتخصيص',
    hero_meta_2: 'بدون اشتراكات معقدة',
    spec_title: 'ملخص البنية والتشغيل',
    spec_stat_1: 'وحدة أساسية',
    spec_stat_2: 'مبادئ هندسية',
    spec_stat_3: 'استقرار عالٍ',
    spec_row_1: 'طبقة التنفيذ الأساسية',
    spec_row_2: 'البيانات والذاكرة المؤقتة',
    spec_row_3: 'بيئات النشر المدعومة',
    spec_footer_by: 'CRAFTED BY HYPERION TEAM',
    spec_footer_cta: 'جرّب المختبر ←',
    sec01_kicker: '01/ الأنظمة والمنظومة',
    sec01_title: 'تشكيلة متكاملة من الوحدات والخدمات البرمجية',
    sec01_desc: 'كل وحدة في سورس هايبر مصممة لتعمل باستقلالية أو ضمن منظومة واحدة مدعومة بقواعد بيانات خارجية، ومراقبة فورية، وواجهات تشغيل واضحة. اختر أي نظام للانتقال المباشر إلى معاينته الحية.',
    filter_all: 'الكل (11)',
    filter_ready: 'جاهز للنشر',
    filter_advanced: 'إصدار متقدم',
    filter_dev: 'قيد التطوير',
    sec02_kicker: '02/ التشكيلة الكاملة',
    sec02_title: 'الأنظمة والمكتبات والبنية السحابية',
    nextup_kicker: 'NEXT UP · خارطة التطوير',
    nextup_title: 'وحدات قادمة ضمن خارطة طريق سورس هايبر',
    nextup_desc: 'نعمل على تطوير موصلات ربط مباشرة لـ Docker Compose، ومراقبة السجلات الموزعة، وقوالب نشر جاهزة للفرق الهندسية. هل لديك اقتراح لوحدة جديدة؟',
    nextup_cli_btn: 'فتح مشغّل الأوامر CLI',
    nextup_suggest_btn: 'إرسال اقتراح وحدة',
    sec03_kicker: '03/ المبادئ الهندسية',
    sec03_title: 'كيف نبني أنظمة سورس هايبر',
    sec03_desc: 'ستة مبادئ هندسية ثابتة تعكس أسلوب فريق السورس في بناء كل مكتبة، مصنع، وخدمة سحابية داخل المنظومة.',
    journey_kicker: 'رحلتنا',
    journey_title: 'من رؤية واضحة إلى منظومة مترابطة.',
    journey_phase_1: 'المرحلة 01 / التأسيس',
    journey_title_1: 'رؤية هندسية واضحة',
    journey_desc_1: 'نبدأ بتحديد أساس متين: أنظمة معيارية، أداء غير متزامن، وتجربة عملية للمطور.',
    journey_phase_2: 'المرحلة 02 / الأنظمة الأساسية',
    journey_title_2: 'بناء الأنظمة الأساسية',
    journey_desc_2: 'تتكون المنظومة من أدوات الحماية، مصانع البوتات، المكتبات، وواجهات التشغيل.',
    journey_phase_3: 'المرحلة 03 / التكامل',
    journey_title_3: 'ربط الطبقات واختبارها',
    journey_desc_3: 'تتكامل الخدمات مع قواعد البيانات والتخزين المؤقت ضمن تدفقات قابلة للفحص.',
    journey_phase_4: 'المرحلة 04 / التوسع',
    journey_title_4: 'منظومة قابلة للتوسع',
    journey_desc_4: 'اختر الوحدات المناسبة وابدأ من مساحة واحدة للتجربة والتخصيص.',
    journey_hint: 'حرّك لاستكشاف المراحل',
    sec04_kicker: '04/ سورس هايبر',
    sec04_title: 'سورس هايبر · Hyper Source',
    sec04_desc: 'مساحة عمل تفاعلية لأدوات الأتمتة، وتوليد القوالب البرمجية، واختبار تدفقات البوتات والبيانات قبل نشرها على خوادم الإنتاج.',
    studio_tab_workflow: 'مخطط سير العمل',
    studio_tab_schema: 'مخطط قاعدة البيانات',
    studio_tab_events: 'اختبار الأحداث',
    studio_btn_explore: 'استكشاف الاستوديو',
    studio_btn_web: 'تشغيل على الويب',
    sec05_kicker: '05/ مختبر التخصيص والتجربة',
    sec05_title: 'صمّم سيناريو التشغيل وجرّب الأوامر مباشرة',
    sec05_desc: 'بدّل بين سيناريوهات الإنتاج، اختر الوحدات المطلوبة في منظومتك، وشغّل أوامر hyper-cli التفاعلية لترى كيف تتكامل الطبقات قبل التنفيذ الفعلي.',
    preset_shield: 'حماية مجموعات عالية الكثافة',
    preset_factory: 'مصنع بوتات متعدد النسخ',
    preset_cloud: 'بنية بيانات ومراقبة سحابية',
    lab_pipeline_label: 'جاهزية خط التشغيل',
    lab_runner_title: 'مشغّل الأوامر التفاعلي · CLI RUNNER',
    lab_tip: 'جرّب تبديل الوحدات أو تشغيل أمر',
    lab_details: 'تفاصيل الأداة ←',
    footer_brand: 'سورس هايبر',
    footer_brand_home: 'العودة إلى أعلى الصفحة',
    footer_desc: 'أنظمة برمجية ومكتبات وبنية سحابية، صُمّمت لتعمل معًا بإتقان.',
    footer_cta_kicker: 'هندسة دقيقة. أنظمة تعمل معًا.',
    footer_cta_title: 'ابنِ أنظمتك القادمة على أساس أقوى.',
    footer_cta_desc: 'استكشف منظومة سورس هايبر، وابدأ بالوحدات التي تناسب مشروعك.',
    footer_cta_primary: 'استكشف الأنظمة',
    footer_cta_secondary: 'جرّب المختبر',
    footer_products_title: 'المنتجات',
    footer_browse_all: 'كل الأنظمة',
    footer_company_title: 'اكتشف سورس هايبر',
    footer_overview: 'نظرة عامة',
    footer_studio: 'الاستوديو',
    footer_journey: 'رحلة البناء',
    footer_principles: 'المبادئ الهندسية',
    footer_support: 'الدعم والتذاكر',
    footer_resources_title: 'الموارد',
    footer_lab: 'مختبر التخصيص',
    footer_releases: 'سجل الإصدارات',
    footer_cli_runner: 'مشغّل الأوامر CLI',
    footer_newsletter_label: 'تابع أخبار سورس هايبر',
    footer_newsletter_submit: 'انضم للقائمة',
    footer_newsletter_status_idle: 'الاشتراك البريدي غير مفعّل بعد؛ لن يتم إرسال بريدك حاليًا.',
    footer_newsletter_invalid: 'اكتب بريدًا إلكترونيًا صحيحًا للمتابعة.',
    footer_newsletter_unavailable: 'البريد صحيح، لكن خدمة الاشتراك غير متصلة بعد؛ لم يتم إرسال شيء.',
    footer_legal_label: 'روابط قانونية',
    footer_privacy: 'الخصوصية',
    footer_terms: 'الشروط',
    footer_privacy_link_label: 'قراءة سياسة الخصوصية',
    footer_terms_unavailable: 'الشروط غير منشورة بعد',
    footer_social_label: 'روابط التواصل',
    footer_github_unavailable: 'رابط GitHub غير مُعدّ',
    footer_telegram_unavailable: 'رابط Telegram غير مُعدّ',
    footer_back_to_top: 'العودة للأعلى',
    footer_copy: '© 2026 سورس هايبر · HYPER SOURCE. جميع الحقوق محفوظة.',
  },
  en: {
    page_title: 'HYPER SOURCE — Software Systems, Bot Factories & Async Libraries',
    brand_name: 'HYPER SOURCE',
    nav_main: 'Main navigation',
    nav_systems: 'Systems',
    nav_libraries: 'Libraries',
    nav_studio: 'Infrastructure',
    nav_index: 'Index',
    nav_lineup: 'Lineup',
    nav_principles: 'Principles',
    nav_lab: 'Lab',
    nav_browse: 'Browse Systems',
    nav_language: 'Language',
    nav_language_switcher: 'Language switcher',
    nav_mobile_drawer: 'Mobile navigation',
    nav_mobile_menu_open: 'Open navigation menu',
    nav_mobile_menu_close: 'Close navigation menu',
    mob_home: 'Home',
    mob_overview: '01/ Ecosystem Overview',
    mob_lineup: '02/ Complete Lineup',
    mob_principles: '03/ Core Principles',
    mob_studio: '04/ Hyper Source',
    mob_support: 'Support & Contact',
    hero_title: 'Complete Software Systems. Built with Precision.',
    hero_desc: 'An integrated ecosystem of software engines, automated bot factories, asynchronous Python libraries, PostgreSQL & Redis persistence, and cloud control panels engineered by Hyperion Team for developers and technical teams.',
    hero_cta_primary: 'Download Launcher',
    hero_cta_secondary: 'Explore Systems',
    hero_releases_link: 'All Launcher Releases',
    hero_studio_prompt: 'Looking for automation & simulation sandboxes?',
    hero_meta_1: 'Modular & Customizable Architecture',
    hero_meta_2: 'Zero Bloated Subscriptions',
    spec_title: 'Architecture & Runtime Summary',
    spec_stat_1: 'Core Modules',
    spec_stat_2: 'Design Principles',
    spec_stat_3: 'High Uptime',
    spec_row_1: 'Core Execution Layer',
    spec_row_2: 'Persistence & Fast Cache',
    spec_row_3: 'Supported Deploy Targets',
    spec_footer_by: 'CRAFTED BY HYPERION TEAM',
    spec_footer_cta: 'Try the Lab →',
    sec01_kicker: '01/ ECOSYSTEM OVERVIEW',
    sec01_title: 'A Unified Lineup of Modules & Cloud Services',
    sec01_desc: 'Every module in Hyper Source is designed to operate independently or as a cohesive stack backed by external databases, live telemetry, and clean CLI interfaces. Pick any system to jump directly to its live preview.',
    filter_all: 'All (11)',
    filter_ready: 'Production Ready',
    filter_advanced: 'Advanced Release',
    filter_dev: 'In Development',
    sec02_kicker: '02/ COMPLETE LINEUP',
    sec02_title: 'Systems, Libraries & Cloud Infrastructure',
    nextup_kicker: 'NEXT UP · ROADMAP',
    nextup_title: 'Upcoming Modules on the Hyper Source Roadmap',
    nextup_desc: 'We are actively building direct Docker Compose connectors, distributed log streaming, and turnkey deployment templates for engineering teams. Have a module idea?',
    nextup_cli_btn: 'Open CLI Runner',
    nextup_suggest_btn: 'Suggest a Module',
    sec03_kicker: '03/ ENGINEERING PRINCIPLES',
    sec03_title: 'How We Engineer Hyper Source Systems',
    sec03_desc: 'Six unwavering engineering principles reflecting Hyperion Team’s approach to building every library, factory, and cloud service across the ecosystem.',
    journey_kicker: 'OUR JOURNEY',
    journey_title: 'From a clear vision to a connected ecosystem.',
    journey_phase_1: 'PHASE 01 / FOUNDATION',
    journey_title_1: 'A clear engineering vision',
    journey_desc_1: 'Start with strong foundations: modular systems, asynchronous performance, and a practical developer experience.',
    journey_phase_2: 'PHASE 02 / CORE SYSTEMS',
    journey_title_2: 'Building the core systems',
    journey_desc_2: 'The ecosystem brings together protection tools, bot factories, libraries, and runtime interfaces.',
    journey_phase_3: 'PHASE 03 / INTEGRATION',
    journey_title_3: 'Connecting and testing layers',
    journey_desc_3: 'Services integrate with databases and caching through observable, testable workflows.',
    journey_phase_4: 'PHASE 04 / READY TO GROW',
    journey_title_4: 'An ecosystem ready to grow',
    journey_desc_4: 'Choose the modules you need and start in one workspace built for experimentation and customization.',
    journey_hint: 'SCROLL TO EXPLORE',
    sec04_kicker: '04/ HYPER SOURCE',
    sec04_title: 'Hyper Source · Interactive Workspace',
    sec04_desc: 'An interactive workspace for automation workflows, code template generation, and testing bot & database pipelines before production deployment.',
    studio_tab_workflow: 'Workflow Graph',
    studio_tab_schema: 'Database Schema',
    studio_tab_events: 'Event Sandbox',
    studio_btn_explore: 'Explore Studio',
    studio_btn_web: 'Run on Web',
    sec05_kicker: '05/ ARCHITECTURE & CLI LAB',
    sec05_title: 'Design Your Stack & Test Commands Live',
    sec05_desc: 'Switch between production presets, toggle the modules in your stack, and run interactive hyper-cli commands to inspect integration before deploying.',
    preset_shield: 'High-Density Group Protection',
    preset_factory: 'Multi-Instance Bot Factory',
    preset_cloud: 'Cloud Data & Telemetry Stack',
    lab_pipeline_label: 'PIPELINE READINESS',
    lab_runner_title: 'INTERACTIVE CLI RUNNER',
    lab_tip: 'Toggle modules or run a CLI command',
    lab_details: 'Module Details →',
    footer_brand: 'HYPER SOURCE',
    footer_brand_home: 'Back to top',
    footer_desc: 'Software systems, async libraries, and cloud infrastructure built to work together.',
    footer_cta_kicker: 'ENGINEERED TO WORK TOGETHER',
    footer_cta_title: 'Build your next system on a stronger foundation.',
    footer_cta_desc: 'Explore the Hyper Source ecosystem and choose the modules that fit your team.',
    footer_cta_primary: 'Explore systems',
    footer_cta_secondary: 'Try the lab',
    footer_products_title: 'Products',
    footer_browse_all: 'Browse all systems',
    footer_company_title: 'Discover Hyper Source',
    footer_overview: 'Ecosystem overview',
    footer_studio: 'Hyper Source studio',
    footer_journey: 'Our journey',
    footer_principles: 'Engineering principles',
    footer_support: 'Support & tickets',
    footer_resources_title: 'Resources',
    footer_lab: 'Customization lab',
    footer_releases: 'Release notes',
    footer_cli_runner: 'CLI runner',
    footer_newsletter_label: 'Get Hyper Source updates',
    footer_newsletter_submit: 'Join the list',
    footer_newsletter_status_idle: 'Newsletter signup is not connected yet; your email will not be sent.',
    footer_newsletter_invalid: 'Enter a valid email address to continue.',
    footer_newsletter_unavailable: 'Your email is valid, but newsletter signup is not configured. Nothing was sent.',
    footer_legal_label: 'Legal links',
    footer_privacy: 'Privacy',
    footer_terms: 'Terms',
    footer_privacy_link_label: 'Read the privacy policy',
    footer_terms_unavailable: 'Terms are not published yet',
    footer_social_label: 'Social links',
    footer_github_unavailable: 'GitHub profile is not configured',
    footer_telegram_unavailable: 'Telegram profile is not configured',
    footer_back_to_top: 'Back to top',
    footer_copy: '© 2026 HYPER SOURCE. All rights reserved.',
  }
};

const STATUS_LABELS = {
  active_redis: { ar: 'نشط · مزامنة REDIS', en: 'ACTIVE · REDIS SYNC' },
  running: { ar: 'يعمل', en: 'RUNNING' },
  standby: { ar: 'جاهز', en: 'STANDBY' },
  synced: { ar: 'متصل', en: 'SYNCED' },
  on: { ar: 'مفعّل', en: 'ON' },
  prod_ready: { ar: 'جاهز للإنتاج · ASYNC + DB', en: 'PRODUCTION READY · ASYNC + DB' },
  mod_core: { ar: 'نواة معيارية · جاهز', en: 'MODULAR CORE · READY' },
};

const PRINCIPLES_DATA = [
  {
    num: '01',
    arTitle: 'بنية غير متزامنة بالكامل',
    enTitle: 'Async-First Architecture',
    arDesc: 'معالجة الطلبات والأحداث المتزامنة دون حجب خيط التنفيذ الرئيسي، مما يضمن استجابة سريعة حتى تحت ضغط مرتفع.',
    enDesc: 'Handles concurrent requests and event streams without blocking the main event loop, ensuring low-latency responses under heavy load.',
  },
  {
    num: '02',
    arTitle: 'قواعد بيانات خارجية مستقرة',
    enTitle: 'PostgreSQL + Redis Persistence',
    arDesc: 'فصل البيانات الدائمة في PostgreSQL عن التخزين المؤقت السريع في Redis لحماية الحالة وضمان استمرارية التشغيل عند إعادة الإقلاع.',
    enDesc: 'Separates durable relational state in PostgreSQL from sub-millisecond caching in Redis to preserve data integrity across restarts.',
  },
  {
    num: '03',
    arTitle: 'جاهزية للأتمتة والـ CLI والوكلاء',
    enTitle: 'CLI & Automation Ready',
    arDesc: 'أوامر واضحة ومخرجات منظمة تتيح أتمتة النشر، وفحص الحالة، وإدارة العقد عبر الطرفية أو السكربتات البرمجية.',
    enDesc: 'Deterministic commands and structured outputs enable automated deployments, health checks, and node orchestration from any terminal.',
  },
  {
    num: '04',
    arTitle: 'ملكية كاملة ومرونة التخصيص',
    enTitle: 'Full Control & Modularity',
    arDesc: 'وحدات مستقلة واضحة الحدود تسمح بتعديل السلوك، وإضافة قواعد الحماية أو الأتمتة، والتحكم الكامل في بيئة التشغيل.',
    enDesc: 'Cleanly decoupled modules let you customize behavior, extend protection rules, and retain complete ownership of your runtime.',
  },
  {
    num: '05',
    arTitle: 'أداء عالٍ على خوادم Linux',
    enTitle: 'Native Linux VPS & Systemd',
    arDesc: 'تهيئة مهيأة للعمل المستمر على خوادم Linux مع إدارة الخدمات، ومراقبة الذاكرة، وإعادة التشغيل التلقائي عند الحاجة.',
    enDesc: 'Tuned for continuous execution on Linux VPS servers with systemd service supervision, memory bounds, and automatic recovery.',
  },
  {
    num: '06',
    arTitle: 'تشغيل فوري عبر الويب والواجهات',
    enTitle: 'Web & Dashboard Access',
    arDesc: 'لوحات متابعة وإدارة سلسة تعرض السجلات، وحالة المصانع، وصحة العقد بوضوح دون تعقيد بصري أو تشتيت.',
    enDesc: 'Clean web dashboards surface live logs, factory status, and node health clearly without visual clutter or distractions.',
  },
];

const HYPER_SYSTEMS = [
  {
    id: 'hyper-system-protection',
    num: '01',
    statusKey: 'ready',
    category: { ar: 'الحماية وإدارة المجموعات', en: 'Group Protection & Moderation' },
    title: 'Hyper System & Protection',
    subtitle: { ar: 'منظومة الحماية المتقدمة وإدارة المجموعات', en: 'Advanced Group Protection & Role Governance' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['Python Async', 'PostgreSQL', 'Redis', 'Linux VPS'],
    summary: {
      ar: 'منظومة متكاملة لحماية المجموعات والقنوات وإدارة الصلاحيات والرتب والقواعد التلقائية بدقة عالية واستجابة فورية.',
      en: 'An integrated engine for group & channel protection, granular role permissions, anti-spam filtering, and automated moderation rules with sub-second response.',
    },
    snippet: `hyper-cli init protection --db postgres --cache redis
hyper-cli start protection --workers 4`,
    previewType: 'protection',
  },
  {
    id: 'hyper-bot-factory',
    num: '02',
    statusKey: 'ready',
    category: { ar: 'مصانع البوتات', en: 'Automated Bot Factories' },
    title: 'Hyper Bot Factory',
    subtitle: { ar: 'مصنع البوتات المؤتمت', en: 'Multi-Instance Automated Bot Factory' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['Python Async', 'PostgreSQL', 'Redis', 'Linux VPS'],
    summary: {
      ar: 'إدارة وتوليد وتشغيل البوتات الفرعية بصورة مؤتمتة مع عزل البيانات، وتتبع حالة كل نسخة، وتحديث القوالب دون تعطيل الخدمة.',
      en: 'Provision, orchestrate, and run isolated sub-bot instances automatically with schema isolation, live health tracking, and zero-downtime template updates.',
    },
    snippet: `hyper-cli factory create --template group-shield --count 25
hyper-cli factory status --all`,
    previewType: 'factory',
  },
  {
    id: 'hyperuiio-engine',
    num: '03',
    statusKey: 'advanced',
    category: { ar: 'مكتبات المطورين', en: 'Developer Libraries' },
    title: 'Hypergram Engine',
    subtitle: { ar: 'مكتبة وتفرع مطوّر لـ Pyrogram / Kurigram / Aiogram', en: 'Enhanced Pyrogram / Kurigram / Aiogram Fork & UI Engine' },
    status: { ar: 'إصدار متقدم', en: 'Advanced Release' },
    tags: ['Python Async', 'Web/API'],
    summary: {
      ar: 'طبقة برمجية مطوّرة مبنية على Pyrogram / Kurigram / Aiogram لتنظيم المعالجات، وبناء القوائم والواجهات التفاعلية بكود نظيف ومقروء.',
      en: 'A refined async framework built atop Pyrogram / Kurigram / Aiogram to structure handlers, inline menus, and interactive panels with clean, maintainable code.',
    },
    snippet: `from Hypergram import Client, filters

router = Router(name="name_your_bot")
panel = Panel(title="My_Bot", columns=2)`,
    previewType: 'code',
  },
  {
    id: 'hyperlog-telemetry',
    num: '04',
    statusKey: 'ready',
    category: { ar: 'المراقبة والسجلات', en: 'Observability & Logs' },
    title: 'HyperLog Telemetry',
    subtitle: { ar: 'نظام السجلات والمراقبة اللحظية', en: 'Real-Time Telemetry & Structured Logging' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['Python Async', 'PostgreSQL', 'Redis', 'Linux VPS'],
    summary: {
      ar: 'تجميع وتصنيف الأحداث والأخطاء ومؤشرات الأداء لحظة بلحظة مع إمكانية البحث والتصفية وتتبع المسارات الحرجة.',
      en: 'Stream, classify, and query structured events, exceptions, and latency metrics in real time across critical execution paths.',
    },
    snippet: `hyper-cli logs tail --service hyper-shield --level info
hyper-cli logs stats --window 1h`,
    previewType: 'logs',
  },
  {
    id: 'hyper-support-tickets',
    num: '05',
    statusKey: 'ready',
    category: { ar: 'الدعم الفني والتذاكر', en: 'Support & Ticketing' },
    title: 'Hyper Support & Tickets',
    subtitle: { ar: 'نظام الدعم الفني والتذاكر بقاعدة PostgreSQL', en: 'PostgreSQL-Backed Protection Support & Ticket Engine' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['Python Async', 'PostgreSQL', 'Web/API'],
    summary: {
      ar: 'إدارة طلبات الدعم والتذاكر حسب الأولوية والحالة مع حفظ كامل للمحادثات والبيانات الوصفية في PostgreSQL.',
      en: 'Route and resolve protection support tickets by priority and state with full conversation history and metadata persisted in PostgreSQL.',
    },
    snippet: `hyper-cli tickets open --priority high --queue protection
hyper-cli tickets list --status open`,
    previewType: 'tickets',
  },
  {
    id: 'hyper-admin-panel',
    num: '06',
    statusKey: 'ready',
    category: { ar: 'الإدارة والتحكم', en: 'Administration & Control' },
    title: 'Hyper Admin Panel',
    subtitle: { ar: 'لوحة الإدارة والتحكم السحابية', en: 'Cloud Administration & Control Dashboard' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['Web/API', 'PostgreSQL', 'Redis'],
    summary: {
      ar: 'واجهة تحكم مركزية لمراقبة الخدمات، إدارة الصلاحيات، تبديل الإعدادات الفورية، ومتابعة صحة قواعد البيانات والذاكرة.',
      en: 'Centralized control plane to monitor active services, manage permissions, toggle live feature flags, and inspect database & cache health.',
    },
    snippet: `hyper-cli panel serve --host 127.0.0.1 --port 8080
hyper-cli panel health --verbose`,
    previewType: 'admin',
  },
  {
    id: 'channel-radar-shield',
    num: '07',
    statusKey: 'advanced',
    category: { ar: 'الرصد والحماية', en: 'Radar & Auto-Defense' },
    title: 'Channel Radar & Shield',
    subtitle: { ar: 'رادار الرصد والحماية التلقائية للقنوات', en: 'Automated Channel Radar & Defense' },
    status: { ar: 'إصدار متقدم', en: 'Advanced Release' },
    tags: ['Python Async', 'Redis', 'Linux VPS'],
    summary: {
      ar: 'مراقبة التغييرات والمنشورات والأنماط المشبوهة تلقائياً عبر القنوات المرتبطة مع استجابة فورية وفق القواعد المحددة.',
      en: 'Continuously monitors linked channels for anomalous activity and unauthorized changes, triggering instant rule-based countermeasures.',
    },
    snippet: `hyper-cli radar watch --channels @hyper_feed,@hyper_alerts
hyper-cli radar rules --reload`,
    previewType: 'radar',
  },
  {
    id: 'media-stream-core',
    num: '08',
    statusKey: 'dev',
    category: { ar: 'الوسائط والبث', en: 'Media & Streaming' },
    title: 'Media & Stream Core',
    subtitle: { ar: 'محرك البث الصوتي وتحميل الوسائط', en: 'Voice-Chat Streaming & Media Engine' },
    status: { ar: 'قيد التطوير', en: 'In Development' },
    tags: ['Python Async', 'Linux VPS', 'Web/API'],
    summary: {
      ar: 'معالجة الوسائط وإدارة قوائم البث الصوتي وتحميل الملفات بكفاءة عالية مع تحكم دقيق في استهلاك الموارد.',
      en: 'High-efficiency media pipeline and voice-chat audio queue engine with fine-grained memory and bandwidth controls.',
    },
    snippet: `hyper-cli stream queue --channel main-stage --bitrate 128k
hyper-cli media cache --clean-temp`,
    previewType: 'media',
  },
  {
    id: 'token-market-inspector',
    num: '09',
    statusKey: 'dev',
    category: { ar: 'البيانات والأسواق', en: 'Market & Token Data' },
    title: 'Token & Market Inspector',
    subtitle: { ar: 'فاحص بيانات الرموز والأسواق', en: 'Real-Time Token & Market Inspector' },
    status: { ar: 'قيد التطوير', en: 'In Development' },
    tags: ['Python Async', 'Redis', 'Web/API'],
    summary: {
      ar: 'استعلام وتحليل بيانات الرموز والأسواق وتخزين اللقطات السريعة في Redis لتقديم تقارير واضحة ومنظمة.',
      en: 'Queries and analyzes token metrics with Redis snapshot caching to deliver crisp, structured market reports.',
    },
    snippet: `hyper-cli market inspect --symbol TON --interval 5m
hyper-cli market cache --ttl 30`,
    previewType: 'market',
  },
  {
    id: 'cloud-db-redis-cluster',
    num: '10',
    statusKey: 'ready',
    category: { ar: 'البنية السحابية', en: 'Cloud Persistence' },
    title: 'Cloud DB & Redis Cluster',
    subtitle: { ar: 'البنية السحابية للتخزين العميق والتخزين السريع', en: 'PostgreSQL & Redis Cloud Persistence Layer' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['PostgreSQL', 'Redis', 'Linux VPS'],
    summary: {
      ar: 'بنية تحتية موثوقة تفصل التخزين العلائقي الدائم في PostgreSQL عن الذاكرة السريعة في Redis لضمان الأداء والاستقرار.',
      en: 'Resilient persistence backbone separating relational storage in PostgreSQL from ultra-fast in-memory state in Redis.',
    },
    snippet: `hyper-cli db ping --engine postgres,redis
hyper-cli db backup --target s3-snapshot`,
    previewType: 'cluster',
  },
  {
    id: 'hyper-cli-deployer',
    num: '11',
    statusKey: 'ready',
    category: { ar: 'الأتمتة والنشر', en: 'CLI & Deployment' },
    title: 'Hyper CLI & Deployer',
    subtitle: { ar: 'أداة سطر الأوامر والنشر الآلي', en: 'Unified Command-Line & Automated Deployer' },
    status: { ar: 'جاهز للنشر', en: 'Production Ready' },
    tags: ['Linux VPS', 'Windows', 'macOS', 'Python Async'],
    summary: {
      ar: 'أداة موحدة من سطر الأوامر لتثبيت الوحدات، تهيئة المتغيرات، فحص التبعيات، ونشر التحديثات بخطوات واضحة وموثوقة.',
      en: 'Unified CLI tool to install modules, configure environment variables, validate dependencies, and ship zero-friction production deployments.',
    },
    snippet: `pip install hypersource-cli
hyper-cli deploy --env production --verify`,
    previewType: 'cli',
  },
];

let activeStatusFilter = 'all';
const previewTabsState = {};
let currentStudioMode = 'workflow';
let currentModalSysId = null;
let currentLauncherTab = 'launcher';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function statusBadgeClassesLight(statusKey) {
  if (statusKey === 'ready') return 'bg-[#050507] text-white border border-[#050507] shadow-xs';
  if (statusKey === 'advanced') return 'bg-[#ECEEF2] text-[#18191F] border border-[#050507]/20 font-bold';
  return 'bg-[#F6F7F9] text-[#4B4E58] border border-[#050507]/15';
}

function statusBadgeClassesDark(statusKey) {
  if (statusKey === 'ready') return 'bg-white text-[#050507] border border-white shadow-xs font-bold';
  if (statusKey === 'advanced') return 'bg-[#171922] text-[#E4E6EB] border border-white/30';
  return 'bg-[#0D0F14] text-[#6E7280] border border-white/[0.12]';
}

function applyStaticTranslations() {
  const dict = UI_STRINGS[currentLang] || UI_STRINGS.ar;
  document.title = dict.page_title;

  const brandEl = document.getElementById('brand-name-text');
  if (brandEl) brandEl.textContent = dict.brand_name;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (dict[key]) el.setAttribute('aria-label', dict[key]);
  });

  const pipelineEl = document.getElementById('lab-pipeline-label');
  const runnerTitleEl = document.getElementById('lab-runner-title');
  if (pipelineEl) pipelineEl.textContent = dict.lab_pipeline_label;
  if (runnerTitleEl) runnerTitleEl.textContent = dict.lab_runner_title;

  document.querySelectorAll('.lang-pill-shell').forEach(shell => {
    shell.setAttribute('data-active-lang', currentLang);
  });
  document.querySelectorAll('[data-lang-option]').forEach(button => {
    const isActive = button.getAttribute('data-lang-option') === currentLang;
    button.className = isActive
      ? 'lang-pill-btn font-bold text-[#050507]'
      : 'lang-pill-btn font-medium text-[#A8ACB8] hover:text-white';
  });

  const mobileMenuButton = document.getElementById('mobile-menu-toggle');
  if (mobileMenuButton) {
    const menuLabel = mobileMenuButton.getAttribute('aria-expanded') === 'true'
      ? dict.nav_mobile_menu_close
      : dict.nav_mobile_menu_open;
    if (menuLabel) mobileMenuButton.setAttribute('aria-label', menuLabel);
  }
}

function renderPrinciples() {
  const grid = document.getElementById('principles-grid');
  if (!grid) return;
  grid.innerHTML = PRINCIPLES_DATA.map((p, idx) => {
    const mainTitle = currentLang === 'ar' ? p.arTitle : p.enTitle;
    const subTitle = currentLang === 'ar' ? p.enTitle : p.arTitle;
    const desc = currentLang === 'ar' ? p.arDesc : p.enDesc;
    return `
          <article style="--reveal-delay: ${idx * 70}ms;"
            class="principle-card-light rounded-3xl p-6 sm:p-7 reveal-item">
            <div class="inline-flex items-center justify-center font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#050507] text-white mb-3.5">${p.num}</div>
            <h3 class="font-display font-extrabold text-lg text-[#050507]">${escapeHtml(mainTitle)}</h3>
            <p class="mt-1 mb-2.5 font-mono text-[12px] text-[#4B4E58] font-medium">${escapeHtml(subTitle)}</p>
            <p class="text-sm text-[#4B4E58] leading-relaxed">${escapeHtml(desc)}</p>
          </article>
        `;
  }).join('');
  observeRevealElements(grid.querySelectorAll('.reveal-item'));
}

function renderQuickJumpBar() {
  const bar = document.getElementById('quick-jump-bar');
  if (!bar) return;
  bar.innerHTML = HYPER_SYSTEMS.map(sys => `
        <a href="#item-${sys.num}" class="btn-motion inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111319] border border-white/[0.12] hover:border-white/45 hover:bg-[#171A22] text-xs transition-colors">
          <span class="font-mono text-[11px] text-[#A8ACB8] font-bold">${sys.num}</span>
          <span class="font-medium text-white"><span dir="ltr">${escapeHtml(sys.title)}</span></span>
        </a>
      `).join('');
}

function buildInteractivePreviewHTML(sys) {
  const currentMode = previewTabsState[sys.id] || 'overview';
  const isAr = currentLang === 'ar';

  if (sys.previewType === 'protection') {
    return `
          <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.10]">
            <span class="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-white">
              <span class="live-dot-platinum" aria-hidden="true"></span>
              <span dir="ltr">SHIELD MONITOR · LIVE</span>
            </span>
            <div class="flex gap-1">
              <button type="button" onclick="setItemPreviewMode('${sys.id}', 'overview')" class="btn-motion px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${currentMode === 'overview' ? 'bg-white text-[#050507] font-bold' : 'bg-[#14161D] text-[#A8ACB8] border border-white/[0.12] hover:border-white/40'}">${isAr ? 'الحماية' : 'Shield'}</button>
              <button type="button" onclick="setItemPreviewMode('${sys.id}', 'rules')" class="btn-motion px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${currentMode === 'rules' ? 'bg-white text-[#050507] font-bold' : 'bg-[#14161D] text-[#A8ACB8] border border-white/[0.12] hover:border-white/40'}">${isAr ? 'القواعد' : 'Rules'}</button>
            </div>
          </div>
          ${currentMode === 'overview' ? `
            <div class="grid grid-cols-3 gap-3 text-center mb-4">
              <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10]">
                <div class="font-mono text-base font-bold text-white">248</div>
                <div class="text-[11px] text-[#6E7280] mt-0.5">${isAr ? 'مجموعة محمية' : 'Protected Groups'}</div>
              </div>
              <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10]">
                <div dir="ltr" class="font-mono text-base font-bold text-[#E4E6EB]">14ms</div>
                <div class="text-[11px] text-[#6E7280] mt-0.5">${isAr ? 'زمن الاستجابة' : 'Avg Latency'}</div>
              </div>
              <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10]">
                <div dir="ltr" class="font-mono text-base font-bold text-white">99.98%</div>
                <div class="text-[11px] text-[#6E7280] mt-0.5">${isAr ? 'استقرار الخدمة' : 'Uptime SLA'}</div>
              </div>
            </div>
            <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] space-y-2 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[#6E7280]">${isAr ? 'محرك الفلترة والرتب' : 'Filter & Role Engine'}</span>
                <span class="font-mono font-semibold text-white">${STATUS_LABELS.active_redis[currentLang]}</span>
              </div>
              <div class="w-full h-1 rounded-full bg-white/10 overflow-hidden">
                <div class="ambient-bar-motion w-2/3 h-full bg-gradient-to-r from-[#A8ACB8] to-[#FFFFFF] rounded-full"></div>
              </div>
            </div>
          ` : `
            <div class="space-y-2 text-xs">
              <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between">
                <span class="text-white">${isAr ? 'منع الروابط غير المصرح بها' : 'Block Unauthorized Links'}</span>
                <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-white text-[#050507] font-bold">${STATUS_LABELS.on[currentLang]}</span>
              </div>
              <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between">
                <span class="text-white">${isAr ? 'تدرج الصلاحيات والمشرفين' : 'Hierarchical Admin Roles'}</span>
                <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-white text-[#050507] font-bold">${STATUS_LABELS.on[currentLang]}</span>
              </div>
              <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between">
                <span class="text-white">${isAr ? 'حفظ السجلات في PostgreSQL' : 'PostgreSQL Audit Persistence'}</span>
                <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0B0C10] text-[#E4E6EB] border border-white/25">${STATUS_LABELS.synced[currentLang]}</span>
              </div>
            </div>
          `}
        `;
  }

  if (sys.previewType === 'factory') {
    return `
          <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.10]">
            <span dir="ltr" class="font-mono text-[11px] font-semibold text-white">BOT FACTORY · INSTANCES</span>
            <span dir="ltr" class="font-mono text-[11px] text-[#6E7280]">POOL: 3 RUNNING</span>
          </div>
          <div class="space-y-2.5 text-xs">
            <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between">
              <div>
                <div class="font-semibold text-white">${isAr ? 'نسخة الحماية #01' : 'Shield Worker #01'}</div>
                <div dir="ltr" class="font-mono text-[11px] text-[#6E7280]">pg_schema: hs_shield_01</div>
              </div>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded bg-white text-[#050507] font-bold">${STATUS_LABELS.running[currentLang]}</span>
            </div>
            <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between">
              <div>
                <div class="font-semibold text-white">${isAr ? 'نسخة الإدارة #02' : 'Admin Worker #02'}</div>
                <div dir="ltr" class="font-mono text-[11px] text-[#6E7280]">pg_schema: hs_admin_02</div>
              </div>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded bg-white text-[#050507] font-bold">${STATUS_LABELS.running[currentLang]}</span>
            </div>
            <div class="p-3 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between">
              <div>
                <div class="font-semibold text-white">${isAr ? 'نسخة التذاكر #03' : 'Support Worker #03'}</div>
                <div dir="ltr" class="font-mono text-[11px] text-[#6E7280]">pg_schema: hs_tickets_03</div>
              </div>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded bg-[#0B0C10] text-[#E4E6EB] border border-white/25">${STATUS_LABELS.standby[currentLang]}</span>
            </div>
          </div>
        `;
  }

  if (sys.previewType === 'cluster') {
    return `
          <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.10]">
            <span dir="ltr" class="font-mono text-[11px] font-semibold text-white">DATA TOPOLOGY</span>
            <span class="font-mono text-[11px] text-[#E4E6EB]">${STATUS_LABELS.synced[currentLang]}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 rounded-xl bg-[#12141B] border border-white/[0.10]">
              <div dir="ltr" class="font-mono font-bold text-white">PostgreSQL</div>
              <div class="text-[11px] text-[#6E7280] mt-1">${isAr ? 'تخزين علائقي دائم للسجلات، التذاكر، وحالات المصانع.' : 'Durable relational store for audit logs, tickets, and factory state.'}</div>
            </div>
            <div class="p-3.5 rounded-xl bg-[#12141B] border border-white/[0.10]">
              <div dir="ltr" class="font-mono font-bold text-[#E4E6EB]">Redis Cache</div>
              <div class="text-[11px] text-[#6E7280] mt-1">${isAr ? 'ذاكرة سريعة للحالات المؤقتة وتحديد المعدلات.' : 'Sub-millisecond memory cache for ephemeral state and rate limits.'}</div>
            </div>
          </div>
        `;
  }

  return `
        <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.10]">
          <span dir="ltr" class="font-mono text-[11px] font-semibold text-white">MODULE SPEC · ${sys.num}</span>
          <span dir="ltr" class="font-mono text-[11px] text-[#6E7280]">ASYNC READY</span>
        </div>
        <pre dir="ltr" class="p-3.5 rounded-xl bg-[#050507] border border-white/[0.12] text-[11px] sm:text-xs font-mono text-white overflow-x-auto text-left leading-relaxed">${escapeHtml(sys.snippet)}</pre>
      `;
}

function setItemPreviewMode(sysId, mode) {
  previewTabsState[sysId] = mode;
  renderLineup();
}

function renderLineup() {
  const container = document.getElementById('lineup-container');
  const countLabel = document.getElementById('lineup-count-label');
  if (!container) return;

  const isAr = currentLang === 'ar';
  const filtered = activeStatusFilter === 'all'
    ? HYPER_SYSTEMS
    : HYPER_SYSTEMS.filter(item => item.statusKey === activeStatusFilter);

  if (countLabel) {
    countLabel.textContent = isAr
      ? `عرض ${filtered.length} من ${HYPER_SYSTEMS.length} أنظمة`
      : `Showing ${filtered.length} of ${HYPER_SYSTEMS.length} systems`;
  }

  container.innerHTML = filtered.map((sys, idx) => {
    const tagsHtml = sys.tags.map(tag => `
          <span dir="ltr" class="font-mono text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#F6F7F9] border border-[#050507]/12 text-[#18191F] transition-colors duration-200 hover:border-[#050507]/40 hover:text-[#050507]">${escapeHtml(tag)}</span>
        `).join('');

    const delayMs = Math.min(idx * 50, 300);
    const arrowChar = getDirectionalArrow(true);
    const arrowHoverClass = isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1';
    const detailsAction = sys.id === 'hyper-system-protection'
      ? `<a href="hyper-system-protection.html" class="btn-motion btn-luxury-obsidian group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold">
          <span>${isAr ? 'رؤية المزيد' : 'Inspect System'}</span>
          <span class="transition-transform duration-200 ${arrowHoverClass}" aria-hidden="true">${arrowChar}</span>
        </a>`
      : `<button type="button" onclick="openSystemModal('${sys.id}')" class="btn-motion btn-luxury-obsidian group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer">
          <span>${isAr ? 'رؤية المزيد' : 'Inspect System'}</span>
          <span class="transition-transform duration-200 ${arrowHoverClass}" aria-hidden="true">${arrowChar}</span>
        </button>`;

    return `
          <article id="item-${sys.num}" style="--reveal-delay: ${delayMs}ms;" class="system-row-card-light grid grid-cols-1 lg:grid-cols-12 gap-8 items-center reveal-item">
            <div class="lg:col-span-6 space-y-4">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#050507] text-white">${sys.num}</span>
                <span class="text-xs font-semibold text-[#4B4E58]">${escapeHtml(sys.category[currentLang])}</span>
                <span class="text-[11px] font-bold px-3 py-0.5 rounded-full ${statusBadgeClassesLight(sys.statusKey)}">${escapeHtml(sys.status[currentLang])}</span>
              </div>

              <div>
                <h3 dir="ltr" class="font-display font-black text-2xl sm:text-[1.75rem] text-[#050507] leading-snug ${isAr ? 'text-right' : 'text-left'}">
                  ${escapeHtml(sys.title)}
                </h3>
                <p class="text-sm font-semibold text-[#4B4E58] mt-1">${escapeHtml(sys.subtitle[currentLang])}</p>
              </div>

              <p class="text-sm sm:text-[15px] text-[#4B4E58] leading-relaxed">
                ${escapeHtml(sys.summary[currentLang])}
              </p>

              <div class="flex flex-wrap gap-1.5 pt-1">
                ${tagsHtml}
              </div>

              <div class="pt-2">${detailsAction}</div>
            </div>

            <div class="lg:col-span-6">
              <div class="rounded-2xl border border-[#050507]/15 dark-grid-stage p-4 sm:p-6 text-white">
                ${buildInteractivePreviewHTML(sys)}
              </div>
            </div>
          </article>
        `;
  }).join('');

  observeRevealElements(container.querySelectorAll('.reveal-item'));
}

function setStatusFilter(filter) {
  activeStatusFilter = filter;
  document.querySelectorAll('.filter-pill').forEach(btn => {
    const isActive = btn.getAttribute('data-filter') === filter;
    btn.className = isActive
      ? 'btn-motion filter-pill px-4 py-1.5 rounded-full text-xs font-bold bg-white text-[#050507] shadow cursor-pointer'
      : 'btn-motion filter-pill px-4 py-1.5 rounded-full text-xs font-medium bg-[#12141A] text-[#A8ACB8] border border-white/[0.12] hover:border-white/45 hover:text-white cursor-pointer';
  });
  renderLineup();
}

/* Navbar Hover Drawer */
const NAV_DRAWER_DATA = {
  systems: {
    badge: { ar: '02/ التشكيلة الأساسية', en: '02/ CORE SYSTEMS' },
    heading: { ar: 'الأنظمة والمنظومات الجاهزة', en: 'Production-Ready Systems & Factories' },
    desc: {
      ar: 'انتقل مباشرة إلى أنظمة الحماية، المصانع، السجلات، والدعم الفني.',
      en: 'Jump directly to protection engines, bot factories, live telemetry, and support workflows.',
    },
    items: [
      { num: '01', title: 'Hyper System & Protection', sub: { ar: 'الحماية وإدارة المجموعات', en: 'Group Protection & Governance' }, href: '#item-01' },
      { num: '02', title: 'Hyper Bot Factory', sub: { ar: 'مصنع البوتات المؤتمت', en: 'Automated Bot Factory' }, href: '#item-02' },
      { num: '04', title: 'HyperLog Telemetry', sub: { ar: 'المراقبة والسجلات اللحظية', en: 'Live Logs & Telemetry' }, href: '#item-04' },
      { num: '05', title: 'Hyper Support & Tickets', sub: { ar: 'الدعم الفني والتذاكر', en: 'Protection Support & Tickets' }, href: '#item-05' },
      { num: '07', title: 'Channel Radar & Shield', sub: { ar: 'الرصد والحماية للقنوات', en: 'Channel Radar & Defense' }, href: '#item-07' },
      { num: '08', title: 'Media & Stream Core', sub: { ar: 'البث والوسائط', en: 'Streaming & Media Core' }, href: '#item-08' },
    ],
  },
  libraries: {
    badge: { ar: '02/ المكتبات والأوامر', en: '02/ LIBRARIES & CLI' },
    heading: { ar: 'مكتبات المطورين وأداة CLI', en: 'Developer Libraries & CLI Tooling' },
    desc: {
      ar: 'واجهات برمجية غير متزامنة ونشر سريع عبر سطر الأوامر.',
      en: 'Asynchronous Python SDKs and fast command-line deployment utilities.',
    },
    items: [
      { num: '03', title: 'Hypergram Engine', sub: { ar: 'مكتبة Pyrogram / Kurigram / Aiogram', en: 'Pyrogram / Kurigram / Aiogram Fork' }, href: '#item-03' },
      { num: '09', title: 'Token & Market Inspector', sub: { ar: 'بيانات الرموز والأسواق', en: 'Market & Token Data' }, href: '#item-09' },
      { num: '11', title: 'Hyper CLI & Deployer', sub: { ar: 'النشر الآلي والطرفية', en: 'Automated CLI Deployer' }, href: '#item-11' },
    ],
  },
  studio: {
    badge: { ar: '03–04/ البنية التحتية للسورس', en: '03–04/ STUDIO & INFRA' },
    heading: { ar: 'لوحة الإدارة، قواعد البيانات، وسورس هايبر', en: 'Admin Panel, Cloud DBs & Hyper Source' },
    desc: {
      ar: 'تحكم مركزي وبنية PostgreSQL + Redis واستعراض المبادئ الستة.',
      en: 'Centralized control, PostgreSQL + Redis persistence, and core engineering principles.',
    },
    items: [
      { num: '06', title: 'Hyper Admin Panel', sub: { ar: 'لوحة الإدارة السحابية', en: 'Cloud Control Panel' }, href: '#item-06' },
      { num: '10', title: 'Cloud DB & Redis Cluster', sub: { ar: 'التخزين العميق والتخزين السريع', en: 'PostgreSQL & Redis Cluster' }, href: '#item-10' },
      { num: '03/', title: 'Engineering Principles', sub: { ar: '6 مبادئ ثابتة للبناء', en: '6 Core Architectural Rules' }, href: '#section-principles' },
      { num: '04/', title: 'Hyper Source', sub: { ar: 'مساحة الاختبار والمخططات', en: 'Interactive Sandbox & Schemas' }, href: '#section-studio' },
    ],
  },
};

let activeNavDrawerKey = null;
let navDrawerCloseTimer = null;

function syncNavAriaExpanded(openKey) {
  document.querySelectorAll('.nav-trigger').forEach(btn => {
    const key = btn.getAttribute('data-drawer-key');
    const expanded = Boolean(openKey && key === openKey);
    btn.setAttribute('aria-expanded', String(expanded));
    btn.classList.toggle('text-white', expanded);
  });
}

function renderNavDrawerContent(key) {
  const data = NAV_DRAWER_DATA[key] || NAV_DRAWER_DATA.systems;
  const body = document.getElementById('nav-drawer-body');
  if (!body) return;
  const isAr = currentLang === 'ar';
  const arrow = getDirectionalArrow(true);

  const cardsHtml = data.items.map(item => `
        <a href="${item.href}" onclick="closeNavDrawerImmediately()" class="nav-drawer-link group block p-3.5 rounded-xl bg-[#12141B] border border-white/[0.12] hover:border-white/45 hover:bg-[#181B24]">
          <div class="flex items-center justify-between text-xs font-mono text-[#A8ACB8] mb-1">
            <span>${item.num}</span>
            <span class="transition-transform duration-200 ${isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'} text-white">${arrow}</span>
          </div>
          <div dir="ltr" class="font-display font-bold text-sm text-white ${isAr ? 'text-right' : 'text-left'}">${escapeHtml(item.title)}</div>
          <div class="text-xs text-[#6E7280] mt-0.5">${escapeHtml(item.sub[currentLang])}</div>
        </a>
      `).join('');

  body.innerHTML = `
        <div class="col-span-4 space-y-2.5">
          <div class="font-mono text-xs text-[#A8ACB8]">${escapeHtml(data.badge[currentLang])}</div>
          <h3 class="font-display font-extrabold text-xl text-white">${escapeHtml(data.heading[currentLang])}</h3>
          <p class="text-xs sm:text-sm text-[#A8ACB8] leading-relaxed">${escapeHtml(data.desc[currentLang])}</p>
          <div class="pt-2 flex flex-wrap gap-2">
            <a href="#section-overview" onclick="closeNavDrawerImmediately()" class="btn-motion btn-luxury-primary inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold">
              ${isAr ? 'فهرس الأنظمة' : 'Systems Index'}
            </a>
            <button type="button" onclick="closeNavDrawerImmediately(); openLauncherModal('cli')" class="btn-motion inline-flex items-center px-3 py-1.5 rounded-lg bg-[#14161D] border border-white/[0.14] hover:border-white/45 text-[#E4E6EB] text-xs font-mono cursor-pointer">
              <span dir="ltr">hyper-cli</span>
            </button>
          </div>
        </div>
        <div class="col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
          ${cardsHtml}
        </div>
      `;
  body.classList.remove('nav-content-enter');
  void body.offsetWidth;
  body.classList.add('nav-content-enter');
}

function openNavDrawer(key) {
  if (navDrawerCloseTimer) {
    clearTimeout(navDrawerCloseTimer);
    navDrawerCloseTimer = null;
  }
  const drawer = document.getElementById('nav-hover-drawer');
  if (!drawer) return;

  renderNavDrawerContent(key);
  activeNavDrawerKey = key;
  syncNavAriaExpanded(key);

  drawer.classList.remove('hidden');
  requestAnimationFrame(() => drawer.classList.add('is-open'));
}

function toggleNavDrawer(key) {
  const drawer = document.getElementById('nav-hover-drawer');
  if (drawer && drawer.classList.contains('is-open') && activeNavDrawerKey === key) {
    closeNavDrawerImmediately();
  } else {
    openNavDrawer(key);
  }
}

function scheduleNavDrawerClose() {
  if (navDrawerCloseTimer) clearTimeout(navDrawerCloseTimer);
  navDrawerCloseTimer = setTimeout(() => closeNavDrawerImmediately(), 220);
}

function cancelNavDrawerClose() {
  if (navDrawerCloseTimer) {
    clearTimeout(navDrawerCloseTimer);
    navDrawerCloseTimer = null;
  }
}

function closeNavDrawerImmediately() {
  if (navDrawerCloseTimer) {
    clearTimeout(navDrawerCloseTimer);
    navDrawerCloseTimer = null;
  }
  const drawer = document.getElementById('nav-hover-drawer');
  activeNavDrawerKey = null;
  syncNavAriaExpanded(null);
  if (!drawer) return;
  drawer.classList.remove('is-open');
  setTimeout(() => {
    if (!drawer.classList.contains('is-open')) drawer.classList.add('hidden');
  }, 260);
}

/* Studio Preview Switcher */
function switchStudioMode(mode) {
  currentStudioMode = mode;
  const isAr = currentLang === 'ar';
  document.querySelectorAll('.studio-tab').forEach(tab => {
    const active = tab.id === `studio-tab-${mode}`;
    tab.className = active
      ? 'btn-motion studio-tab px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-[#050507] cursor-pointer'
      : 'btn-motion studio-tab px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#12141A] text-[#A8ACB8] border border-white/[0.12] hover:border-white/40 hover:text-white cursor-pointer';
  });

  const box = document.getElementById('studio-preview-content');
  if (!box) return;

  if (mode === 'workflow') {
    box.innerHTML = `
          <div class="p-3.5 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between gap-2">
            <span class="font-semibold text-white">${isAr ? '01. استقبال الحدث غير المتزامن' : '01. Ingest Async Event'}</span>
            <span dir="ltr" class="text-[11px] text-[#A8ACB8]">Async Event Loop</span>
          </div>
          <div class="p-3.5 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between gap-2">
            <span class="font-semibold text-white">${isAr ? '02. التحقق والقواعد في Redis' : '02. Validate Rules in Redis'}</span>
            <span dir="ltr" class="text-[11px] text-[#A8ACB8]">Sub-ms Cache</span>
          </div>
          <div class="p-3.5 rounded-xl bg-[#12141B] border border-white/[0.10] flex items-center justify-between gap-2">
            <span class="font-semibold text-white">${isAr ? '03. تسجيل الحالة في PostgreSQL' : '03. Persist State in PostgreSQL'}</span>
            <span dir="ltr" class="text-[11px] text-[#A8ACB8]">Durable Store</span>
          </div>
        `;
  } else if (mode === 'schema') {
    box.innerHTML = `
          <pre dir="ltr" class="p-3.5 rounded-xl bg-[#050507] border border-white/[0.12] text-white overflow-x-auto text-left leading-relaxed">CREATE TABLE IF NOT EXISTS hyper_instances (
  id BIGSERIAL PRIMARY KEY,
  module_code VARCHAR(32) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);</pre>
        `;
  } else {
    box.innerHTML = `
          <div class="p-3.5 rounded-xl bg-[#12141B] border border-white/[0.10] space-y-1.5 text-left" dir="ltr">
            <div class="text-white font-semibold">[OK] event.dispatch -> hyper-shield (11ms)</div>
            <div class="text-[#A8ACB8]">[OK] redis.set -> session:8841 (ttl=300s)</div>
            <div class="text-[#6E7280]">[OK] pg.insert -> audit_logs (committed)</div>
          </div>
        `;
  }
}

/* System Modal Logic */
let currentModalSnippet = '';
let modalCloseTimer = null;

function openSystemModal(sysId) {
  const sys = HYPER_SYSTEMS.find(s => s.id === sysId);
  if (!sys) return;
  currentModalSysId = sysId;
  const isAr = currentLang === 'ar';

  closeNavDrawerImmediately();
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }

  document.getElementById('modal-sys-index').textContent = sys.num;
  document.getElementById('modal-sys-category').textContent = sys.category[currentLang];
  document.getElementById('modal-sys-title').textContent = `${sys.title} — ${sys.subtitle[currentLang]}`;
  document.getElementById('modal-sys-desc').textContent = sys.summary[currentLang];
  const statusEl = document.getElementById('modal-sys-status');
  statusEl.textContent = sys.status[currentLang];
  statusEl.className = `text-xs font-semibold px-3 py-1 rounded-full ${statusBadgeClassesDark(sys.statusKey)}`;

  document.getElementById('modal-sys-tags').innerHTML = sys.tags.map(t => `
        <span dir="ltr" class="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#14161D] border border-white/[0.14] text-[#A8ACB8]">${escapeHtml(t)}</span>
      `).join('');

  currentModalSnippet = sys.snippet;
  document.getElementById('modal-sys-code').textContent = sys.snippet;
  document.getElementById('modal-snippet-label').textContent = isAr ? 'نموذج التهيئة والتشغيل' : 'Configuration & Run Snippet';
  document.getElementById('copy-snippet-btn').textContent = isAr ? 'نسخ المقتطف' : 'Copy Snippet';
  document.getElementById('modal-test-cli-btn').textContent = isAr ? 'اختبار عبر hyper-cli' : 'Test via hyper-cli';
  document.getElementById('modal-close-btn').textContent = isAr ? 'إغلاق' : 'Close';

  const modal = document.getElementById('system-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  requestAnimationFrame(() => modal.classList.add('is-open'));
}

function closeSystemModal() {
  const modal = document.getElementById('system-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  currentModalSysId = null;
  modal.classList.remove('is-open');
  modalCloseTimer = setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 240);
}

function copyModalSnippet() {
  if (!currentModalSnippet) return;
  const btn = document.getElementById('copy-snippet-btn');
  const isAr = currentLang === 'ar';
  const onCopied = () => {
    if (btn) btn.textContent = isAr ? 'تم النسخ ✓' : 'Copied ✓';
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentModalSnippet).then(onCopied).catch(() => {
      fallbackCopyText(currentModalSnippet);
      onCopied();
    });
  } else {
    fallbackCopyText(currentModalSnippet);
    onCopied();
  }
}

function fallbackCopyText(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch (_) { }
}

/* Launcher / CLI / Releases Modal */
let launcherCloseTimer = null;

function openLauncherModal(tab = 'launcher') {
  closeNavDrawerImmediately();
  if (launcherCloseTimer) {
    clearTimeout(launcherCloseTimer);
    launcherCloseTimer = null;
  }
  const modal = document.getElementById('launcher-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  switchLauncherTab(tab);
  requestAnimationFrame(() => modal.classList.add('is-open'));
}

function closeLauncherModal() {
  const modal = document.getElementById('launcher-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.remove('is-open');
  launcherCloseTimer = setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 240);
}

function switchLauncherTab(tab) {
  currentLauncherTab = tab;
  const isAr = currentLang === 'ar';

  const tabLabels = {
    launcher: isAr ? 'المشغّل' : 'Launcher',
    cli: isAr ? 'واجهة CLI' : 'CLI Runner',
    releases: isAr ? 'الإصدارات' : 'Releases',
  };

  document.querySelectorAll('.ltab').forEach(btn => {
    const key = btn.getAttribute('data-ltab');
    const active = key === tab;
    btn.textContent = tabLabels[key] || key;
    btn.className = active
      ? 'ltab px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-[#050507] cursor-pointer'
      : 'ltab px-3 py-1.5 rounded-lg text-xs font-medium text-[#A8ACB8] border border-white/[0.14] hover:border-white/40 cursor-pointer';
  });

  const body = document.getElementById('launcher-modal-body');
  if (!body) return;

  if (tab === 'launcher') {
    body.innerHTML = `
          <h3 id="launcher-modal-title" class="font-display font-bold text-xl text-white">${isAr ? 'تحميل مشغّل سورس هايبر · Hyper Launcher' : 'Download Hyper Source Launcher'}</h3>
          <p class="text-sm text-[#A8ACB8] leading-relaxed">
            ${isAr ? 'اختر بيئة التشغيل المناسبة لإدارة وتحديث وحدات سورس هايبر والاتصال بقواعد بيانات التخزين العميق والتخزين السريع.' : 'Select your target operating system to install, update, and manage Hyper Source modules with PostgreSQL & Redis.'}
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div class="p-4 rounded-2xl border border-white/[0.12] bg-[#12141B] space-y-2">
              <div dir="ltr" class="font-mono text-xs font-bold text-white">Linux (x64 / ARM64)</div>
              <p class="text-xs text-[#6E7280]">${isAr ? 'مثالي لخوادم VPS والإنتاج المستمر.' : 'Ideal for production VPS servers.'}</p>
              <pre dir="ltr" class="p-2 rounded bg-[#050507] border border-white/[0.12] text-[11px] font-mono text-white overflow-x-auto">curl -fsSL https://get.hypersource.dev/linux | sh</pre>
            </div>
            <div class="p-4 rounded-2xl border border-white/[0.12] bg-[#12141B] space-y-2">
              <div dir="ltr" class="font-mono text-xs font-bold text-white">Windows (64-bit)</div>
              <p class="text-xs text-[#6E7280]">${isAr ? 'للتطوير المحلي والاختبار السريع.' : 'For local development & rapid testing.'}</p>
              <pre dir="ltr" class="p-2 rounded bg-[#050507] border border-white/[0.12] text-[11px] font-mono text-white overflow-x-auto">winget install HyperSource.CLI</pre>
            </div>
            <div class="p-4 rounded-2xl border border-white/[0.12] bg-[#12141B] space-y-2">
              <div dir="ltr" class="font-mono text-xs font-bold text-white">macOS (Apple Silicon / Intel)</div>
              <p class="text-xs text-[#6E7280]">${isAr ? 'متوافق مع بيئات التطوير الحديثة.' : 'Optimized for modern macOS setups.'}</p>
              <pre dir="ltr" class="p-2 rounded bg-[#050507] border border-white/[0.12] text-[11px] font-mono text-white overflow-x-auto">brew install hypersource/tap/cli</pre>
            </div>
          </div>
        `;
  } else if (tab === 'cli') {
    body.innerHTML = `
          <h3 id="launcher-modal-title" class="font-display font-bold text-xl text-white">${isAr ? 'واجهة سطر الأوامر · hyper-cli' : 'Command-Line Interface · hyper-cli'}</h3>
          <p class="text-sm text-[#A8ACB8]">
            ${isAr ? 'أداة سطر أوامر سريعة لفحص الأنظمة، التحقق من اتصال قواعد البيانات، وتشغيل الوحدات.' : 'Fast CLI tooling to inspect modules, verify database connectivity, and launch production workers.'}
          </p>
          <pre dir="ltr" class="p-4 rounded-2xl bg-[#050507] border border-white/[0.12] text-xs font-mono text-white overflow-x-auto text-left leading-relaxed">$ hyper-cli list
01  hyper-system-protection   [ready]
02  hyper-bot-factory           [ready]
03  hyperuiio-engine            [advanced]
10  cloud-db-redis-cluster      [ready]
11  hyper-cli-deployer          [ready]

$ hyper-cli doctor --check postgres,redis
PostgreSQL connection: OK (12ms)
Redis cache node:      OK (2ms)</pre>
        `;
  } else {
    body.innerHTML = `
          <h3 id="launcher-modal-title" class="font-display font-bold text-xl text-white">${isAr ? 'سجل الإصدارات · Releases' : 'Release History · Releases'}</h3>
          <div class="space-y-3 text-sm">
            <div class="p-4 rounded-2xl border border-white/25 bg-[#12141B]">
              <div class="flex items-center justify-between font-mono text-xs">
                <span dir="ltr" class="font-bold text-white">v2026.4 · Current</span>
                <span class="text-[#A8ACB8]">${isAr ? 'مستقر' : 'Stable'}</span>
              </div>
              <p class="mt-1.5 text-xs sm:text-sm text-[#A8ACB8]">${isAr ? 'تحسين استعلامات PostgreSQL، وتوسيع دعم أوامر hyper-cli، وتنقيح التشكيلة إلى 11 نظاماً.' : 'Optimized asyncpg PostgreSQL pooling, expanded hyper-cli commands, and refined the 11-module lineup.'}</p>
            </div>
            <div class="p-4 rounded-2xl border border-white/[0.12] bg-[#0D0F14]">
              <div class="flex items-center justify-between font-mono text-xs">
                <span dir="ltr" class="font-bold text-[#E4E6EB]">v2026.3</span>
                <span class="text-[#6E7280]">${isAr ? 'سابق' : 'Previous'}</span>
              </div>
              <p class="mt-1.5 text-xs sm:text-sm text-[#A8ACB8]">${isAr ? 'إطلاق طبقات التخزين السريع في Redis وتحسين إدارة المصانع والنسخ.' : 'Introduced Redis sub-millisecond state caching and isolated multi-worker factory orchestration.'}</p>
            </div>
          </div>
        `;
  }
}

function toggleMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('mobile-menu-toggle');
  if (!drawer || !btn) return;

  if (btn.getAttribute('aria-expanded') === 'true') {
    closeMobileDrawer();
    return;
  }

  drawer.classList.remove('hidden');
  drawer.removeAttribute('inert');
  drawer.setAttribute('aria-hidden', 'false');
  btn.setAttribute('aria-expanded', 'true');
  const dict = UI_STRINGS[currentLang] || UI_STRINGS.ar;
  btn.setAttribute('aria-label', dict.nav_mobile_menu_close);
  requestAnimationFrame(() => drawer.classList.add('is-open'));
}

function closeMobileDrawer(restoreFocus = false) {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('mobile-menu-toggle');
  if (!drawer) return;
  const wasOpen = btn && btn.getAttribute('aria-expanded') === 'true';
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    const dict = UI_STRINGS[currentLang] || UI_STRINGS.ar;
    btn.setAttribute('aria-label', dict.nav_mobile_menu_open);
    if (restoreFocus && wasOpen) btn.focus();
  }
  window.setTimeout(() => {
    if (!btn || btn.getAttribute('aria-expanded') !== 'true') drawer.classList.add('hidden');
  }, 220);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSystemModal();
    closeLauncherModal();
    closeNavDrawerImmediately();
    closeMobileDrawer(true);
  }
});

document.addEventListener('pointerdown', event => {
  const drawer = document.getElementById('mobile-drawer');
  const button = document.getElementById('mobile-menu-toggle');
  if (!drawer || !button || button.getAttribute('aria-expanded') !== 'true') return;
  if (drawer.contains(event.target) || button.contains(event.target)) return;
  closeMobileDrawer();
});

document.getElementById('system-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'system-modal') closeSystemModal();
});

document.getElementById('launcher-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'launcher-modal') closeLauncherModal();
});

/* Scroll Stage Tribute & Progress Observer */
const SCROLL_TRIBUTES = [
  {
    stage: { ar: '00 / البداية', en: '00 / OVERVIEW' },
    note: {
      ar: 'لمسة هندسية واضحة من فريق السورس: معمارية منظمة، أداء غير متزامن، وتجربة قراءة مريحة من أول ثانية.',
      en: 'Precision engineering by Hyperion Team: clean async architecture and a distraction-free developer experience.',
    },
  },
  {
    stage: { ar: '01 / الفهرس السريع', en: '01 / QUICK INDEX' },
    note: {
      ar: 'تنظيم ذكي يسهّل الوصول لأي وحدة؛ واضح إن فريق السورس بيهتم بأدق تفاصيل تجربة المطور قبل أي شيء.',
      en: 'Instant navigation across every module — crafted with developer ergonomics first.',
    },
  },
  {
    stage: { ar: '02 / التشكيلة (01–11)', en: '02 / LINEUP (01–11)' },
    note: {
      ar: 'هندسة حقيقية وراء كل نظام ومصنع ومكتبة؛ شغل متعوب عليه يجمع بين السرعة وقابلية التوسع.',
      en: 'Real systems engineering behind every bot factory, library, and service — fast and scalable.',
    },
  },
  {
    stage: { ar: '03 / المبادئ الهندسية', en: '03 / PRINCIPLES' },
    note: {
      ar: 'فصل قواعد البيانات وRedis والاعتماد على Async وCLI يثبت عقلية مهندس بيبني لأنظمة تعيش وتستقر.',
      en: 'Decoupled PostgreSQL + Redis persistence, async loops, and CLI-first automation built to last.',
    },
  },
  {
    stage: { ar: 'مسار البناء', en: 'BUILD JOURNEY' },
    note: {
      ar: 'من أساس هندسي واضح إلى منظومة مترابطة من الأدوات والوحدات القابلة للتخصيص.',
      en: 'From clear engineering foundations to a connected ecosystem of customizable tools and modules.',
    },
  },
  {
    stage: { ar: '04 / سورس هايبر', en: '04 / HYPER SOURCE' },
    note: {
      ar: 'مساحة اختبار ومعاينة بتفاصيل دقيقة؛ لمسات فريق السورس في الربط وسلاسة الواجهة تدي إحساس بمنصة جاهزة للإنتاج.',
      en: 'Live workflow previews and schema inspection — production-ready craftsmanship in every detail.',
    },
  },
  {
    stage: { ar: '05 / الختام والتواصل', en: '05 / FOOTER & CONTACT' },
    note: {
      ar: 'اتساق بصري وهندسي من أول سطر لآخر سطر — تحية كبيرة لشغل فريق السورس وتفاصيله اللي بتفرّق.',
      en: 'End-to-end architectural consistency — crafted by Hyperion Team with attention to every detail.',
    },
  },
];

let currentTributeIndex = -1;
let scrollRevealObserver = null;
let scrollUpdateFrame = null;
let scrollBannerTimer = null;

function updateScrollTribute(ratio, forceRefresh = false) {
  let idx = 0;
  if (ratio >= 0.93) idx = 6;
  else if (ratio >= 0.78) idx = 5;
  else if (ratio >= 0.68) idx = 4;
  else if (ratio >= 0.54) idx = 3;
  else if (ratio >= 0.18) idx = 2;
  else if (ratio >= 0.06) idx = 1;
  else idx = 0;

  const pctEl = document.getElementById('dev-banner-pct');
  if (pctEl) pctEl.textContent = `${Math.round(ratio * 100)}%`;

  if (idx !== currentTributeIndex || forceRefresh) {
    currentTributeIndex = idx;
    const item = SCROLL_TRIBUTES[idx];
    const stageEl = document.getElementById('dev-banner-stage');
    const noteEl = document.getElementById('dev-banner-note');
    if (stageEl) stageEl.textContent = item.stage[currentLang];
    if (noteEl) {
      noteEl.textContent = item.note[currentLang];
      noteEl.style.opacity = '1';
    }
  }
}

function updateActiveNavSection() {
  const navLinks = document.querySelectorAll('a[data-nav-section]');
  if (!navLinks.length) return;
  const probeY = window.scrollY + 130;
  let currentId = '';
  navLinks.forEach(link => {
    const targetId = link.getAttribute('data-nav-section');
    const sec = document.getElementById(targetId);
    if (sec && sec.offsetTop <= probeY) currentId = targetId;
  });
  navLinks.forEach(link => {
    const isCurrent = link.getAttribute('data-nav-section') === currentId;
    link.classList.toggle('is-active-nav', isCurrent);
    link.classList.toggle('text-white', isCurrent);
  });
}

function updateScrollProgress(forceRefresh = false) {
  const bar = document.getElementById('scroll-progress-bar');
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc.scrollTop || 0;
  document.body.classList.toggle('is-nav-scrolled', scrollTop > 40);
  const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
  const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

  if (bar) bar.style.transform = `scaleX(${ratio})`;
  updateScrollTribute(ratio, forceRefresh);
  updateActiveNavSection();
}

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < viewHeight * 0.96 && rect.bottom > 0;
}

function observeRevealElements(nodeList) {
  const items = Array.from(nodeList || []);
  if (!items.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  if (!scrollRevealObserver) {
    scrollRevealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add('is-visible');
          scrollRevealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px 40px 0px' });
  }

  items.forEach(el => {
    if (el.classList.contains('is-visible')) return;
    if (isElementInViewport(el)) {
      requestAnimationFrame(() => el.classList.add('is-visible'));
    } else {
      scrollRevealObserver.observe(el);
    }
  });
}

function initScrollReveal() {
  observeRevealElements(document.querySelectorAll('.reveal-item'));
  updateScrollProgress();

  const onScrollOrResize = () => {
    if (scrollUpdateFrame !== null) return;
    scrollUpdateFrame = requestAnimationFrame(() => {
      scrollUpdateFrame = null;
      updateScrollProgress();
    });
  };

  const onScrollActivity = () => {
    if (scrollBannerTimer !== null) {
      clearTimeout(scrollBannerTimer);
      scrollBannerTimer = null;
    }

    if (window.scrollY <= 120) {
      document.body.classList.remove('is-scroll-active');
      return;
    }

    document.body.classList.add('is-scroll-active');
    scrollBannerTimer = window.setTimeout(() => {
      document.body.classList.remove('is-scroll-active');
      scrollBannerTimer = null;
    }, 1600);
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('scroll', onScrollActivity, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
}

/* Interactive Lab Logic */
const LAB_PRESETS = {
  shield: {
    title: { ar: 'منظومة الحماية الفورية وحفظ الحالة', en: 'Real-Time Group Shield & State Persistence' },
    desc: {
      ar: 'تجمع بين فلترة الأحداث اللحظية، التخزين السريع في Redis، والسجل الدائم في PostgreSQL لضمان عدم ضياع أي قرار إداري.',
      en: 'Combines real-time event filtering, sub-millisecond Redis caching, and durable PostgreSQL audit logs.',
    },
    selected: ['hyper-system-protection', 'hyperlog-telemetry', 'cloud-db-redis-cluster'],
  },
  factory: {
    title: { ar: 'تشغيل مصنع بوتات متعدد النسخ بعزل كامل', en: 'Multi-Instance Bot Factory with Full Isolation' },
    desc: {
      ar: 'توليد وإدارة نسخ متعددة مع مراقبة التذاكر ولوحة تحكم مركزية لحالة كل نسخة وقاعدة بياناتها.',
      en: 'Provision and supervise multiple isolated worker instances with ticket routing and centralized health dashboards.',
    },
    selected: ['hyper-bot-factory', 'hyper-support-tickets', 'hyper-admin-panel'],
  },
  cloud: {
    title: { ar: 'بنية بيانات ومراقبة وأتمتة سحابية', en: 'Cloud Data, Radar & CLI Automation Stack' },
    desc: {
      ar: 'تهيئة اتصال PostgreSQL + Redis مع أدوات النشر السريع وفحص صحة العقد عبر سطر الأوامر.',
      en: 'Configures PostgreSQL + Redis clusters alongside automated channel radar and CLI health verification.',
    },
    selected: ['cloud-db-redis-cluster', 'hyper-cli-deployer', 'channel-radar-shield'],
  },
};

let currentLabPreset = 'shield';
let selectedLabIds = new Set(LAB_PRESETS.shield.selected);

function applyRetentionPreset(presetKey) {
  const preset = LAB_PRESETS[presetKey];
  if (!preset) return;
  currentLabPreset = presetKey;
  selectedLabIds = new Set(preset.selected);

  document.querySelectorAll('.preset-chip').forEach(btn => {
    const active = btn.getAttribute('data-preset') === presetKey;
    btn.className = active
      ? 'preset-chip is-selected px-3.5 py-2 rounded-xl text-xs border border-[#050507] cursor-pointer'
      : 'preset-chip px-3.5 py-2 rounded-xl text-xs bg-white text-[#4B4E58] border border-[#050507]/15 hover:border-[#050507]/45 cursor-pointer';
  });

  const titleEl = document.getElementById('lab-preset-title');
  const descEl = document.getElementById('lab-preset-desc');
  if (titleEl) titleEl.textContent = preset.title[currentLang];
  if (descEl) descEl.textContent = preset.desc[currentLang];

  renderLabModules();
  runCliCommand('status');
}

function toggleLabModule(sysId) {
  if (selectedLabIds.has(sysId)) {
    if (selectedLabIds.size > 1) selectedLabIds.delete(sysId);
  } else {
    selectedLabIds.add(sysId);
  }
  renderLabModules();
}

function renderLabModules() {
  const grid = document.getElementById('lab-modules-grid');
  if (!grid) return;
  const isAr = currentLang === 'ar';

  const featuredIds = [
    'hyper-system-protection',
    'hyper-bot-factory',
    'hyperlog-telemetry',
    'hyper-support-tickets',
    'cloud-db-redis-cluster',
    'hyper-cli-deployer',
  ];
  const modules = HYPER_SYSTEMS.filter(s => featuredIds.includes(s.id));

  grid.innerHTML = modules.map(sys => {
    const checked = selectedLabIds.has(sys.id);
    return `
          <button type="button" onclick="toggleLabModule('${sys.id}')" class="node-card ${isAr ? 'text-right' : 'text-left'} p-3.5 rounded-xl border cursor-pointer ${checked
        ? 'bg-[#050507] border-[#050507] text-white shadow-sm'
        : 'bg-[#F6F7F9] border-[#050507]/12 text-[#4B4E58] hover:text-[#050507]'
      }">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] ${checked ? 'text-[#E4E6EB] font-bold' : 'text-[#4B4E58]'}">${sys.num} · ${escapeHtml(sys.category[currentLang])}</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded ${checked ? 'bg-white text-[#050507] font-bold' : 'bg-white text-[#4B4E58] border border-[#050507]/15'
      }">${checked ? (isAr ? 'مفعّل' : 'ACTIVE') : (isAr ? 'إضافة' : 'ADD')}</span>
            </div>
            <div dir="ltr" class="font-display font-bold text-sm ${isAr ? 'text-right' : 'text-left'} mt-1.5 ${checked ? 'text-white' : 'text-[#050507]'}">${escapeHtml(sys.title)}</div>
          </button>
        `;
  }).join('');

  const count = selectedLabIds.size;
  const countEl = document.getElementById('lab-selected-count');
  const barEl = document.getElementById('lab-readiness-bar');
  const labelEl = document.getElementById('lab-readiness-label');
  const latEl = document.getElementById('lab-estimated-latency');
  const copyBtn = document.getElementById('lab-copy-stack-btn');

  if (countEl) {
    countEl.textContent = isAr
      ? `${count} ${count === 1 ? 'وحدة مختارة' : 'وحدات مختارة'}`
      : `${count} ${count === 1 ? 'module selected' : 'modules selected'}`;
  }
  if (copyBtn) copyBtn.textContent = isAr ? 'نسخ أمر التوليد' : 'Copy Stack Command';

  const pct = Math.min(35 + count * 13, 100);
  if (barEl) barEl.style.width = `${pct}%`;
  if (labelEl) {
    labelEl.textContent = count >= 3
      ? STATUS_LABELS.prod_ready[currentLang]
      : STATUS_LABELS.mod_core[currentLang];
  }
  if (latEl) {
    const estMs = 8 + count * 2;
    const workers = Math.max(2, count + 1);
    latEl.textContent = `est. loop overhead: ~${estMs}ms · workers: ${workers}`;
  }
}

function getGeneratedStackCommand() {
  const slugs = Array.from(selectedLabIds);
  return `hyper-cli stack init --modules ${slugs.join(',')} --db postgres,redis`;
}

function copyGeneratedStackCommand() {
  const cmd = getGeneratedStackCommand();
  const btn = document.getElementById('lab-copy-stack-btn');
  const isAr = currentLang === 'ar';
  const done = () => {
    if (btn) btn.textContent = isAr ? 'تم نسخ الأمر ✓' : 'Command Copied ✓';
    setTimeout(() => {
      if (btn) btn.textContent = isAr ? 'نسخ أمر التوليد' : 'Copy Stack Command';
    }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cmd).then(done).catch(() => {
      fallbackCopyText(cmd);
      done();
    });
  } else {
    fallbackCopyText(cmd);
    done();
  }
}

let lastCliAction = 'status';

function runCliCommand(action) {
  lastCliAction = action;
  const term = document.getElementById('lab-terminal-output');
  if (!term) return;
  const list = Array.from(selectedLabIds);
  const isAr = currentLang === 'ar';

  if (action === 'doctor') {
    term.innerHTML = `
          <div class="text-white font-semibold">$ hyper-cli doctor --modules ${list.length}</div>
          <div class="text-[#E4E6EB]">[OK] async event loop ....... healthy (0.4ms jitter)</div>
          <div class="text-[#E4E6EB]">[OK] postgresql pool ........ connected (asyncpg ready)</div>
          <div class="text-[#E4E6EB]">[OK] redis state cache ...... pong (1.8ms)</div>
          <div class="text-[#A8ACB8]">${isAr ? 'جميع الوحدات المختارة اجتازت الفحوصات المسبقة.' : 'All selected modules passed pre-flight checks.'}</div>
        `;
  } else if (action === 'build') {
    term.innerHTML = `
          <div class="text-white font-semibold">$ ${escapeHtml(getGeneratedStackCommand())}</div>
          <div class="text-[#E4E6EB]">[+] resolving dependencies for ${list.length} modules...</div>
          <div class="text-[#E4E6EB]">[+] binding persistent tables &amp; redis namespaces...</div>
          <div class="text-white font-semibold">[READY] ${isAr ? 'تم توليد ملف توصيف المنظومة بنجاح.' : 'Stack manifest generated cleanly.'}</div>
        `;
  } else {
    const stateTag = isAr ? '[نشط-جاهز]' : '[active-ready]';
    const tipText = isAr
      ? 'تلميح: اضغط على أي بطاقة وحدة لتخصيص منظومتك.'
      : 'Tip: Click any module card to customize your stack.';
    term.innerHTML = `
          <div class="text-white font-semibold">$ hyper-cli status --preset ${currentLabPreset}</div>
          ${list.map(id => `<div class="text-[#E4E6EB]">  • ${escapeHtml(id)} <span class="text-white font-semibold">${stateTag}</span></div>`).join('')}
          <div class="text-[#6E7280] pt-1">${tipText}</div>
        `;
  }
}

/* Master Language Switcher */
let langAnimTimer = null;
let langBadgeTimer = null;

function applyLanguageState(lang) {
  currentLang = lang === 'en' ? 'en' : 'ar';
  localStorage.setItem('hs_lang', currentLang);

  const html = document.documentElement;
  html.setAttribute('lang', currentLang);
  html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

  hydrateBrandMarks();
  applyStaticTranslations();
  renderQuickJumpBar();
  renderLineup();
  renderPrinciples();
  switchStudioMode(currentStudioMode);

  const preset = LAB_PRESETS[currentLabPreset];
  if (preset) {
    const titleEl = document.getElementById('lab-preset-title');
    const descEl = document.getElementById('lab-preset-desc');
    if (titleEl) titleEl.textContent = preset.title[currentLang];
    if (descEl) descEl.textContent = preset.desc[currentLang];
  }
  renderLabModules();
  runCliCommand(lastCliAction);
  updateScrollProgress(true);

  if (activeNavDrawerKey) {
    renderNavDrawerContent(activeNavDrawerKey);
  }
  if (currentModalSysId) {
    openSystemModal(currentModalSysId);
  }
  const launcherModal = document.getElementById('launcher-modal');
  if (launcherModal && !launcherModal.classList.contains('hidden')) {
    switchLauncherTab(currentLauncherTab);
  }
}

function setLanguage(lang, options = {}) {
  const targetLang = lang === 'en' ? 'en' : 'ar';
  if (options.instant || targetLang === currentLang) {
    applyLanguageState(targetLang);
    return;
  }

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyLanguageState(targetLang);
    return;
  }

  const curtain = document.getElementById('lang-veiled-curtain');
  const badge = document.getElementById('lang-switch-badge');
  const badgeText = document.getElementById('lang-switch-badge-text');

  if (langAnimTimer) clearTimeout(langAnimTimer);
  if (langBadgeTimer) clearTimeout(langBadgeTimer);

  document.querySelectorAll('.lang-pill-shell').forEach(shell => {
    shell.setAttribute('data-active-lang', targetLang);
  });
  if (curtain) curtain.classList.add('is-switching');

  if (badge && badgeText) {
    badgeText.textContent = targetLang === 'ar' ? 'التبديل إلى العربية · RTL' : 'Switching to English · LTR';
    badge.classList.remove('is-visible');
    void badge.offsetWidth;
    badge.classList.add('is-visible');
    langBadgeTimer = setTimeout(() => {
      badge.classList.remove('is-visible');
    }, 1400);
  }

  langAnimTimer = setTimeout(() => {
    applyLanguageState(targetLang);

    document.body.classList.remove('lang-morph-active');
    void document.body.offsetWidth;
    document.body.classList.add('lang-morph-active');

    if (curtain) curtain.classList.remove('is-switching');

    langAnimTimer = setTimeout(() => {
      document.body.classList.remove('lang-morph-active');
    }, 460);
  }, 150);
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateBrandMarks();
  setLanguage(currentLang, { instant: true });
  runCliCommand('status');
  initScrollReveal();
});
