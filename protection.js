const langButtons = document.querySelectorAll('[data-page-lang]');
const translatableElements = document.querySelectorAll('[data-ar][data-en]');
let activeProtectionNavKey = null;
let protectionNavCloseTimer = null;

const protectionNavData = {
  systems: {
    badge: { ar: '01/ منظومة الحماية', en: '01/ PROTECTION SYSTEM' },
    heading: { ar: 'حماية المجموعات والقنوات', en: 'Group & Channel Protection' },
    desc: {
      ar: 'قواعد إشراف وصلاحيات منظمة ضمن منظومة واحدة.',
      en: 'Moderation rules and permissions, organized in one system.',
    },
    items: [
      { title: 'Hyper System & Protection', sub: { ar: 'نظرة عامة على النظام', en: 'System overview' }, href: '#top' },
      { title: 'Protection Rules', sub: { ar: 'الإشراف التلقائي', en: 'Automated moderation' }, href: '#features' },
      { title: 'Role Governance', sub: { ar: 'الصلاحيات والرتب', en: 'Permissions & roles' }, href: '#features' },
    ],
  },
  libraries: {
    badge: { ar: '02/ التقنيات', en: '02/ TECHNOLOGY' },
    heading: { ar: 'المكونات التقنية', en: 'Technology Stack' },
    desc: {
      ar: 'تقنيات تشغيل وتخزين تدعم بنية النظام.',
      en: 'Runtime and storage components behind the system.',
    },
    items: [
      { title: 'Python Async', sub: { ar: 'تشغيل غير متزامن', en: 'Async runtime' }, href: '#architecture' },
      { title: 'PostgreSQL', sub: { ar: 'تخزين دائم', en: 'Durable storage' }, href: '#architecture' },
      { title: 'Redis', sub: { ar: 'حالة سريعة', en: 'Fast state' }, href: '#architecture' },
    ],
  },
  studio: {
    badge: { ar: '03/ البنية والتشغيل', en: '03/ INFRA & OPERATIONS' },
    heading: { ar: 'من الإعداد إلى التشغيل', en: 'From Setup to Runtime' },
    desc: {
      ar: 'راجع البنية التقنية وأوامر تهيئة النظام.',
      en: 'Review the architecture and system setup commands.',
    },
    items: [
      { title: 'Architecture', sub: { ar: 'مكونات النظام', en: 'System components' }, href: '#architecture' },
      { title: 'Hyper CLI', sub: { ar: 'أوامر الإعداد والتشغيل', en: 'Setup & run commands' }, href: '#deploy' },
      { title: 'Hyper Source', sub: { ar: 'العودة إلى المنظومة', en: 'Back to the ecosystem' }, href: 'index.html#top' },
    ],
  },
};

function setProtectionLanguage(language) {
  const lang = language === 'en' ? 'en' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('lang-pill-shell').setAttribute('data-active-lang', lang);

  translatableElements.forEach(element => {
    element.textContent = element.getAttribute(`data-${lang}`);
  });

  langButtons.forEach(button => {
    const active = button.dataset.pageLang === lang;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('font-bold', active);
    button.classList.toggle('font-medium', !active);
  });

  document.title = lang === 'ar'
    ? 'Hyper System & Protection | حماية وإدارة المجموعات'
    : 'Hyper System & Protection | Group Protection';

  if (activeProtectionNavKey) renderProtectionNavDrawer(activeProtectionNavKey);
  localStorage.setItem('hs_lang', lang);
}

function renderProtectionNavDrawer(key) {
  const data = protectionNavData[key];
  const body = document.getElementById('nav-drawer-body');
  if (!data || !body) return;
  const lang = document.documentElement.lang;
  const items = data.items.map(item => `
    <a href="${item.href}" onclick="closeProtectionNavDrawer()" class="nav-drawer-link group block p-3.5 rounded-xl bg-[#12141B] border border-white/[0.12] hover:border-white/45 hover:bg-[#181B24]">
      <div class="flex items-center justify-between text-xs font-mono text-[#A8ACB8] mb-1">
        <span>${item.sub[lang]}</span>
        <span class="text-white" aria-hidden="true">${lang === 'ar' ? '←' : '→'}</span>
      </div>
      <div dir="ltr" class="font-display font-bold text-sm text-white ${lang === 'ar' ? 'text-right' : 'text-left'}">${item.title}</div>
    </a>
  `).join('');

  body.innerHTML = `
    <div class="col-span-4 space-y-2.5">
      <div class="font-mono text-xs text-[#A8ACB8]">${data.badge[lang]}</div>
      <h3 class="font-display font-extrabold text-xl text-white">${data.heading[lang]}</h3>
      <p class="text-xs sm:text-sm text-[#A8ACB8] leading-relaxed">${data.desc[lang]}</p>
      <div class="pt-2">
        <a href="#deploy" onclick="closeProtectionNavDrawer()" class="btn-motion btn-luxury-primary inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold">
          ${lang === 'ar' ? 'أوامر التشغيل' : 'Run commands'}
        </a>
      </div>
    </div>
    <div class="col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3">${items}</div>
  `;
  body.classList.remove('nav-content-enter');
  void body.offsetWidth;
  body.classList.add('nav-content-enter');
}

function openProtectionNavDrawer(key) {
  if (protectionNavCloseTimer) {
    clearTimeout(protectionNavCloseTimer);
    protectionNavCloseTimer = null;
  }
  const drawer = document.getElementById('nav-hover-drawer');
  if (!drawer) return;

  renderProtectionNavDrawer(key);
  activeProtectionNavKey = key;
  document.querySelectorAll('.nav-trigger').forEach(button => {
    button.setAttribute('aria-expanded', String(button.dataset.drawerKey === key));
  });
  drawer.classList.remove('hidden');
  requestAnimationFrame(() => drawer.classList.add('is-open'));
}

function toggleProtectionNavDrawer(key) {
  const drawer = document.getElementById('nav-hover-drawer');
  if (drawer.classList.contains('is-open') && activeProtectionNavKey === key) {
    closeProtectionNavDrawer();
  } else {
    openProtectionNavDrawer(key);
  }
}

function scheduleProtectionNavClose() {
  if (protectionNavCloseTimer) clearTimeout(protectionNavCloseTimer);
  protectionNavCloseTimer = setTimeout(closeProtectionNavDrawer, 220);
}

function cancelProtectionNavClose() {
  if (protectionNavCloseTimer) {
    clearTimeout(protectionNavCloseTimer);
    protectionNavCloseTimer = null;
  }
}

function closeProtectionNavDrawer() {
  if (protectionNavCloseTimer) {
    clearTimeout(protectionNavCloseTimer);
    protectionNavCloseTimer = null;
  }
  activeProtectionNavKey = null;
  document.querySelectorAll('.nav-trigger').forEach(button => {
    button.setAttribute('aria-expanded', 'false');
  });
  const drawer = document.getElementById('nav-hover-drawer');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  setTimeout(() => {
    if (!drawer.classList.contains('is-open')) drawer.classList.add('hidden');
  }, 280);
}

function toggleProtectionMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const button = document.getElementById('mobile-menu-toggle');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  const isOpening = button.getAttribute('aria-expanded') !== 'true';

  if (isOpening) {
    drawer.classList.remove('hidden');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      if (button.getAttribute('aria-expanded') === 'true') drawer.classList.add('is-open');
    });
  } else {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    window.setTimeout(() => {
      if (button.getAttribute('aria-expanded') !== 'true') drawer.classList.add('hidden');
    }, 240);
  }

  button.setAttribute('aria-expanded', String(isOpening));
  openIcon.classList.toggle('hidden', isOpening);
  closeIcon.classList.toggle('hidden', !isOpening);
}

function closeProtectionMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const button = document.getElementById('mobile-menu-toggle');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');

  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  button.setAttribute('aria-expanded', 'false');
  openIcon.classList.remove('hidden');
  closeIcon.classList.add('hidden');
  window.setTimeout(() => {
    if (button.getAttribute('aria-expanded') !== 'true') drawer.classList.add('hidden');
  }, 240);
}

langButtons.forEach(button => {
  button.addEventListener('click', () => setProtectionLanguage(button.dataset.pageLang));
});

document.getElementById('copy-command').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  const command = document.getElementById('install-command').textContent.trim();
  const isEnglish = document.documentElement.lang === 'en';

  try {
    await navigator.clipboard.writeText(command);
    status.textContent = isEnglish ? 'Commands copied.' : 'تم نسخ الأوامر.';
  } catch {
    status.textContent = isEnglish
      ? 'Copy is unavailable here. Select the commands and copy them manually.'
      : 'النسخ غير متاح هنا. حدّد الأوامر وانسخها يدويًا.';
  }
});

let scrollProgressFrame = null;
function updateProtectionScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  const root = document.documentElement;
  const maxScroll = Math.max(root.scrollHeight - window.innerHeight, 1);
  const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  bar.style.transform = `scaleX(${progress})`;
  const percentage = document.getElementById('dev-banner-pct');
  if (percentage) percentage.textContent = `${Math.round(progress * 100)}%`;
}

window.addEventListener('scroll', () => {
  if (scrollProgressFrame !== null) return;
  scrollProgressFrame = requestAnimationFrame(() => {
    scrollProgressFrame = null;
    updateProtectionScrollProgress();
  });
}, { passive: true });

window.addEventListener('resize', updateProtectionScrollProgress, { passive: true });
updateProtectionScrollProgress();

setProtectionLanguage(localStorage.getItem('hs_lang') || 'ar');
