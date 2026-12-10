// All page copy lives here. Edit text in this file; layout lives in src/pages.

export const heroPills = ['Software Development', 'Digital Products', 'Business Solutions'];

// Each domain named in the About text, with the product that serves it.
export const domains = [
  { title: 'Astrology technology', product: 'Samayo', to: '/products#samayo' },
  { title: 'Human resource management', product: 'Conversant', to: '/products#conversant' },
  { title: 'Investment management', product: 'Nivora', to: '/products#nivora' },
  { title: 'Enterprise solutions', product: 'Nivora', to: '/products#nivora' },
];

export const expertise = [
  {
    title: 'Custom Software Development',
    text: 'Tailored software solutions designed to meet specific business requirements and operational needs.',
  },
  {
    title: 'Web & Mobile Applications',
    text: 'Functional, intuitive, and responsive digital applications that create seamless user experiences.',
  },
  {
    title: 'HR & Payroll Management',
    text: 'Digital systems to simplify attendance, employee management, payroll, and HR administration.',
  },
  {
    title: 'ERP & Business Solutions',
    text: 'Integrated software solutions designed to streamline business operations and improve organisational efficiency.',
  },
  {
    title: 'Investment Management Solutions',
    text: 'Technology-driven platforms designed to organise investment information and simplify investment-related workflows.',
  },
];

export const STATUS = {
  live: 'Web Platform Available',
  developed: 'Developed',
  building: 'Under Development',
};

/*
  Product screens are real screenshots, converted by scripts/process-screenshots.mjs
  into public/products/<id>/<name>-1600.webp (+ -800) and phone shots as <name>-600.webp.
*/
export const products = [
  {
    id: 'samayo',
    name: 'Samayo',
    kind: 'AI-based astrology platform',
    status: 'live',
    summary:
      'An AI-based digital astrology platform bringing personalised astrological insights and consultations to users through technology.',
    tagline: 'Your Journey. Your Stars. Your Samayo.',
    description: [
      'Samayo is an AI-based digital astrology platform developed to make personalised astrological insights and consultations more accessible.',
      'Combining traditional Vedic astrology concepts with a modern digital experience, Samayo helps users explore their birth charts, planetary placements, dashas, and personalised astrological interpretations.',
    ],
    featuresTitle: 'Key Features',
    features: [
      'Personalised astrology-based insights',
      'Birth chart and Kundli analysis',
      'Planetary placements and interpretations',
      'Dasha and Antardasha analysis',
      'Transit-based astrological insights',
      'Online astrologer consultations',
      'Convenient digital access',
    ],
    availability: 'Web version available. Mobile application under development.',
    url: 'https://www.samayo.in',
    urlLabel: 'www.samayo.in',
    cta: 'Visit Samayo',
    screens: [
      { src: 'landing', alt: 'Samayo landing page: the headline "Read what time has planned for you" beside an animated model of the planets.' },
      { src: 'reading', alt: 'Samayo answering the question "When will I change jobs?" with a reading and the reasoning behind it.' },
      { src: 'astro-logic', alt: 'Samayo Astro Logic screen listing questions the birth chart raises, grouped by career and relationships.' },
    ],
    phones: [
      { src: 'birth-details', alt: 'Samayo on a phone: the form for name, date, time and place of birth.' },
      { src: 'first-questions', alt: 'Samayo on a phone: suggested first questions once the chart is ready.' },
    ],
  },
  {
    id: 'conversant',
    name: 'Conversant',
    kind: 'HR & Payroll portal',
    status: 'developed',
    summary:
      'An internal HR management solution designed to manage employee attendance, payroll, and administrative processes.',
    tagline: 'Simplifying People Management and Payroll Operations.',
    description: [
      'Softech Infocom has developed Conversant, an internal HR and Payroll Portal to streamline essential employee management activities.',
      'The platform provides a centralised environment for managing attendance, payroll-related processes, and administrative workflows.',
    ],
    featuresTitle: 'Key Capabilities',
    features: [
      'Employee attendance management',
      'Attendance records and tracking',
      'Payroll management',
      'Employee information management',
      'HR administration',
      'Centralised operational records',
    ],
    availability: 'Developed and currently used as an internal software solution.',
    screens: [
      { src: 'home', alt: 'Conversant home screen for an office head: who is in, who is not in yet, and requests waiting for approval.' },
      { src: 'attendance', alt: 'Conversant attendance register: one row per employee and one column per day of the month.' },
      { src: 'leave', alt: 'Conversant leave calendar showing approved leave and requests waiting for a decision.' },
      { src: 'payroll', alt: 'Conversant payroll for a month: salary, unpaid days, deductions and net pay for each employee.' },
      { src: 'payslip', alt: 'A Conversant payslip showing pay, attendance and how unpaid days add up.' },
    ],
    phones: [
      { src: 'phone-home', alt: 'Conversant on a phone: an employee’s day, punch-in time and on-time streak.' },
      { src: 'phone-attendance', alt: 'Conversant on a phone: an employee’s attendance calendar for the month.' },
      { src: 'phone-leave', alt: 'Conversant on a phone: the form to apply for leave.' },
    ],
  },
  {
    id: 'nivora',
    name: 'Nivora',
    fullName: 'Investment & ERP Management System',
    kind: 'Investment & ERP Management System',
    status: 'building',
    summary:
      'An integrated software initiative being developed to support investment management and enterprise operations.',
    tagline: 'Bringing Investment and Business Operations Together.',
    description: [
      'Softech Infocom is developing an Investment & ERP Management System designed to bring investment-related workflows and business management processes into a structured digital environment.',
      'The initiative aims to simplify information management, improve operational visibility, and support organised business processes.',
    ],
    featuresTitle: 'Planned Capabilities',
    features: [
      'Investment management workflows',
      'Financial information management',
      'Enterprise resource planning',
      'Business operations management',
      'Centralised data organisation',
      'Reporting and analytical capabilities',
    ],
    availability: 'Currently under development.',
    screensNote: 'Design preview with sample figures. The product is under development and these screens may change.',
    screens: [
      { src: 'overview', alt: 'Nivora design preview: a position statement listing investments, cash, receivables and payables, with a portfolio chart.' },
      { src: 'holdings', alt: 'Nivora design preview: a table of investment holdings with cost, market value, gain or loss and weight.' },
      { src: 'sign-in', alt: 'Nivora design preview: the sign-in screen, powered by Softech Infocom.' },
    ],
    phones: [],
  },
];

// The strip of screens under the home page headline.
// Each tile is captioned with the product name only. 'alt' describes the screen for screen readers.
export const filmstrip = [
  { product: 'samayo', src: 'landing', alt: 'landing page' },
  { product: 'samayo', src: 'birth-details', alt: 'birth details form on a phone', phone: true },
  { product: 'conversant', src: 'home', alt: 'home screen for an office head' },
  { product: 'conversant', src: 'phone-home', alt: 'employee home screen on a phone', phone: true },
  { product: 'nivora', src: 'overview', alt: 'overview screen, design preview', note: 'Design preview' },
  { product: 'conversant', src: 'payroll', alt: 'monthly payroll screen' },
  { product: 'samayo', src: 'first-questions', alt: 'suggested first questions on a phone', phone: true },
];

export const whyUs = [
  { title: 'Innovation First', text: 'We continuously explore new technologies and smarter solutions.' },
  { title: 'User-Focused Development', text: 'We prioritise functionality and ease of use.' },
  { title: 'Business Understanding', text: 'We build solutions around practical operational requirements.' },
  { title: 'Scalable Technology', text: 'We aim to create systems that can evolve with changing needs.' },
  { title: 'Quality & Reliability', text: 'We focus on structured development and dependable solutions.' },
];

export const howWeWork = [
  { title: 'Understand', text: 'Identify your requirements and objectives.' },
  { title: 'Plan', text: 'Define the solution, scope, and development approach.' },
  { title: 'Develop', text: 'Build the solution using appropriate technologies.' },
  { title: 'Test', text: 'Evaluate functionality, usability, and performance.' },
  { title: 'Improve', text: 'Refine and evolve the solution as requirements change.' },
];

// Founder photos are in public/team/<photo>.webp
export const founders = [
  {
    name: 'Bharat Malhotra',
    photo: 'bharat-malhotra',
    role: 'Chartered Accountant & Financial Strategist',
    bio: [
      '10+ years spanning taxation, risk advisory, due diligence, and financial controllership with LG Electronics & HT Media.',
      'Advised Jindal Poly, Jubilant Foods, Motherson Sumi on strategic financial planning. Active in HNI wealth management and invests in high-potential ventures including Kati Patang, Youwe Cars, Sabal EV.',
    ],
  },
  {
    name: 'Stutii Malhotra',
    photo: 'stutii-malhotra',
    role: 'Wealth Management & Astrology Expert',
    bio: [
      '14+ years across astrology, wealth management, assurance, and financial advisory. Leadership role at SBM Management Consulting for Kotak Securities franchise.',
      "Expertise in portfolio management, due diligence, and accounting. At SM Astro, strengthened the platform's knowledge pool with her rare blend of domain knowledge and analytical rigor.",
    ],
  },
];

export const coreValues = [
  { title: 'Innovation', text: 'We believe in exploring new ideas and developing smarter ways to solve challenges.' },
  { title: 'Integrity', text: 'We value transparency, responsibility, and trust in everything we do.' },
  { title: 'Excellence', text: 'We strive to deliver quality in every stage of product development.' },
  { title: 'User-Centric Thinking', text: 'We create solutions keeping the needs and experiences of users at the centre.' },
  { title: 'Continuous Growth', text: 'We embrace learning, improvement, and technological advancement.' },
];

export const services = [
  {
    title: 'Custom Software Development',
    paragraphs: [
      'Every business has unique requirements. We develop customised software solutions designed around your specific workflows, operational challenges, and business goals.',
      'Our focus is on building functional, reliable, and scalable applications that help businesses work smarter.',
    ],
  },
  {
    title: 'Web Application Development',
    paragraphs: [
      'We design and develop modern web applications that offer seamless functionality and user-friendly experiences.',
      "Whether it's a business platform, management portal, or customer-facing application, we focus on creating solutions that are accessible, responsive, and efficient.",
    ],
  },
  {
    title: 'Mobile Application Development',
    paragraphs: [
      'We develop mobile application solutions that bring services and digital experiences closer to users.',
      'Our development approach focuses on usability, functionality, and creating applications that meet evolving user expectations.',
    ],
  },
  {
    title: 'HR & Payroll Management Solutions',
    paragraphs: ['We develop digital systems that simplify employee administration and HR operations.'],
    listTitle: 'Our solutions can support:',
    list: ['Employee management', 'Attendance tracking', 'Payroll processing', 'HR administration', 'Employee records management'],
  },
  {
    title: 'ERP & Business Management Solutions',
    paragraphs: [
      'We work on integrated business management systems designed to streamline organisational processes and improve operational visibility.',
      'Our solutions focus on centralising information, organising workflows, and supporting better business management.',
    ],
  },
  {
    title: 'Investment Management Solutions',
    paragraphs: [
      'We explore technology-driven solutions for organising investment-related information and workflows.',
      'Our development focus includes structured data management, investment tracking, and integrated business processes.',
    ],
  },
  {
    title: 'Software Maintenance & Support',
    paragraphs: [
      'Software requires continuous attention and improvement.',
      'We focus on maintaining and enhancing software solutions through updates, troubleshooting, performance improvements, and ongoing development support.',
    ],
  },
];

export const developmentProcess = [
  { title: 'Requirement Analysis', text: 'Understanding your business objectives, challenges, and expectations.' },
  { title: 'Planning & Strategy', text: 'Defining the project scope, technology approach, and development roadmap.' },
  { title: 'Design & Development', text: 'Transforming requirements into functional software solutions.' },
  { title: 'Testing & Quality Assurance', text: 'Evaluating functionality, usability, and performance.' },
  { title: 'Deployment & Improvement', text: 'Implementing the solution and supporting future enhancements.' },
];

export const enquiryTopics = [
  'Custom Software Development',
  'Web & Mobile Applications',
  'HR & Payroll Solutions',
  'ERP & Business Management',
  'Investment Management Solutions',
  'Product Enquiries',
  'General Business Enquiries',
];
