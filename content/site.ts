export const site = {
  name: "Muhammad Sajjad Yousuf",
  shortName: "MSY",
  title:
    "Senior Odoo Software Engineer | Odoo Implementer | Python Developer",
  experience: "4+ years of practical Odoo development and ERP implementation experience",
  location: "Karachi, Pakistan",
  headline: "I Build Business Systems That Work Smarter.",
  intro:
    "Specializing in Odoo ERP development, Python engineering, API integrations and business automation. I help businesses streamline operations, connect systems and build solutions that scale.",
  closingStatement:
    "Engineering reliable ERP systems, integrations and automation for international businesses.",
  url: "https://your-domain.com",
  locale: "en_US",
  cvPath: "/cv.pdf",
  portrait: {
    src: "/images/portrait.jpg",
    alt: "Muhammad Sajjad Yousuf, Senior Odoo Software Engineer",
  },
  ctas: {
    primary: { label: "Let's Work Together", href: "/#contact" },
    secondary: { label: "Explore My Work", href: "/#work" },
    cv: { label: "Download CV", href: "/cv.pdf" },
  },
  tags: ["Odoo", "Python", "PostgreSQL", "REST APIs", "Automation"],
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
  contact: {
    email: "sajjad.yousuf.96@gmail.com",
    phone: "+923312335513",
    linkedin: "https://www.linkedin.com/in/muhammad-sajjad-yousuf-2925a117/",
    github: "https://github.com/sajjad-yousuf-96",
    whatsapp: "https://wa.me/923312335513",
    form: {
      /**
       * "mailto" works with no backend.
       * "web3forms" posts to https://api.web3forms.com/submit using NEXT_PUBLIC_WEB3FORMS_KEY.
       * "formspree" posts to NEXT_PUBLIC_FORMSPREE_ENDPOINT.
       */
      provider: "mailto" as "mailto" | "web3forms" | "formspree",
    },
  },
} as const;

export const about = {
  heading: "Engineering Solutions Beyond Code.",
  paragraphs: [
    "I am a Senior Odoo Software Engineer based in Karachi, with over 4 years of experience in ERP implementation, custom module development and requirements analysis. I translate complex business needs into technical solutions and work with clients and cross-functional teams through delivery, training and support.",
    "My work covers Odoo implementation and customization, workflow design, Python backend engineering, and post-implementation troubleshooting. I treat every engagement as a business problem first: understand the process, map the constraints, then design software that fits.",
    "That combination — ERP depth, structured requirements analysis and clear client communication — is how I help international businesses, SMEs and agencies ship reliable systems without unnecessary complexity.",
  ],
  points: [
    {
      title: "Requirements and process mapping",
      text: "Stakeholder analysis, system specifications and operational constraints come before code.",
    },
    {
      title: "ERP implementation depth",
      text: "Custom modules, live-system troubleshooting and structured delivery across Odoo projects.",
    },
    {
      title: "Client communication and training",
      text: "Technical point of contact for teams and end users, including post-implementation support.",
    },
  ],
};

export const experience = [
  {
    role: "Senior Odoo Software Engineer",
    company: "A.A Logics Pvt Ltd",
    place: "Karachi",
    period: "07/2025 – Present",
    points: [
      "Requirements analysis and project coordination for EDHI Foundation across Pakistan, the US and the UK, aligning stakeholder needs with Odoo capabilities.",
      "Technical point of contact for cross-border clients, translating business requirements into specifications and coordinating implementation with the development team.",
      "Conceptualized, developed and launched a coffee shop management application from initial requirements through deployment.",
    ],
  },
  {
    role: "Junior Odoo Software Engineer",
    company: "Excelroot Technology Sdn Bhd",
    place: "Malaysia",
    period: "10/2023 – 05/2025",
    points: [
      "Collaborated with cross-functional teams to analyze project requirements and deliver milestones on schedule.",
      "Engineered and maintained features for client-facing Odoo web applications.",
      "Provided post-implementation troubleshooting and enhancements for live Odoo deployments.",
    ],
  },
  {
    role: "Odoo Software Engineer",
    company: "AL HADI TECH",
    place: "Islamabad",
    period: "03/2022 – 09/2023",
    points: [
      "Assessed business processes and built custom Odoo modules for client-specific operational requirements.",
      "Developed web applications on the Odoo framework, mapping business logic to system design and data structures.",
      "Contributed to code reviews and solution design discussions against coding standards and best practices.",
    ],
  },
] as const;

export const education = [
  {
    school: "SZABIST",
    credential: "MS, Computer Science",
    place: "Karachi",
    period: "09/2024 – Present",
  },
  {
    school: "Usman Institute of Technology",
    credential: "BS, Software Engineering",
    place: "Karachi",
    period: "08/2018 – 06/2022",
  },
] as const;

export const services = [
  {
    id: "odoo",
    icon: "boxes",
    title: "Odoo ERP Development",
    description:
      "Custom modules, workflow design and module-level engineering for businesses that need Odoo to match their operations.",
    items: [
      "Custom modules",
      "Workflow customization",
      "CRM and accounting",
      "Inventory and HR",
      "Odoo troubleshooting",
    ],
  },
  {
    id: "python",
    icon: "code",
    title: "Python Development",
    description:
      "Backend engineering for business logic, data operations and custom applications around the ERP stack.",
    items: [
      "Backend development",
      "Business logic",
      "Database operations",
      "Custom applications",
    ],
  },
  {
    id: "integrations",
    icon: "link",
    title: "API & System Integrations",
    description:
      "Connect Odoo and surrounding systems so data and processes move without manual re-entry.",
    items: [
      "REST APIs",
      "Payment gateways",
      "Third-party applications",
      "ERP integrations",
    ],
  },
  {
    id: "automation",
    icon: "workflow",
    title: "Business Automation",
    description:
      "Reduce repetitive operational work with structured automation that teams can actually maintain.",
    items: [
      "Workflow automation",
      "CRM automation",
      "Notifications",
      "Data processing",
    ],
  },
  {
    id: "migration",
    icon: "refresh",
    title: "Odoo Migration & Technical Support",
    description:
      "Version upgrades, compatibility work and ongoing support for production Odoo environments.",
    items: [
      "Version upgrades",
      "Module compatibility",
      "Data migration assistance",
      "Maintenance and support",
    ],
  },
  {
    id: "ai",
    icon: "spark",
    title: "AI Integration",
    description:
      "Practical AI features inside business workflows — APIs, documents and internal tools, not speculative demos.",
    items: [
      "OpenAI API integration",
      "AI-powered workflows",
      "Document processing",
      "Intelligent business applications",
    ],
  },
] as const;

export const projects = [
  {
    slug: "payment-gateway-accounting",
    title: "Payment Gateway & Accounting Integration",
    industry: "Finance & Accounting",
    summary:
      "Connected payment transaction workflows with invoice and accounting processes so statuses stay aligned across systems.",
    challenge:
      "Payment activity, invoices and accounting records needed a consistent technical path. Transactions, statuses and accounting entries had to stay in sync without relying on disconnected manual updates.",
    solution:
      "Designed and implemented payment gateway integration alongside invoice and accounting synchronization. Transaction status management was handled as part of the workflow so operational and accounting views of the same payment stay connected.",
    technologies: ["Odoo", "Python", "REST APIs", "Payment Gateways", "Accounting"],
  },
  {
    slug: "multi-company-crm",
    title: "Multi-Company CRM Customization",
    industry: "CRM & Operations",
    summary:
      "Extended CRM behaviour for a multi-company architecture, including access control, lead handling and naming conventions.",
    challenge:
      "A multi-company setup required CRM behaviour that respected company boundaries. Access rights, record visibility, lead management and naming needed to follow the organisation’s structure rather than a single-company default.",
    solution:
      "Implemented multi-company CRM customization covering access rights and record rules, lead management flows and automated naming conventions aligned with how the business organises companies and teams.",
    technologies: ["Odoo CRM", "Python", "Access Rights", "Record Rules"],
  },
  {
    slug: "automotive-erp",
    title: "Automotive ERP Customization",
    industry: "Automotive",
    summary:
      "Adapted ERP workflows and inventory-related logic for automotive operations, including targeted technical troubleshooting.",
    challenge:
      "Standard ERP flows did not fully match automotive business operations. Inventory-related processes and custom business rules needed to reflect how the organisation actually works, with technical issues resolved in context.",
    solution:
      "Customized automotive business workflows and inventory-related behaviour in Odoo, implemented custom business logic where required, and provided technical troubleshooting to keep the solution operational.",
    technologies: ["Odoo", "Inventory", "Python", "Business Workflows"],
  },
  {
    slug: "ai-customer-portal",
    title: "AI-Powered Customer Portal",
    industry: "Customer Operations",
    summary:
      "A Laravel customer portal connected to an Odoo backend, with OpenAI-assisted workflows for customer-facing content and credit-related processes.",
    challenge:
      "Customers needed a dedicated portal while operational data remained in Odoo. The solution also required a practical place for AI-assisted content generation and customer credit management without splitting the source of truth.",
    solution:
      "Built the customer-facing experience in Laravel and integrated it with the Odoo backend. OpenAI was connected into the workflow for AI content generation, alongside customer credit management as part of the portal’s operational design.",
    technologies: ["Laravel", "Odoo", "OpenAI", "REST APIs", "Python"],
  },
] as const;

export const stack = [
  {
    category: "Backend",
    items: ["Python", "Odoo", "REST APIs", "Django", "Flask", "FastAPI"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "ERP",
    items: ["Odoo CRM", "Accounting", "Sales", "Inventory", "HR", "Payroll"],
  },
  {
    category: "Integrations",
    items: ["Payment gateways", "Third-party APIs", "OpenAI"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Linux", "Docker", "Odoo.sh"],
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Understand",
    text: "Understand the business requirements and identify operational challenges.",
  },
  {
    step: "02",
    title: "Design",
    text: "Plan the architecture and propose a suitable technical solution.",
  },
  {
    step: "03",
    title: "Develop",
    text: "Build, customize, integrate and test the solution.",
  },
  {
    step: "04",
    title: "Deliver & Support",
    text: "Deploy, document and provide ongoing technical assistance.",
  },
] as const;

export const reasons = [
  {
    title: "Practical ERP experience",
    text: "Over 4 years of hands-on Odoo development across implementation, custom modules, integrations and support.",
  },
  {
    title: "Business-focused problem solving",
    text: "Solutions start from operational requirements so the software matches how the organisation actually works.",
  },
  {
    title: "Custom where it matters",
    text: "I build what the process needs and avoid unnecessary complexity that is hard to maintain.",
  },
  {
    title: "Clear communication",
    text: "Technical decisions are explained in business language so stakeholders can make informed choices.",
  },
  {
    title: "Structured development and testing",
    text: "Work is planned, implemented and verified so changes are safer to deploy.",
  },
  {
    title: "Long-term technical support",
    text: "Delivery includes documentation and ongoing assistance after go-live, not a hand-off into silence.",
  },
] as const;
