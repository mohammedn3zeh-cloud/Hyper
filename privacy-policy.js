const PRIVACY_STRINGS = {
  ar: {
    title: 'سياسة الخصوصية | سورس هايبر',
    heading: 'سياسة الخصوصية',
    description: 'سياسة خصوصية سورس هايبر: ما الذي يخزنه الموقع، وما الذي لا يجمعه، وكيفية إدارة تفضيلاتك.',
    nav_home_label: 'العودة إلى الصفحة الرئيسية',
    language_switcher_label: 'تبديل اللغة',
    home_link: 'الرئيسية',
    eyebrow: 'مركز الخصوصية',
    title_text: 'سياسة الخصوصية',
    intro: 'نوضح هنا ببساطة ما يحدث لبياناتك عند زيارة موقع سورس هايبر، وما لا يحدث. الموقع التعريفي لا يرسل نموذج البريد ولا يشغّل أدوات تتبع إعلانية في نسخته الحالية.',
    updated_label: 'آخر مراجعة',
    updated_date: '25 ديسمبر 2026',
    scope_label: 'النطاق',
    scope_value: 'الموقع التعريفي فقط',
    article_label: 'سياسة الخصوصية',
    scope_heading: 'ما الذي تغطيه هذه السياسة؟',
    scope_text: 'تنطبق هذه السياسة على صفحات موقع سورس هايبر التعريفي الحالية فقط. لا تشمل المنتجات أو التطبيقات أو الخدمات التي قد تنشرها أو تشغّلها بشكل مستقل؛ وقد يكون لكل منها إعدادات وسياسة خاصة بها.',
    scope_notice: 'هذه السياسة تصف سلوك ملفات الموقع الحالية كما هي منشورة، وليست وعدًا بشأن إعدادات الاستضافة أو خدمات خارجية لا يديرها الموقع.',
    information_heading: 'المعلومات التي قد تُعالج',
    information_intro: 'لا يتطلب تصفح الصفحات إنشاء حساب، ولا يحتوي الموقع حاليًا على نموذج تواصل متصل بخادم. عند طلب صفحة ويب، قد يتعامل مزود الاستضافة أو الشبكة مع بيانات الاتصال التقنية المعتادة مثل عنوان IP ونوع المتصفح والصفحة المطلوبة لتقديم المحتوى وتشخيص الأعطال.',
    information_newsletter: 'حقل البريد في الفوتر غير موصول بخدمة اشتراك. التحقق يتم داخل المتصفح فقط، ولا يُرسل البريد أو يُحفظ بواسطة الموقع.',
    information_external: 'يتم تحميل الخطوط من Google Fonts وملفات Tailwind من cdn.tailwindcss.com؛ لذلك يتصل متصفحك بهذه النطاقات لجلب الموارد وقد يرسل لها بيانات الاتصال التقنية اللازمة للطلب.',
    storage_heading: 'التخزين في المتصفح',
    storage_intro: 'تستخدم الشفرة الحالية مساحة تخزين المتصفح لحفظ تفضيلات بسيطة وتشغيل انتقالات الواجهة. لا تُستخدم هذه القيم لبناء ملف إعلاني عنك.',
    storage_local_type: 'تخزين محلي',
    storage_local_desc: 'يحفظ اختيار اللغة العربية أو الإنجليزية حتى لا تضطر إلى تغييره عند كل زيارة.',
    storage_session_type: 'تخزين الجلسة',
    storage_session_desc: 'يمنع تكرار مقدمة الموقع وانتقال الصفحة في الجلسة نفسها، ثم تنتهي قيمه بانتهاء جلسة التصفح.',
    storage_cookie_note: 'لا تضبط الشفرة الحالية للموقع ملفات تعريف ارتباط خاصة بالتحليلات أو الإعلانات. قد تختلف آليات التخزين لدى الموارد الخارجية عن ذلك.',
    use_heading: 'كيف نستخدم هذه المعلومات؟',
    use_language: 'تذكر تفضيل اللغة وعرض الموقع بالاتجاه المناسب.',
    use_experience: 'تشغيل انتقالات الواجهة ومقدمة الموقع بصورة غير متكررة داخل الجلسة.',
    use_delivery: 'تقديم صفحات الموقع وموارده، ومساعدة مزود الاستضافة على تشخيص مشكلات التوصيل عند الحاجة.',
    use_no_tracking: 'لا تتضمن الشفرة الحالية أدوات تحليلات أو إعلانات أو تتبع سلوكي مدمجة.',
    sharing_heading: 'المشاركة والخدمات الخارجية',
    sharing_text: 'لا يبيع الموقع بياناتك الشخصية ولا يرسل مدخلات نموذج البريد إلى جهة أخرى. يعتمد عرض بعض الخطوط والتنسيقات على موارد خارجية مثل Google Fonts وTailwind CDN؛ وتخضع الطلبات التي تصل إلى تلك الخدمات لسياسات مزوديها.',
    google_policy_link: 'سياسة خصوصية Google',
    retention_heading: 'مدة الاحتفاظ والتحكم',
    retention_text: 'يبقى تفضيل اللغة في التخزين المحلي إلى أن تمسحه من إعدادات المتصفح أو تغيّر بيانات الموقع. تنتهي قيم sessionStorage مع جلسة التصفح. لا يحتفظ الموقع ببريد من نموذج الفوتر لأنه غير متصل. أما سجلات الشبكة التي قد تنشأ لدى مزود الاستضافة أو الموارد الخارجية فتخضع لإعداداتهم وسياساتهم، ولا يحددها كود هذه الصفحة.',
    retention_clear: 'يمكنك حذف بيانات الموقع من إعدادات الخصوصية والتخزين في متصفحك.',
    retention_external: 'يمكنك استخدام إعدادات المتصفح أو أدوات حجب الموارد الخارجية؛ وقد يؤثر ذلك في ظهور الخطوط أو التنسيق.',
    rights_heading: 'اختياراتك وطلبات الخصوصية',
    rights_text: 'يمكنك اختيار اللغة أو مسح قيم التخزين الموضحة أعلاه في أي وقت. لا يوجد حاليًا نموذج تواصل أو عنوان مخصص لطلبات الخصوصية منشور على هذا الموقع؛ لذلك لا ترسل معلومات حساسة عبر حقل البريد الموجود في الفوتر.',
    changes_heading: 'تحديثات السياسة',
    changes_text: 'قد نحدّث هذه الصفحة إذا تغيّرت طريقة عمل الموقع أو موارده. سنعدّل تاريخ المراجعة أعلى الصفحة عند إجراء تغيير جوهري، وتُطبق النسخة المنشورة هنا على الموقع التعريفي.',
    legal_note: 'أُعد هذا الإشعار لشرح سلوك الموقع الحالي بوضوح، ولا يُعد استشارة قانونية أو بديلًا عن مراجعة المتطلبات النظامية المنطبقة.',
    toc_label: 'محتويات سياسة الخصوصية',
    toc_heading: 'محتويات السياسة',
    toc_scope: 'النطاق',
    toc_information: 'المعلومات',
    toc_storage: 'التخزين المحلي',
    toc_use: 'الاستخدام',
    toc_sharing: 'الخدمات الخارجية',
    toc_retention: 'الاحتفاظ والتحكم',
    toc_rights: 'اختياراتك',
    toc_changes: 'التحديثات',
    toc_current: 'إشعار الموقع التعريفي',
    footer_copy: '© 2026 سورس هايبر · HYPER SOURCE. جميع الحقوق محفوظة.',
    terms_link: 'شروط الاستخدام',
    back_to_top: 'العودة إلى الأعلى ↑'
  },
  en: {
    title: 'Privacy Policy | HYPER SOURCE',
    heading: 'Privacy Policy',
    description: 'Hyper Source privacy policy: what this site stores, what it does not collect, and how to manage your preferences.',
    nav_home_label: 'Return to the home page',
    language_switcher_label: 'Language switcher',
    home_link: 'Home',
    eyebrow: 'PRIVACY CENTER',
    title_text: 'Privacy Policy',
    intro: 'This page explains what happens to your data when you visit the Hyper Source website, and what does not. The current marketing site does not submit the newsletter form or run built-in advertising trackers.',
    updated_label: 'Last reviewed',
    updated_date: 'December 25, 2026',
    scope_label: 'Scope',
    scope_value: 'Marketing site only',
    article_label: 'Privacy policy',
    scope_heading: 'What does this policy cover?',
    scope_text: 'This policy applies only to the current Hyper Source marketing website. It does not cover products, applications, or services that may be separately published or operated; each may have its own settings and policy.',
    scope_notice: 'This policy describes the current website files as published. It is not a statement about hosting configuration or external services that the site does not control.',
    information_heading: 'Information that may be processed',
    information_intro: 'Browsing the pages does not require an account, and the site currently has no server-connected contact form. When a web page is requested, the hosting or network provider may handle standard connection data such as IP address, browser type, and requested page to deliver content and troubleshoot errors.',
    information_newsletter: 'The footer email field is not connected to a subscription service. Validation happens in your browser only; the email is not sent or stored by the site.',
    information_external: 'Fonts load from Google Fonts and Tailwind files load from cdn.tailwindcss.com. Your browser therefore contacts these domains to retrieve resources and may send the technical connection data needed for those requests.',
    storage_heading: 'Browser storage',
    storage_intro: 'The current site code uses browser storage for simple preferences and interface transitions. These values are not used to build an advertising profile about you.',
    storage_local_type: 'Local storage',
    storage_local_desc: 'Remembers your Arabic or English language choice so you do not need to select it on every visit.',
    storage_session_type: 'Session storage',
    storage_session_desc: 'Prevents the site intro and page transition from repeating within the same browsing session; these values expire with the session.',
    storage_cookie_note: 'The current site code does not set cookies for analytics or advertising. External resources may use different storage mechanisms.',
    use_heading: 'How is this information used?',
    use_language: 'Remember your language choice and display the site in the appropriate direction.',
    use_experience: 'Run interface transitions and show the site intro only once per session.',
    use_delivery: 'Deliver website pages and resources, and help the hosting provider troubleshoot delivery issues when needed.',
    use_no_tracking: 'The current site code does not include built-in analytics, advertising, or behavioral tracking tools.',
    sharing_heading: 'Sharing and external services',
    sharing_text: 'The site does not sell personal data or send footer-form entries to another party. Some fonts and styling depend on external resources such as Google Fonts and Tailwind CDN; requests to those services are subject to their providers’ policies.',
    google_policy_link: 'Google Privacy Policy',
    retention_heading: 'Retention and control',
    retention_text: 'Your language choice remains in local storage until you clear it in your browser or remove the site data. sessionStorage values expire with the browsing session. The site does not retain an email from the footer form because it is not connected. Network logs that may be created by the hosting provider or external resources are subject to their configurations and policies, not this page’s code.',
    retention_clear: 'You can clear site data from your browser’s privacy and storage settings.',
    retention_external: 'You can use browser settings or content blockers to restrict external resources; this may affect fonts or styling.',
    rights_heading: 'Your choices and privacy requests',
    rights_text: 'You can choose a language or clear the storage values described above at any time. There is currently no contact form or dedicated privacy-request address published on this site, so please do not submit sensitive information through the footer email field.',
    changes_heading: 'Policy updates',
    changes_text: 'We may update this page if the site or its resources change. The review date above will be updated for material changes; the version published here applies to the marketing site.',
    legal_note: 'This notice is intended to explain the current site behavior clearly. It is not legal advice or a substitute for reviewing applicable legal requirements.',
    toc_label: 'Privacy policy contents',
    toc_heading: 'On this page',
    toc_scope: 'Scope',
    toc_information: 'Information',
    toc_storage: 'Browser storage',
    toc_use: 'Use',
    toc_sharing: 'External services',
    toc_retention: 'Retention & control',
    toc_rights: 'Your choices',
    toc_changes: 'Updates',
    toc_current: 'Marketing-site notice',
    footer_copy: '© 2026 HYPER SOURCE. All rights reserved.',
    terms_link: 'Terms of use',
    back_to_top: 'Back to top ↑'
  }
};

function setPrivacyLanguage(language) {
  const lang = language === 'en' ? 'en' : 'ar';
  const strings = PRIVACY_STRINGS[lang];
  const root = document.documentElement;

  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = strings.title;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = strings.description;

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (strings[key]) element.textContent = strings[key];
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    const key = element.dataset.i18nAriaLabel;
    if (strings[key]) element.setAttribute('aria-label', strings[key]);
  });

  const languageShell = document.getElementById('privacy-lang-shell');
  if (languageShell) languageShell.dataset.activeLang = lang;

  document.querySelectorAll('[data-lang-option]').forEach(button => {
    const active = button.dataset.langOption === lang;
    button.setAttribute('aria-pressed', String(active));
    button.className = active
      ? 'lang-pill-btn font-bold text-[#050507]'
      : 'lang-pill-btn font-medium text-[#A8ACB8] hover:text-white';
  });

  try {
    localStorage.setItem('hs_lang', lang);
  } catch {
    // The policy remains usable when browser storage is disabled.
  }
}

function updatePrivacyScrollState() {
  const body = document.body;
  const bar = document.getElementById('scroll-progress-bar');
  const root = document.documentElement;
  const top = window.scrollY || root.scrollTop || 0;
  const maxScroll = Math.max(root.scrollHeight - window.innerHeight, 1);

  body.classList.toggle('is-nav-scrolled', top > 40);
  if (bar) bar.style.transform = `scaleX(${Math.min(Math.max(top / maxScroll, 0), 1)})`;
}

window.setPrivacyLanguage = setPrivacyLanguage;

let savedLanguage = 'ar';
try {
  savedLanguage = localStorage.getItem('hs_lang') === 'en' ? 'en' : 'ar';
} catch {
  // Arabic is the default when browser storage is disabled.
}

setPrivacyLanguage(savedLanguage);
updatePrivacyScrollState();
window.addEventListener('scroll', updatePrivacyScrollState, { passive: true });
