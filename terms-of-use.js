const TERMS_STRINGS = {
  ar: {
    title: 'شروط الاستخدام | سورس هايبر',
    description: 'شروط استخدام موقع سورس هايبر، ونطاق المحتوى، والاستخدام المقبول، والروابط والخدمات الخارجية.',
    heading: 'شروط الاستخدام',
    nav_home_label: 'العودة إلى الصفحة الرئيسية',
    language_switcher_label: 'تبديل اللغة',
    home_link: 'العودة للموقع',
    eyebrow: 'مركز الشروط',
    intro: 'توضح هذه الشروط القواعد الأساسية لاستخدام موقع سورس هايبر التعريفي. استخدامك للموقع يعني موافقتك على الالتزام بها.',
    updated_label: 'آخر مراجعة',
    updated_date: '25 ديسمبر 2026',
    scope_label: 'النطاق',
    scope_value: 'الموقع التعريفي فقط',
    toc_label: 'محتويات شروط الاستخدام',
    toc_heading: 'محتويات الشروط',
    toc_scope: 'النطاق',
    toc_acceptance: 'الموافقة',
    toc_use: 'الاستخدام المقبول',
    toc_ownership: 'الملكية الفكرية',
    toc_external: 'الخدمات الخارجية',
    toc_availability: 'التوفر والمسؤولية',
    toc_updates: 'التعديلات',
    toc_contact: 'التواصل',
    toc_current: 'شروط الموقع التعريفي',
    article_label: 'شروط الاستخدام',
    scope_heading: 'نطاق هذه الشروط',
    scope_text: 'تنطبق هذه الشروط على صفحات موقع سورس هايبر التعريفي الحالية فقط. لا تشمل المنتجات أو التطبيقات أو الخدمات التي قد تُنشر أو تُشغّل بصورة مستقلة؛ وقد تخضع تلك الخدمات لشروط منفصلة.',
    scope_notice: 'إذا لم توافق على هذه الشروط، يُرجى عدم استخدام الموقع. لا تحل هذه الصفحة محل الشروط الخاصة بأي منتج مستقل.',
    acceptance_heading: 'الموافقة على الشروط',
    acceptance_text: 'عند تصفح الموقع أو استخدام محتواه، فإنك توافق على هذه الشروط وعلى الالتزام بالقوانين والأنظمة المنطبقة عليك. إذا كنت تستخدم الموقع نيابةً عن جهة، فتقر بأن لديك صلاحية إلزامها بهذه الشروط.',
    use_heading: 'الاستخدام المقبول',
    use_intro: 'يُسمح باستخدام الموقع لأغراض مشروعة وشخصية أو مهنية، ويُرجى عدم:',
    use_item_one: 'محاولة تعطيل الموقع أو التأثير في توافره أو أمنه، أو الوصول غير المصرح به إلى أنظمته.',
    use_item_two: 'استخدام نماذج الموقع أو موارده لإرسال محتوى ضار أو مضلل أو غير قانوني.',
    use_item_three: 'إزالة إشعارات الملكية أو تقديم محتوى الموقع على أنه صادر عنك دون إذن.',
    ownership_heading: 'المحتوى والملكية الفكرية',
    ownership_text: 'ما لم يُذكر خلاف ذلك، فإن العلامات والأسماء والتصميم والنصوص والمواد المعروضة في الموقع مملوكة لأصحابها أو مستخدمة بإذن. تمنحك زيارة الموقع حقًا محدودًا وغير حصري لعرضه واستخدامه شخصيًا؛ ولا تنقل إليك ملكية أو ترخيصًا أوسع. لا تستخدم أو تعِد نشر المواد خارج ما يسمح به القانون أو إذن صاحب الحق.',
    external_heading: 'الروابط والخدمات الخارجية',
    external_text: 'قد يتضمن الموقع روابط إلى مواقع أو خدمات لا يديرها سورس هايبر، مثل مزودي الخطوط أو منصات التواصل. تُقدّم هذه الروابط للتسهيل فقط؛ ولا نتحكم في محتواها أو توافرها أو ممارساتها، ويخضع استخدامك لها لشروط وسياسات الجهات التابعة لها.',
    availability_heading: 'التوفر وإخلاء المسؤولية',
    availability_text: 'يُقدّم الموقع ومحتواه لأغراض التعريف والمعلومات العامة، وقد يتغير أو يتوقف مؤقتًا دون إشعار. نبذل جهدًا معقولًا لإبقاء المعلومات محدثة، لكننا لا نضمن خلوها من الأخطاء أو ملاءمتها لاحتياج محدد. لا تُعد المعلومات المعروضة استشارة مهنية أو التزامًا بتقديم منتج أو خدمة.',
    liability_text: 'إلى الحد الذي يسمح به القانون، لا يتحمل مشغلو الموقع مسؤولية الأضرار الناتجة عن الاعتماد على محتواه أو عدم القدرة على الوصول إليه. لا تحد هذه الشروط من أي حقوق لا يجوز استبعادها بموجب القانون المنطبق.',
    updates_heading: 'تعديلات الشروط',
    updates_text: 'قد نحدّث هذه الشروط عند تغير الموقع أو طريقة استخدامه. ستُنشر النسخة المعدلة في هذه الصفحة مع تاريخ مراجعة محدث، ويسري التغيير على استخدام الموقع بعد نشره. يُرجى مراجعة الصفحة من وقت لآخر.',
    contact_heading: 'التواصل وأحكام عامة',
    contact_text: 'لا ينشر الموقع حاليًا وسيلة تواصل مخصصة للشؤون القانونية. إذا أُضيفت وسيلة رسمية لاحقًا فستظهر هنا أو على الموقع. إذا تعذر تطبيق جزء من هذه الشروط، تظل بقية الأجزاء سارية بالقدر الذي يسمح به القانون. لا تُنشئ هذه الشروط علاقة شراكة أو وكالة بينك وبين مشغلي الموقع.',
    legal_note: 'صيغت هذه الصفحة لتوضيح قواعد استخدام الموقع، ولا تُعد استشارة قانونية أو بديلًا عن مراجعة المتطلبات النظامية المنطبقة.',
    privacy_link: 'سياسة الخصوصية',
    footer_copy: '© 2026 سورس هايبر · HYPER SOURCE. جميع الحقوق محفوظة.',
    back_to_top: 'العودة إلى الأعلى ↑'
  },
  en: {
    title: 'Terms of Use | HYPER SOURCE',
    description: 'Terms for using the Hyper Source website, including scope, acceptable use, and external links and services.',
    heading: 'Terms of Use',
    nav_home_label: 'Return to the home page',
    language_switcher_label: 'Language switcher',
    home_link: 'Back to the site',
    eyebrow: 'TERMS CENTER',
    intro: 'These terms set out the basic rules for using the Hyper Source informational website. By using the site, you agree to follow them.',
    updated_label: 'Last reviewed',
    updated_date: 'December 25, 2026',
    scope_label: 'Scope',
    scope_value: 'Informational site only',
    toc_label: 'Terms of use contents',
    toc_heading: 'On this page',
    toc_scope: 'Scope',
    toc_acceptance: 'Acceptance',
    toc_use: 'Acceptable use',
    toc_ownership: 'Intellectual property',
    toc_external: 'External services',
    toc_availability: 'Availability & liability',
    toc_updates: 'Changes',
    toc_contact: 'Contact',
    toc_current: 'Informational-site terms',
    article_label: 'Terms of use',
    scope_heading: 'Scope of these terms',
    scope_text: 'These terms apply only to the current Hyper Source informational website. They do not cover products, applications, or services published or operated separately; those services may have separate terms.',
    scope_notice: 'If you do not agree to these terms, please do not use the site. This page does not replace terms for any separate product.',
    acceptance_heading: 'Acceptance',
    acceptance_text: 'By browsing the site or using its content, you agree to these terms and to comply with laws applicable to you. If you use the site on behalf of an organization, you represent that you have authority to bind it to these terms.',
    use_heading: 'Acceptable use',
    use_intro: 'You may use the site for lawful personal or professional purposes. Please do not:',
    use_item_one: 'Attempt to disrupt the site, affect its availability or security, or gain unauthorized access to its systems.',
    use_item_two: 'Use site forms or resources to transmit harmful, misleading, or unlawful content.',
    use_item_three: 'Remove ownership notices or present site content as your own without permission.',
    ownership_heading: 'Content and intellectual property',
    ownership_text: 'Unless stated otherwise, marks, names, design, text, and materials displayed on the site belong to their owners or are used with permission. Visiting the site grants you a limited, non-exclusive right to view and use it personally; it does not transfer ownership or grant a broader license. Do not use or republish materials beyond what the law permits or the rights holder authorizes.',
    external_heading: 'External links and services',
    external_text: 'The site may link to websites or services not operated by Hyper Source, such as font providers or social platforms. These links are provided for convenience only. We do not control their content, availability, or practices, and your use of them is subject to their own terms and policies.',
    availability_heading: 'Availability and disclaimer',
    availability_text: 'The site and its content are provided for general information and introduction. They may change or become temporarily unavailable without notice. We make reasonable efforts to keep information current, but do not warrant that it is error-free or suitable for a particular need. Site information is not professional advice or a commitment to provide a product or service.',
    liability_text: 'To the extent permitted by law, the site operators are not liable for damages resulting from reliance on site content or inability to access it. These terms do not limit any rights that cannot be excluded under applicable law.',
    updates_heading: 'Changes to these terms',
    updates_text: 'We may update these terms when the site or its use changes. The revised version will be posted on this page with an updated review date, and changes apply to use of the site after publication. Please review this page periodically.',
    contact_heading: 'Contact and general provisions',
    contact_text: 'The site does not currently publish a dedicated legal contact method. If an official contact method is added, it will appear here or on the site. If any part of these terms cannot be enforced, the remaining parts continue to apply to the extent permitted by law. These terms do not create a partnership or agency relationship between you and the site operators.',
    legal_note: 'This page explains the site’s usage rules. It is not legal advice or a substitute for reviewing applicable legal requirements.',
    privacy_link: 'Privacy policy',
    footer_copy: '© 2026 HYPER SOURCE. All rights reserved.',
    back_to_top: 'Back to top ↑'
  }
};

function setTermsLanguage(language) {
  const lang = language === 'en' ? 'en' : 'ar';
  const strings = TERMS_STRINGS[lang];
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

  const languageShell = document.getElementById('terms-lang-shell');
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
    // The terms remain usable when browser storage is disabled.
  }
}

function updateTermsScrollState() {
  const body = document.body;
  const bar = document.getElementById('scroll-progress-bar');
  const root = document.documentElement;
  const top = window.scrollY || root.scrollTop || 0;
  const maxScroll = Math.max(root.scrollHeight - window.innerHeight, 1);

  body.classList.toggle('is-nav-scrolled', top > 40);
  if (bar) bar.style.transform = `scaleX(${Math.min(Math.max(top / maxScroll, 0), 1)})`;
}

window.setTermsLanguage = setTermsLanguage;

let savedLanguage = 'ar';
try {
  savedLanguage = localStorage.getItem('hs_lang') === 'en' ? 'en' : 'ar';
} catch {
  // Arabic is the default when browser storage is disabled.
}

setTermsLanguage(savedLanguage);
updateTermsScrollState();
window.addEventListener('scroll', updateTermsScrollState, { passive: true });
