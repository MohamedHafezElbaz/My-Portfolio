export type Language = 'en' | 'ar'

type Project = {
  name: string
  description: string
  technologies: string[]
  demoUrl: string
  repositoryUrl: string
  previewUrl: string
  previewAlt: string
}

type Content = {
  pageTitle: string
  metaDescription: string
  nav: { about: string; skills: string; projects: string; services: string; contact: string }
  languageButton: string
  hero: { eyebrow: string; title: string; role: string; intro: string; projects: string; contact: string; availability: string; portraitAlt: string }
  about: { title: string; intro: string; focus: string; educationLabel: string; education: string }
  skills: { title: string; groups: { title: string; items: string[] }[] }
  projects: { title: string; intro: string; liveDemo: string; sourceCode: string; technologiesLabel: string; items: Project[] }
  services: { title: string; intro: string; items: string[] }
  contact: { title: string; kicker: string; headline: string; intro: string; email: string; linkedin: string; github: string }
  footer: { note: string; navigation: string }
}

const sharedProjects = {
  ecommerce: {
    demoUrl: 'https://mohamedhafezelbaz.github.io/e_commerce/',
    repositoryUrl: 'https://github.com/MohamedHafezElbaz/e_commerce',
    previewUrl: './projects/ecommerce-preview.png',
    technologies: ['React.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
  },
  adidas: {
    demoUrl: 'https://mohamedhafezelbaz.github.io/Adidas-clone/',
    repositoryUrl: 'https://github.com/MohamedHafezElbaz/Adidas-clone',
    previewUrl: './projects/adidas-preview.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  login: {
    demoUrl: 'https://mohamedhafezelbaz.github.io/Login-Form/',
    repositoryUrl: 'https://github.com/MohamedHafezElbaz/Login-Form',
    previewUrl: './projects/login-preview-wide.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
} satisfies Record<string, Omit<Project, 'name' | 'description' | 'previewAlt'>>

export const content: Record<Language, Content> = {
  en: {
    pageTitle: 'Mohamed Hafez Elbaz | Frontend Software Engineer',
    metaDescription: 'Mohamed Hafez Elbaz is a frontend software engineer focused on React, TypeScript, and thoughtful user interfaces.',
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', services: 'Services', contact: 'Contact' },
    languageButton: 'العربية',
    hero: {
      eyebrow: 'Frontend Software Engineer',
      title: 'Building thoughtful interfaces for the web.',
      role: 'React.js & TypeScript',
      intro: 'I’m Mohamed Hafez Elbaz. I build modern web experiences with a focus on clear, responsive, and interactive user interfaces.',
      projects: 'Explore projects',
      contact: 'Get in touch',
      availability: 'Open to professional opportunities and collaboration',
      portraitAlt: 'Mohamed Hafez Elbaz holding his graduation certificate.',
    },
    about: {
      title: 'About me',
      intro: 'I’m a frontend software engineer interested in turning ideas into useful, accessible web experiences.',
      focus: 'My work centers on React and TypeScript, component-based interfaces, and connecting frontends to REST APIs. I enjoy learning new tools and improving how people interact with web applications.',
      educationLabel: 'Education',
      education: 'Faculty of Computers and Information, Damietta University',
    },
    skills: {
      title: 'Skills & technologies',
      groups: [
        { title: 'Frontend development', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'] },
        { title: 'Frameworks & libraries', items: ['React.js', 'Tailwind CSS', 'Material UI', 'Headless UI', 'Swiper'] },
        { title: 'State & routing', items: ['Redux Toolkit', 'React Router'] },
        { title: 'Tools & APIs', items: ['REST API integration', 'Fetch API', 'Axios', 'Git', 'GitHub'] },
        { title: 'Computer science fundamentals', items: ['Object-Oriented Programming (OOP)', 'Data Structures'] },
      ],
    },
    projects: {
      title: 'Selected projects',
      intro: 'A few projects I’ve built and published.',
      liveDemo: 'Live demo',
      sourceCode: 'GitHub repository',
      technologiesLabel: 'Technologies',
      items: [
        { name: 'E-commerce', description: 'A storefront interface with product categories, search, favorites, and cart controls.', previewAlt: 'The E-commerce storefront with its search bar, category navigation, and featured product banner.', ...sharedProjects.ecommerce },
        { name: 'Adidas Clone', description: 'An Adidas-inspired storefront with category navigation, a hero banner, and product sections.', previewAlt: 'The Adidas-inspired storefront with a black-and-white hero image and category navigation.', ...sharedProjects.adidas },
        { name: 'Login Form', description: 'A registration form interface with account, contact, and preference fields.', previewAlt: 'A registration form page with account fields, contact fields, and preference selections.', ...sharedProjects.login },
      ],
    },
    services: {
      title: 'What I can help with',
      intro: 'Frontend capabilities I’m developing and bringing to projects.',
      items: ['Frontend development', 'Responsive web design', 'Interactive user interfaces', 'React component development', 'REST API integration'],
    },
    contact: {
      title: 'Let’s connect',
      kicker: 'Have something in mind?',
      headline: 'Let’s make it work on the web.',
      intro: 'Have a project, an opportunity, or an idea to discuss? I’d be glad to hear from you.',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    footer: { note: 'Designed and built by Mohamed Hafez Elbaz.', navigation: 'Navigation' },
  },
  ar: {
    pageTitle: 'محمد حافظ الباز | مهندس برمجيات واجهات أمامية',
    metaDescription: 'محمد حافظ الباز مهندس برمجيات واجهات أمامية، يركز على React وTypeScript وبناء واجهات استخدام واضحة.',
    nav: { about: 'نبذة عني', skills: 'المهارات', projects: 'المشاريع', services: 'الخدمات', contact: 'تواصل معي' },
    languageButton: 'English',
    hero: {
      eyebrow: 'مهندس برمجيات واجهات أمامية',
      title: 'أبني واجهات مدروسة لتجارب ويب أفضل.',
      role: 'React.js وTypeScript',
      intro: 'أنا محمد حافظ الباز. أعمل على بناء تجارب ويب حديثة، مع التركيز على واجهات استخدام واضحة ومتجاوبة وتفاعلية.',
      projects: 'استكشف المشاريع',
      contact: 'تواصل معي',
      availability: 'منفتح على الفرص المهنية والتعاون',
      portraitAlt: 'محمد حافظ الباز يحمل شهادة تخرجه.',
    },
    about: {
      title: 'نبذة عني',
      intro: 'أنا مهندس برمجيات واجهات أمامية، أهتم بتحويل الأفكار إلى تجارب ويب مفيدة وسهلة الوصول.',
      focus: 'أركز في عملي على React وTypeScript والواجهات المبنية من مكوّنات، وربط الواجهات الأمامية بواجهات REST API. أستمتع بتعلّم أدوات جديدة وتحسين تفاعل المستخدمين مع تطبيقات الويب.',
      educationLabel: 'التعليم',
      education: 'كلية الحاسبات والمعلومات، جامعة دمياط',
    },
    skills: {
      title: 'المهارات والتقنيات',
      groups: [
        { title: 'تطوير الواجهات الأمامية', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'] },
        { title: 'أطر العمل والمكتبات', items: ['React.js', 'Tailwind CSS', 'Material UI', 'Headless UI', 'Swiper'] },
        { title: 'إدارة الحالة والتوجيه', items: ['Redux Toolkit', 'React Router'] },
        { title: 'الأدوات وواجهات API', items: ['التعامل مع REST API', 'Fetch API', 'Axios', 'Git', 'GitHub'] },
        { title: 'أساسيات علوم الحاسب', items: ['البرمجة كائنية التوجه (OOP)', 'هياكل البيانات'] },
      ],
    },
    projects: {
      title: 'مشاريع مختارة',
      intro: 'نماذج من المشاريع التي أنشأتها ونشرتها.',
      liveDemo: 'معاينة مباشرة',
      sourceCode: 'مستودع GitHub',
      technologiesLabel: 'التقنيات',
      items: [
        { name: 'E-commerce', description: 'واجهة متجر تعرض فئات المنتجات والبحث والمفضلة وعناصر السلة.', previewAlt: 'واجهة المتجر مع شريط البحث والتنقل بين الفئات ومساحة المنتج البارز.', ...sharedProjects.ecommerce },
        { name: 'Adidas Clone', description: 'واجهة متجر مستوحاة من Adidas، تضم تنقلًا حسب الفئة ومساحة رئيسية وأقسامًا للمنتجات.', previewAlt: 'واجهة متجر Adidas المستوحاة، مع صورة رئيسية بالأبيض والأسود وروابط الفئات.', ...sharedProjects.adidas },
        { name: 'Login Form', description: 'واجهة نموذج تسجيل تتضمن حقول الحساب والتواصل والاختيارات الشخصية.', previewAlt: 'صفحة نموذج تسجيل تحتوي على حقول الحساب والتواصل وخيارات التفضيلات.', ...sharedProjects.login },
      ],
    },
    services: {
      title: 'كيف يمكنني المساعدة',
      intro: 'قدرات في تطوير الواجهات الأمامية أعمل على تنميتها وتقديمها ضمن المشاريع.',
      items: ['تطوير الواجهات الأمامية', 'تصميم متجاوب للويب', 'واجهات استخدام تفاعلية', 'تطوير مكوّنات React', 'التكامل مع REST API'],
    },
    contact: {
      title: 'لنتواصل',
      kicker: 'لديك فكرة؟',
      headline: 'لنحوّلها إلى تجربة ويب جيدة.',
      intro: 'لديك مشروع أو فرصة أو فكرة ترغب في مناقشتها؟ يسعدني أن أسمع منك.',
      email: 'البريد الإلكتروني',
      linkedin: 'لينكدإن',
      github: 'جيت هاب',
    },
    footer: { note: 'صمّم وطوّر هذا الموقع محمد حافظ الباز.', navigation: 'التنقل' },
  },
}

export const navigationIds = ['about', 'skills', 'projects', 'services', 'contact'] as const
