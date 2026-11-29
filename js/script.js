const html = document.documentElement;

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  html.classList.add('dark');
} else if (savedTheme === 'light') {
  html.classList.remove('dark');
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  html.classList.add('dark');
}

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',

    'hero.name': 'Krittanon Museesut',
    'hero.role': 'ERP & Full-stack Developer · Computer Science, Kasetsart University',
    'hero.viewProjects': 'View Projects',
    'hero.github': 'GitHub',

    'skills.title': 'Skills & Technologies',
    'skills.more': 'More tools',

    'projects.github': 'GitHub',
    'projects.liveDemo': 'Live Demo',

    'contact.title': 'A system that fits your business',
    'contact.subtitle': 'Choose MODU to get started quickly, or tell me what you need and we can design a system around it.',

    'footer.copyright': '© 2026 Krittanon Museesut. All rights reserved.'
  },

  th: {
    'nav.home': 'หน้าแรก',
    'nav.skills': 'ทักษะ',
    'nav.projects': 'ผลงาน',
    'nav.contact': 'ติดต่อ',

    'hero.name': 'Krittanon Museesut',
    'hero.role': 'ERP & Full-stack Developer · นิสิตวิทยาการคอมพิวเตอร์ มหาวิทยาลัยเกษตรศาสตร์',
    'hero.viewProjects': 'ดูผลงาน',
    'hero.github': 'GitHub',

    'skills.title': 'Skills & Technologies',
    'skills.more': 'ดูเครื่องมือเพิ่มเติม',

    'projects.github': 'GitHub',
    'projects.liveDemo': 'ดู Demo',

    'contact.title': 'เลือกระบบที่เหมาะกับธุรกิจคุณ',
    'contact.subtitle': 'เริ่มได้เร็วด้วย MODU หรือเล่าโจทย์แล้วออกแบบระบบให้เข้ากับวิธีทำงานของคุณ',

    'footer.copyright': '© 2026 Krittanon Museesut. All rights reserved.'
  }
};

Object.assign(translations.en, {
  "nav.label": "Main navigation",
  "nav.theme": "Toggle dark mode",
  "nav.language": "Language",
  "contact.direct": "Prefer to chat or call?",
  "contact.line": "Chat on LINE",
  "offer.modu.lead": "Ready to use in 3–14 days",
  "offer.modu.copy": "Start with a ready-made ERP and choose the modules your business needs. Add more as your needs grow. Setup time depends on the modules and configuration you choose.",
  "offer.modu.action": "Request a MODU demo",
  "offer.modu.proof": "Explore MODU",
  "offer.custom.lead": "Designed specifically for your business",
  "offer.custom.copy": "Tell me about the workflow, the systems you already use, and what you want to improve. We can define the scope and timeline before development starts.",
  "offer.custom.action": "Discuss a custom system",
  "offer.custom.proof": "See a custom project",

  "showcase.title": "Scan it in. See stock update.",
  "showcase.copy": "MODU is a modular ERP. The demo shows one workflow from its warehouse module, from PDA scan to desktop stock balance.",
  "showcase.desktopAlt": "MODUERP desktop warehouse screen with sample data",
  "showcase.pdaAlt": "MODUERP warehouse PDA screen with sample data",
  "showcase.product": "Cardboard box, M",
  "showcase.onHand": "On hand",
  "showcase.available": "Available",
  "showcase.ready": "PDA ready",
  "showcase.received": "Received +12",
  "showcase.receive": "Receive 12 units",
  "showcase.reset": "Reset",
  "showcase.demo": "Interactive demo · Sample data",
  "showcase.stockroomTitle": "What can we actually sell?",
  "showcase.stockroomCopy": "Read stock from Express DBF, account for reservations and open sales orders, and see what’s available to sell.",
  "showcase.reserved": "Express reservations",
  "showcase.pending": "Open sales orders",
  "showcase.sellable": "Available to sell",
  "showcase.stockroomAlt": "Stockroom available stock screen with sample data",
  "showcase.jodTitle": "One receipt. One LINE chat.",
  "showcase.jodCopy": "Send a receipt, review the OCR result, and confirm the expense in LINE.",
  "showcase.chatSend": "Send the receipt",
  "showcase.chatReview": "Review ฿96.00 for dinner",
  "showcase.chatConfirm": "Confirm and save",
  "showcase.replay": "Replay",
  "showcase.jodAlt": "Example Jod-Jai LINE conversation",
  "hero.summary": "I design and build modular and custom ERP systems, web apps, and back-office tools, and deploy them to servers.",

  "projects.other": "Project Archive",
  "projects.openArchive": "Open the project archive",
  "projects.error": "Could not load projects. Reload the page to try again.",
  "hero.resume": "View Resume (PDF)"
});
Object.assign(translations.th, {
  "nav.label": "เมนูหลัก",
  "nav.theme": "สลับโหมดมืด",
  "nav.language": "เลือกภาษา",
  "contact.direct": "ทักแชตหรือโทรคุยได้เลย",
  "contact.line": "ทัก LINE",
  "offer.modu.lead": "พร้อมใช้ใน 3–14 วัน",
  "offer.modu.copy": "ERP สำเร็จรูปที่เลือกใช้เฉพาะโมดูลที่ธุรกิจต้องการ แล้วเพิ่มโมดูลได้เมื่อมีงานใหม่ ระยะติดตั้งขึ้นอยู่กับโมดูลและการตั้งค่าที่เลือก",
  "offer.modu.action": "ขอดู Demo MODU",
  "offer.modu.proof": "ลองใช้ตัวอย่าง MODU",
  "offer.custom.lead": "ออกแบบเฉพาะธุรกิจของคุณ",
  "offer.custom.copy": "เล่า Workflow ระบบที่ใช้อยู่ และสิ่งที่อยากปรับให้ดีขึ้น แล้วคุยกันเรื่องขอบเขตและระยะเวลาก่อนเริ่มพัฒนา",
  "offer.custom.action": "คุยโจทย์ระบบ Custom",
  "offer.custom.proof": "ดูตัวอย่างงาน Custom",

  "showcase.title": "สแกนหน้างาน เห็นยอดเปลี่ยนในระบบ",
  "showcase.copy": "MODU เป็น ERP แบบเลือกเพิ่มโมดูลได้ เดโมนี้โชว์ตัวอย่างจากโมดูลคลัง ตั้งแต่สแกนด้วย PDA ไปจนถึงดูยอดบนเดสก์ท็อป",
  "showcase.desktopAlt": "หน้าสต็อก MODUERP บนเดสก์ท็อปพร้อมข้อมูลตัวอย่าง",
  "showcase.pdaAlt": "หน้าสต็อก MODUERP บน PDA พร้อมข้อมูลตัวอย่าง",
  "showcase.product": "กล่องกระดาษ ขนาด M",
  "showcase.onHand": "คงเหลือ",
  "showcase.available": "พร้อมใช้",
  "showcase.ready": "PDA พร้อมรับสินค้า",
  "showcase.received": "รับเข้า 12 ชิ้น",
  "showcase.receive": "ลองรับสินค้า 12 ชิ้น",
  "showcase.reset": "เริ่มใหม่",
  "showcase.demo": "ลองเล่นได้ · ข้อมูลตัวอย่าง",
  "showcase.stockroomTitle": "มีของพร้อมขายจริงเท่าไหร่?",
  "showcase.stockroomCopy": "อ่านสต็อกจาก Express DBF แล้วหักยอดจองกับ SO ค้างส่ง เพื่อดูจำนวนที่พร้อมขายจริง",
  "showcase.reserved": "จองใน Express",
  "showcase.pending": "SO ค้างส่ง",
  "showcase.sellable": "พร้อมขายจริง",
  "showcase.stockroomAlt": "หน้าสต็อกพร้อมขาย Stockroom พร้อมข้อมูลตัวอย่าง",
  "showcase.jodTitle": "ส่งสลิป จบในแชต LINE",
  "showcase.jodCopy": "ส่งสลิปให้จดใจอ่านด้วย OCR ตรวจยอด แล้วกดยืนยันรายจ่ายได้ใน LINE",
  "showcase.chatSend": "ส่งสลิป",
  "showcase.chatReview": "ตรวจยอดค่าอาหาร ฿96.00",
  "showcase.chatConfirm": "ยืนยันและบันทึก",
  "showcase.replay": "เล่นซ้ำ",
  "showcase.jodAlt": "ตัวอย่างแชต LINE ของ Jod-Jai",
  "hero.summary": "รับออกแบบและพัฒนาระบบ ERP ตามโจทย์ธุรกิจ ทั้ง ERP แบบโมดูลและ Custom ERP รวมถึงเว็บแอป ระบบหลังบ้าน และการติดตั้งบนเซิร์ฟเวอร์",

  "projects.other": "คลังผลงาน",
  "projects.openArchive": "เปิดคลังผลงาน",
  "projects.error": "โหลดผลงานไม่สำเร็จ ลองรีเฟรชหน้าเว็บอีกครั้ง",
  "hero.resume": "ดู Resume (PDF)",
  "hero.name": "กฤตานน มุสีสุทธิ์"
});

const savedLanguage = localStorage.getItem('language');
let currentLanguage = savedLanguage === 'th' ? 'th' : 'en';
const showcaseProjectIds = new Set([9, 1, 2]);
let loadedProjects = [];

function getLocalizedText(value) {
  if (typeof value === 'string') {
    return value;
  }

  if (value && typeof value === 'object') {
    return value[currentLanguage] || value.en || value.th || '';
  }

  return '';
}

function updateThemeIcons() {
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');

  if (!sunIcon || !moonIcon) return;

  const isDark = html.classList.contains('dark');
  document.getElementById('theme-toggle')?.setAttribute('aria-pressed', String(isDark));

  if (isDark) {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  } else {
    moonIcon.classList.remove('hidden');
    sunIcon.classList.add('hidden');
  }
}

function setupSectionNavigation() {
  const nav = document.querySelector('.site-nav');
  const sections = Array.from(nav.querySelectorAll('.site-nav-link'), (link) => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(({ section }) => section);
  let scheduled = false;
  let activeLink;

  function update() {
    scheduled = false;
    const marker = nav.offsetHeight + 20;
    const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= html.scrollHeight - 2;
    const active = atBottom
      ? sections.at(-1)
      : sections.findLast(({ section }) => section.getBoundingClientRect().top <= marker) ?? sections[0];
    if (active?.link === activeLink) return;

    activeLink?.removeAttribute('aria-current');
    if (!activeLink) sections.forEach(({ link }) => link.removeAttribute('aria-current'));
    activeLink = active?.link;
    activeLink?.setAttribute('aria-current', 'location');
  }

  function queueUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  window.addEventListener('hashchange', queueUpdate);
  queueUpdate();
}

function updateLanguageButtons(language) {
  const languageButtons = document.querySelectorAll('.language-button');

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function renderProjects() {
  const list = document.getElementById('projects-container');
  list.replaceChildren();

  for (const project of loadedProjects) {
    if (showcaseProjectIds.has(project.id)) continue;

    const row = document.createElement('article');
    row.className = 'archive-row';
    row.id = `project-${project.id}`;

    const meta = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = getLocalizedText(project.title);
    const capability = document.createElement('p');
    capability.className = 'archive-capability';
    capability.textContent = getLocalizedText(project.capability);
    meta.append(title, capability);

    const details = document.createElement('div');
    const description = document.createElement('p');
    description.textContent = getLocalizedText(project.description);
    const stack = document.createElement('p');
    stack.className = 'archive-stack';
    stack.textContent = project.techStack.join(' · ');
    details.append(description, stack);

    const links = document.createElement('div');
    links.className = 'archive-links';
    for (const [url, key] of [[project.github, 'projects.github'], [project.liveDemo, 'projects.liveDemo']]) {
      if (!url) continue;
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = translations[currentLanguage][key];
      link.setAttribute('aria-label', `${link.textContent} — ${title.textContent}`);
      links.appendChild(link);
    }

    if (links.childElementCount) details.appendChild(links);
    row.append(meta, details);
    list.appendChild(row);
  }
}

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem('language', language);

  html.setAttribute('lang', language);

  const elements = document.querySelectorAll('[data-i18n]');

  elements.forEach((element) => {
    const key = element.dataset.i18n;
    const text = translations[language]?.[key];

    if (text) {
      element.textContent = text;
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.alt = translations[language][element.dataset.i18nAlt];
  });

  document.querySelectorAll('[data-i18n-label]').forEach((element) => {
    element.setAttribute('aria-label', translations[language][element.dataset.i18nLabel]);
  });

  updateLanguageButtons(language);
  renderProjects();
}

document.addEventListener('DOMContentLoaded', () => {
  updateThemeIcons();
  setLanguage(currentLanguage);
  setupSectionNavigation();

  const themeToggle = document.getElementById('theme-toggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = html.classList.toggle('dark');

      localStorage.setItem('theme', isDark ? 'dark' : 'light');

      updateThemeIcons();
    });
  }

  const languageButtons = document.querySelectorAll('.language-button');

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.language;

      setLanguage(language);
    });
  });

  if (typeof portfolioProjects !== 'undefined' && Array.isArray(portfolioProjects) && portfolioProjects.length > 0) {
    loadedProjects = portfolioProjects;
    renderProjects();
  } else {
    const status = document.getElementById('project-status');
    status.dataset.i18n = 'projects.error';
    status.textContent = translations[currentLanguage]['projects.error'];
    status.hidden = false;
  }
});
