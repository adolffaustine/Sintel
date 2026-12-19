export const content = {
  meta: {
    tagline:
      'Your technology partner in Tanzania building AI, IoT, smart systems, and digital infrastructure that turn ideas into solutions that work.',
    seoDescription:
      'Sintel Technology Company Ltd (Dar es Salaam, Tanzania) builds AI, IoT, embedded systems, smart devices, web & mobile apps, networking and research solutions — advancing the UN Sustainable Development Goals.',
    location: 'Dar es Salaam, Tanzania · East Africa',
    instagram: 'https://www.instagram.com/sintel_tz/',
    instagramHandle: '@sintel_tz',
  },
  hero: {
    eyebrow: 'Dar es Salaam, Tanzania · Your Technology Partner',
    headline: 'Building Smarter Systems for Africa’s Future',
    subheadline:
      'Sintel Technology Company Ltd turns ideas into technology that works — engineering AI products, IoT hardware, smart systems for business, home & education, plus custom web, mobile, and resilient infrastructure.',
    ctaPrimary: 'Explore Projects',
    ctaSecondary: 'Partner With Us',
    backgroundImage: '/images/hero-bg.jpg',
  },
  vision: {
    title: 'Our Vision',
    statement:
      'A future where Africa’s hardest infrastructure, education, knowledge, and data gaps are closed not by aid, but by African-engineered technology and African-run expertise that compete globally.',
  },
  mission: {
    title: 'Our Mission',
    statement:
      'We build our own AI, IoT, and embedded products for everyday challenges across Tanzania and East Africa — while partnering with businesses, schools, and institutions to deliver reliable software, smart systems, hosting, research, and data services.',
  },
  values: [
    {
      title: 'Engineering Rigor',
      icon: 'cpu',
      description:
        'We ship hardware, firmware, and AI models built for the real field first — dusty, offline, and low-power — not just for a demo deck.',
    },
    {
      title: 'Proximity to the Problem',
      icon: 'users',
      description:
        'Every solution begins beside the student, teacher, farmer, business owner, or clinic worker who will depend on it every single day.',
    },
    {
      title: 'Inclusive by Design',
      icon: 'accessibility',
      description:
        'From Swahili & English voice interfaces to sign-language support and easy-read modes, technology should leave nobody behind.',
    },
    {
      title: 'Measurable Impact',
      icon: 'target',
      description:
        'We map and report every R&D track against specific UN Sustainable Development Goals, because lasting credibility starts with evidence.',
    },
  ],
  focusAreas: [
    {
      title: 'Artificial Intelligence',
      icon: 'brain-circuit',
      visual: 'ai',
      description:
        'Machine learning, voice, and NLP systems tuned for Swahili and English, inclusive learning, and real-world low-bandwidth environments.',
    },
    {
      title: 'IoT & Smart Systems',
      icon: 'radio-tower',
      visual: 'iot',
      description:
        'Connected sensor networks and automation for business, home, agriculture, water, and education — operating reliably even off-grid.',
    },
    {
      title: 'Web & Mobile Apps',
      icon: 'globe',
      visual: 'web',
      description:
        'Modern business websites, e-commerce platforms, Android apps, and lightweight portals engineered to stay blazing fast on 2G/3G networks.',
    },
    {
      title: 'Electronics & Embedded',
      icon: 'cpu',
      visual: 'embedded',
      description:
        'Custom PCBs, firmware, and 3D-designed enclosures engineered to survive heat, dust, and unstable power across deployment sites.',
    },
    {
      title: 'Networking & Cloud',
      icon: 'network',
      visual: 'network',
      description:
        'Office Wi-Fi, routers, mesh connectivity, SMS-fallback, cloud hosting, and cybersecurity architectures that keep teams always online.',
    },
    {
      title: 'Innovation for SDGs',
      icon: 'sprout',
      visual: 'sdg',
      description:
        'Every prototype is scoped against a concrete Sustainable Development Goal with measurable community and economic outcomes.',
    },
  ],
  projects: [
    {
      id: 'maktaba-ai',
      name: 'Maktaba AI',
      category: 'EdTech · AI',
      status: 'Active Prototype',
      tagline: 'Inclusive AI learning assistant — Msaidizi wa Kujifunza kwa Akili Bandia.',
      description:
        'Maktaba AI turns any classroom or library into an interactive, inclusive knowledge hub. Students ask questions in Swahili or English, revise for exams using their actual school textbooks, listen to answers read aloud, or learn through sign-language and simplified reading modes — across phones, tablets, and computers, even with unreliable internet.',
      imageUrl: '/images/domain-ai.jpg',
      useCustomVisual: 'maktaba',
      features: [
        'Multilingual Q&A across Swahili, English, and French grounded in school textbooks (Vitabu vya Shule Yako)',
        'Inclusive accessibility: Sign language support (Lugha ya Alama), audio playback (Sikiliza), and easy-read text (Maandishi Rahisi)',
        'Personalized exam revision and step-by-step explanations (Jifunze kwa Njia Yako)',
        'Works seamlessly on phones, tablets, and shared low-cost classroom computers — offline-first',
      ],
      impact: 'Expands equitable, inclusive access to quality education — SDG 4 & SDG 10.',
      sdgs: [4, 10],
    },
    {
      id: 'crop-recommendation-system',
      name: 'Crop Recommendation System',
      category: 'AgriTech · IoT',
      status: 'Field Prototype',
      tagline: 'What to plant, backed by soil and climate data — not guesswork.',
      description:
        'A solar-powered network of low-cost soil, moisture, and weather sensors feeds an on-device ML model that tells smallholder farmers exactly what to plant, when, and with which inputs. Recommendations arrive as simple SMS or dashboard alerts, turning real-time field data into higher yields and stronger climate resilience.',
      imageUrl: '/images/project-crop.jpg',
      features: [
        'Solar-powered embedded soil and climate sensor nodes built for off-grid rural farms',
        'Machine learning models trained on local East African agronomic and weather data',
        'Simple SMS and dashboard recommendations requiring zero smartphone expertise',
        'Continuous learning loop improving accuracy as seasonal field data grows',
      ],
      impact: 'Strengthens food security and climate adaptation for smallholder farmers — SDG 2 & SDG 13.',
      sdgs: [2, 13],
    },
    {
      id: 'water-dispenser-filter-system',
      name: 'Water Dispenser Filter System',
      category: 'CleanTech · Hardware',
      status: 'Hardware Prototype',
      tagline: 'Safe drinking water, continuously monitored — not assumed.',
      description:
        'Sintel’s smart water dispenser embeds rugged sensors that track filter saturation, flow rate, and water quality in real time, flagging replacement needs before contamination risk ever rises. Remote fleet dashboards let operators keep safe water flowing across schools, clinics, and communities without manual guesswork.',
      imageUrl: '/images/project-water.jpg',
      features: [
        'Real-time filter-health, flow-rate, and water-quality optical/flow sensing',
        'Automated predictive alerts before filters degrade or water quality drops',
        'Remote multi-site fleet monitoring dashboard for schools, clinics, and municipalities',
        'Rugged stainless enclosure and low-power embedded electronics built for longevity',
      ],
      impact: 'Secures safe drinking water and public health outcomes for underserved communities — SDG 6 & SDG 3.',
      sdgs: [6, 3],
    },
    {
      id: 'msaada-huduma-ai',
      name: 'Msaada / Huduma AI',
      category: 'Voice & Chat AI',
      status: 'Pilot Ready',
      tagline: 'Customer and citizen service in the language people actually speak.',
      description:
        'Msaada AI is a bilingual conversational assistant handling customer and public-service inquiries in natural Swahili and English — resolving routine requests instantly and routing complex issues cleanly to human teams. Built for growing businesses and public institutions, it slashes wait times while closing access gaps.',
      imageUrl: '/images/project-msaada.jpg',
      features: [
        'Natural bilingual Swahili and English conversational engine with voice readiness',
        'Connects cleanly with WhatsApp, websites, and existing call-center workflows',
        'Smart automated triage: resolves routine FAQs and escalates complex tickets with context',
        'Live analytics tracking response speed, resolution rate, and support savings',
      ],
      impact: 'Upgrades digital service delivery and closes language access gaps — SDG 9 & SDG 10.',
      sdgs: [9, 10],
    },
  ],
  traction: [
    { stat: '4', suffix: '+', label: 'Flagship deep-tech prototypes across education, agriculture, water & service AI' },
    { stat: '7', suffix: '', label: 'UN Sustainable Development Goals directly targeted in our R&D portfolio' },
    { stat: '6', suffix: '', label: 'Integrated engineering domains from custom PCB hardware to cloud AI' },
    { stat: '2', suffix: '', label: 'Native languages — Swahili & English — powering our inclusive AI products' },
  ],
  whyInvest: [
    {
      title: 'Full-Stack Deep Tech Moat',
      icon: 'layers',
      description:
        'We integrate custom hardware, embedded firmware, machine learning, and resilient web/mobile software — a defensible capability hard to replicate with a single app.',
    },
    {
      title: 'Anchored in Real East African Demand',
      icon: 'compass',
      description:
        'Every product solves an urgent, everyday gap — inclusive classrooms, crop yields, safe drinking water, and responsive customer/citizen service.',
    },
    {
      title: 'SDG-Aligned for Blended Capital',
      icon: 'globe-2',
      description:
        'Our roadmap aligns directly with measurable UN SDGs, positioning Sintel for grant funding, impact investment, and commercial enterprise revenue simultaneously.',
    },
    {
      title: 'Africa-First, Globally Exportable',
      icon: 'rocket',
      description:
        'Systems engineered to thrive under tight power, bandwidth, and cost constraints in Tanzania naturally scale across East Africa and emerging markets worldwide.',
    },
  ],
  sdgSection: {
    title: 'Technology Mapped to the Global Goals',
    subtitle: 'Every Sintel product and research track is scoped, engineered, and measured against specific UN Sustainable Development Goals.',
    sdgs: [
      { number: 2, name: 'Zero Hunger', project: 'Crop Recommendation System' },
      { number: 3, name: 'Good Health & Well-being', project: 'Water Dispenser Filter System' },
      { number: 4, name: 'Quality Education', project: 'Maktaba AI' },
      { number: 6, name: 'Clean Water & Sanitation', project: 'Water Dispenser Filter System' },
      { number: 9, name: 'Industry, Innovation & Infrastructure', project: 'Msaada / Huduma AI' },
      { number: 10, name: 'Reduced Inequalities', project: 'Maktaba AI & Msaada AI' },
      { number: 13, name: 'Climate Action', project: 'Crop Recommendation System' },
    ],
  },
  team: {
    title: 'Built by Engineers, Driven by Purpose',
    subtitle:
      'Sintel Technology Company Ltd is led by a multidisciplinary Tanzanian team spanning AI, embedded hardware, commercial strategy, and legal governance.',
    members: [
      { name: 'AB', role: 'Director', discipline: 'Executive Leadership & Strategy', icon: 'shield' },
      { name: 'AD', role: 'Director', discipline: 'Engineering & Product Vision', icon: 'cpu' },
      { name: 'JU', role: 'Commercial & Finance', discipline: 'Partnerships & Growth', icon: 'briefcase' },
      { name: 'MA', role: 'Commercial & Finance', discipline: 'Financial Operations', icon: 'bar-chart' },
      { name: 'YO', role: 'Product Engineer', discipline: 'Systems, AI & Prototyping', icon: 'code' },
      { name: 'RE', role: 'Legal Counsel', discipline: 'Governance & Compliance', icon: 'scale' },
    ],
  },
  contact: {
    title: 'Let’s Build Smarter Solutions Together',
    subtitle:
      'Whether you’re an investor, development partner, school, or business ready to modernize — our team in Dar es Salaam would love to talk.',
    investorNote:
      'For investors and grant partners: we welcome technical due diligence, live hardware demonstrations, and model evaluation before any conversation about terms.',
    image: '/images/service-corporate.jpg',
  },
  services: {
    title: 'What We Build for Clients & Partners',
    subtitle:
      'Beyond our flagship products, we partner with businesses, schools, and institutions across Tanzania to design, deploy, and maintain dependable technology.',
    items: [
      {
        icon: 'brain-circuit',
        title: 'AI & Smart Systems',
        image: '/images/domain-ai.jpg',
        visual: 'ai',
        description:
          'Applied machine learning, NLP, automation, IoT smart systems for business, home & education, plus custom electronics, embedded systems, and 3D prototyping.',
        tags: ['AI Solutions', 'IoT', 'Smart Home & Office', 'Embedded & 3D'],
      },
      {
        icon: 'globe',
        title: 'Web & Mobile App Development',
        visual: 'web',
        description:
          'Modern business websites, e-commerce platforms, Android and custom mobile apps — engineered for speed, security, and ongoing maintenance.',
        tags: ['Websites', 'E-Commerce', 'Android Apps', 'UI/UX'],
      },
      {
        icon: 'briefcase',
        title: 'Business Software & Consultancy',
        image: '/images/service-corporate.jpg',
        visual: 'data',
        description:
          'Tailored digital management systems built for real operating environments — from HR, payroll, inventory, POS, and accounting to sector-specific platforms.',
        tags: ['HR & Payroll', 'Inventory & POS', 'Accounting', 'Agri & Health'],
      },
      {
        icon: 'server',
        title: 'Infrastructure, Cloud & Security',
        image: '/images/service-hosting.jpg',
        visual: 'network',
        description:
          'Dedicated servers, VPS, cloud deployment, storage, and cybersecurity — reliable hosting managed by our engineers so you never have to run your own data center.',
        tags: ['Cloud & VPS', 'Hosting', 'Cybersecurity', 'Managed Ops'],
      },
      {
        icon: 'network',
        title: 'Computer & Network Support',
        visual: 'network',
        description:
          'Computer and laptop repair, system troubleshooting, Wi-Fi setup, routers, and structured office network deployments that keep teams productive.',
        tags: ['PC Repair', 'Wi-Fi & Routers', 'Office Networks', 'Tech Support'],
      },
      {
        icon: 'flask-conical',
        title: 'Research, Data & IT Training',
        visual: 'research',
        description:
          'Applied R&D, feasibility studies, data cleaning and analytics pipelines for NGOs and institutions — plus hands-on computer, software, and staff IT training.',
        tags: ['Applied R&D', 'Data Pipelines', 'Staff Training', 'Digital Literacy'],
      },
    ],
  },
  contactInfo: {
    email: 'info@sinteltechnology.co.tz',
    phones: ['+255 798 915 615', '+255 628 298 427'],
    location: 'Dar es Salaam, Tanzania, East Africa',
    instagram: 'https://www.instagram.com/sintel_tz/',
    instagramHandle: '@sintel_tz',
  },
  footer: {
    tagline: 'Sintel Technology Company Ltd — Your technology partner in Dar es Salaam, engineering AI, IoT & digital systems for impact.',
  },
};
