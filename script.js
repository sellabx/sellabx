const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const yearTarget = document.querySelector('#current-year');
const revealItems = document.querySelectorAll('.reveal');
const langButtons = document.querySelectorAll('.lang-button');
const metaDescription = document.querySelector('#meta-description');

const translations = {
  en: {
    htmlLang: 'en',
    pageTitle: 'sellabx | Scalable Infrastructure for Next-Generation Businesses',
    metaDescription:
      'sellabx is a technical research lab building scalable infrastructure, applied systems, and developer tools for next-generation businesses.',
    brandAriaLabel: 'sellabx home',
    languageSwitcherAriaLabel: 'Language switcher',
    primaryNavAriaLabel: 'Primary navigation',
    heroPanelAriaLabel: 'Lab overview',
    stackGroupsAriaLabel: 'Technology groups',
    footerLinksAriaLabel: 'Social links',
    navMission: 'Mission',
    navProjects: 'Projects',
    navStack: 'Stack',
    navTeam: 'Team',
    navContact: 'Contact',
    heroEyebrow: 'Technical Research Lab',
    heroTitle: 'Scalable infrastructure and developer tools for companies building what comes next.',
    heroText:
      'sellabx designs applied systems for teams that need resilient platforms, faster engineering loops, and production-grade tooling without operational drag.',
    heroPrimaryCta: 'View Projects',
    heroSecondaryCta: 'Talk to the Lab',
    researchFocusLabel: 'Research Focus',
    researchItem1: 'Distributed compute architecture',
    researchItem2: 'Developer platform design',
    researchItem3: 'Operational reliability systems',
    signal1: 'Design systems that remain legible under scale.',
    signal2: 'Ship tools operators and engineers can actually trust.',
    signal3: 'Reduce infrastructure complexity without reducing capability.',
    aboutEyebrow: 'About / Mission',
    aboutTitle: 'Research-led engineering for long-lived technical systems.',
    aboutBody:
      'We work at the boundary between infrastructure research and product delivery. Our mission is to help modern businesses run faster by building systems that are observable, composable, and durable under real production load.',
    missionPoint1Title: 'Precision',
    missionPoint1Body:
      'We favor explicit architecture, measurable performance, and operational clarity over trend-driven complexity.',
    missionPoint2Title: 'Scale',
    missionPoint2Body: 'Every layer is designed to support growth across teams, regions, and evolving workloads.',
    missionPoint3Title: 'Leverage',
    missionPoint3Body: 'We build internal tools and open components that multiply engineering output across the stack.',
    productsEyebrow: 'Products / Open Source',
    productsTitle: 'Platform building blocks for modern engineering organizations.',
    product1Type: 'Open Platform',
    product1Body:
      'A modular execution layer for internal services, background jobs, and event-driven workloads with strong deployment ergonomics.',
    product2Type: 'Observability Tooling',
    product2Body:
      'A telemetry pipeline that standardizes traces, logs, and signals into a queryable operating surface for fast-moving teams.',
    product3Type: 'Developer Experience',
    product3Body:
      'Reusable CLI and automation primitives for scaffolding services, enforcing conventions, and shortening delivery cycles.',
    stackEyebrow: 'Tech Stack',
    stackTitle: 'Built with a systems-first toolkit.',
    stackBody:
      'We prefer mature infrastructure, typed interfaces, and deployment paths that remain predictable as the organization grows.',
    stackGroup1Title: 'Core',
    stackGroup2Title: 'Cloud',
    stackGroup3Title: 'Data',
    stackGroup4Title: 'DX',
    teamEyebrow: 'Team / Careers',
    teamTitle: 'Small teams. High technical ownership. Global scope.',
    teamBody:
      'sellabx is built by engineers, researchers, and product thinkers working across infrastructure, distributed systems, and applied tooling. We value rigor, calm execution, and clear technical writing.',
    careersTitle: 'Careers',
    careersBody:
      'We look for builders who can reason from first principles, shape technical direction, and produce work that remains useful under real constraints.',
    careersCta: 'Introduce yourself',
    contactEyebrow: 'Contact',
    contactTitle: 'Stay close to the work.',
    contactBody:
      'For collaboration, research partnerships, or early access to infrastructure releases, send a note and we will get back with the right technical context.',
    footerMetaPrefix: '©',
    footerMetaSuffix: 'Built for technical teams operating globally.',
  },
  zh: {
    htmlLang: 'zh-CN',
    pageTitle: 'sellabx | 面向下一代企业的可扩展基础设施',
    metaDescription: 'sellabx 是一家技术研究实验室，专注于为下一代企业构建可扩展基础设施、系统化工程能力与开发者工具。',
    brandAriaLabel: 'sellabx 首页',
    languageSwitcherAriaLabel: '语言切换',
    primaryNavAriaLabel: '主导航',
    heroPanelAriaLabel: '实验室概览',
    stackGroupsAriaLabel: '技术分组',
    footerLinksAriaLabel: '社交链接',
    navMission: '使命',
    navProjects: '项目',
    navStack: '技术栈',
    navTeam: '团队',
    navContact: '联系',
    heroEyebrow: '技术研究实验室',
    heroTitle: '为建设下一代业务的团队提供可扩展基础设施与开发者工具。',
    heroText: 'sellabx 为需要高可靠平台、更快工程迭代和生产级工具链的团队设计可落地的系统能力，减少运营负担。',
    heroPrimaryCta: '查看项目',
    heroSecondaryCta: '联系实验室',
    researchFocusLabel: '研究方向',
    researchItem1: '分布式计算架构',
    researchItem2: '开发者平台设计',
    researchItem3: '运行可靠性系统',
    signal1: '设计在规模扩张后依然清晰可控的系统。',
    signal2: '交付运维与工程团队真正信任的工具。',
    signal3: '降低基础设施复杂度，同时保留系统能力。',
    aboutEyebrow: '关于 / 使命',
    aboutTitle: '以研究驱动工程，构建可长期演进的技术系统。',
    aboutBody: '我们工作在基础设施研究与产品交付的交界处。使命是通过构建可观测、可组合且能承受真实生产负载的系统，帮助现代企业更快运行。',
    missionPoint1Title: '精确性',
    missionPoint1Body: '我们优先选择明确架构、可度量性能与运维可见性，而不是追随短期技术潮流。',
    missionPoint2Title: '规模化',
    missionPoint2Body: '系统的每一层都为团队扩张、区域部署与不断演化的工作负载而设计。',
    missionPoint3Title: '杠杆效应',
    missionPoint3Body: '我们构建内部工具与开放组件，以提升整个技术栈的工程产出。',
    productsEyebrow: '产品 / 开源项目',
    productsTitle: '面向现代工程组织的平台化构件。',
    product1Type: '开放平台',
    product1Body: '面向内部服务、后台任务与事件驱动负载的模块化执行层，兼顾部署效率与运行稳定性。',
    product2Type: '可观测性工具',
    product2Body: '统一追踪、日志与运行信号的遥测管道，为高速迭代团队提供可查询的运行视图。',
    product3Type: '开发者体验',
    product3Body: '用于脚手架、规范约束与自动化交付的可复用 CLI 与工程原语，缩短研发周期。',
    stackEyebrow: '技术栈',
    stackTitle: '以系统能力为核心构建技术底座。',
    stackBody: '我们偏好成熟基础设施、强类型接口以及能够随着组织成长依然保持可预测性的部署路径。',
    stackGroup1Title: '核心语言',
    stackGroup2Title: '云与平台',
    stackGroup3Title: '数据层',
    stackGroup4Title: '研发效能',
    teamEyebrow: '团队 / 招聘',
    teamTitle: '小团队，高技术 ownership，全球化视野。',
    teamBody: 'sellabx 由工程师、研究人员和产品思考者组成，长期专注于基础设施、分布式系统与工程工具。我们重视严谨、稳定执行与清晰技术表达。',
    careersTitle: '加入我们',
    careersBody: '我们寻找能从第一性原理出发、能够塑造技术方向并在真实约束下持续产出的人。',
    careersCta: '发送介绍',
    contactEyebrow: '联系',
    contactTitle: '保持连接，关注进展。',
    contactBody: '如果你希望合作、参与研究项目，或提前了解基础设施产品发布，欢迎来信，我们会以合适的技术背景与你对接。',
    footerMetaPrefix: '©',
    footerMetaSuffix: '面向全球技术团队构建。',
  },
};

let currentLanguage = 'en';

const applyLanguage = (language) => {
  const nextLanguage = translations[language] ? language : 'en';
  const dictionary = translations[nextLanguage];

  document.documentElement.lang = dictionary.htmlLang;
  document.title = dictionary.pageTitle;

  if (metaDescription) {
    metaDescription.setAttribute('content', dictionary.metaDescription);
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (dictionary[key]) {
      element.setAttribute('placeholder', dictionary[key]);
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      element.setAttribute('aria-label', dictionary[key]);
    }
  });

  langButtons.forEach((button) => {
    const isActive = button.dataset.lang === nextLanguage;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  currentLanguage = nextLanguage;
};

if (yearTarget) {
  yearTarget.textContent = String(new Date().getFullYear());
}

langButtons.forEach((button) => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang || 'en');
  });
});

const preferredLanguage = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
applyLanguage(preferredLanguage);

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const nextState = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(nextState));
    siteNav.classList.toggle('is-open', nextState);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    });
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -8% 0px',
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}