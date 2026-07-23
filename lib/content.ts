export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#accredianEdge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#howItWorks" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const heroFeatures = [
  "Tailored Solutions",
  "Industry Insights",
  "Expert Guidance",
  "Measurable Impact",
];

export const stats = [
  { value: "10K+", label: "Professionals trained for exceptional career success" },
  { value: "200+", label: "Sessions delivered with unmatched learning excellence" },
  { value: "5K+", label: "Active learners engaged in dynamic courses" },
];

export const clientLogos = [
  { src: "/rel.png", alt: "Reliance" },
  { src: "/hcl.png", alt: "HCL" },
  { src: "/ibm.png", alt: "IBM" },
  { src: "/crif.png", alt: "CRIF" },
  { src: "/adp.svg", alt: "ADP" },
  { src: "/bayer.svg", alt: "Bayer" },
];

export const domainExpertise = [
  { title: "Product & Innovation Hub", icon: "lightbulb" },
  { title: "Gen-AI Mastery", icon: "brain" },
  { title: "Leadership Elevation", icon: "users" },
  { title: "Tech & Data Insights", icon: "chart" },
  { title: "Operations Excellence", icon: "settings" },
  { title: "Digital Enterprise", icon: "globe" },
  { title: "Fintech Innovation Lab", icon: "banknote" },
];

export const courseCards = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image: "/project-management-v2.webp",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image: "/digital-transformation-v2.webp",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image: "/data-science-v2.webp",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image: "/senior-management-v2.webp",
  },
];

export const whoShouldJoin = [
  {
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
    icon: "monitor-check",
  },
  {
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
    icon: "monitor-x",
  },
  {
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
    icon: "graduation-cap",
  },
  {
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
    icon: "briefcase",
  },
];

export const howItWorksSteps = [
  {
    number: 1,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: "chart-combined",
  },
  {
    number: 2,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: "presentation",
  },
  {
    number: 3,
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: "monitor-play",
  },
];

export const faqTabs = ["About the Course", "About the Delivery", "Miscellaneous"];

export const faqs: Record<string, { question: string; answer: string }[]> = {
  "About the Course": [
    {
      question: "What types of corporate training programs does Accredian offer?",
      answer:
        "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
    },
    {
      question: "What domain specializations are available?",
      answer:
        "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
    },
  ],
  "About the Delivery": [
    {
      question: "How are the training programs delivered?",
      answer:
        "Programs are delivered through a blend of live instructor-led sessions, self-paced modules, and hands-on projects, ensuring maximum engagement and learning outcomes.",
    },
    {
      question: "Can training be customized for our team's specific needs?",
      answer:
        "Yes, all our programs are fully customizable. We work with your team to understand skill gaps and design a tailored training roadmap.",
    },
  ],
  Miscellaneous: [
    {
      question: "What support is provided after training completion?",
      answer:
        "We provide ongoing support including access to course materials, doubt-clearing sessions, and dedicated account managers for post-training queries.",
    },
    {
      question: "How do you measure training effectiveness?",
      answer:
        "We provide real-time analytics, completion tracking, and ROI reporting to measure the impact of training on your organization's performance.",
    },
  ],
};

export const testimonials = [
  {
    logo: "/adp.svg",
    alt: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    logo: "/bayer.svg",
    alt: "Bayer",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
  {
    logo: "/rel.png",
    alt: "Reliance",
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
  },
];

export const footerLinks = [
  { label: "About", href: "https://accredian.com/About" },
  { label: "Blog", href: "https://blog.accredian.com/" },
  { label: "Why Accredian", href: "https://accredian.com/whyaccredian" },
];
