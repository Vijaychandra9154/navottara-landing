/**
 * All public content for the site in one place.
 * Every fact here is verified and already published on the official
 * Navottara Technologies site. Do not add claims, numbers, prices,
 * team members or contact details that are not confirmed.
 */

export const company = {
  displayName: "Navottara Technologies",
  shortName: "Navottara",
  legalName: "Navottara Technologies Private Limited",
  tagline: "Technology R&D · Hardware & software · India",
  description:
    "Navottara Technologies is an early-stage Indian technology R&D company developing practical, affordable hardware and software — with work in advanced audio, AI and intelligent systems, multisensory XR and applied technology.",
  cin: "U62011TS2026PTC222576",
  incorporationDate: "10 September 2026",
  registeredOffice: "Priyadarshini Nagar, NTR Marg, Nirmal (Adilabad), Nirmal, Adilabad-504106, Telangana, India",
  udyam: {
    number: "UDYAM-TS-01-0037940",
    category: "Micro enterprise (FY 2026–27)",
    registrationDate: "16 September 2026",
  },
  registeredActivities: [
    "62011 — Writing, modifying and testing of computer programs",
    "72100 — Research and experimental development on natural sciences and engineering",
    "62099 — Other information technology and computer service activities",
  ],
  email: "moonoriginblue@gmail.com",
  country: "India",
} as const;

export const mission =
  "To turn careful research into practical, dependable technology.";
export const vision =
  "An Indian company contributing original, well-engineered technology — developed in India, useful beyond it.";

export const aboutText = [
  "Navottara Technologies Private Limited is an Indian private limited company, incorporated in September 2026, that works where research meets product development. Its current work covers advanced audio hardware, AI and intelligent systems, multisensory XR and human–computer interfaces, and sustainable, applied technology. The company is at an early stage: its most developed work is at the research stage.",
  "Rather than building around a single product from day one, Navottara is organised around technology areas. This lets the company follow the problems worth solving, and lets successful work grow into dedicated products or technology verticals over time.",
];

export type AreaId = "audio" | "ai" | "xr" | "sustainable";
export type AreaStatus = "Exploring" | "Research focus" | "Under development";

export type Area = {
  id: AreaId;
  title: string;
  short: string;
  summary: string;
  description: string;
  focus: string[];
  status: AreaStatus;
};

export const areas: Area[] = [
  {
    id: "audio",
    title: "Advanced Audio / Earphone R&D",
    short: "Audio R&D",
    summary: "Affordable, high-performance personal audio hardware.",
    description:
      "Research into how good personal audio can be made more affordable: acoustic engineering, digital signal processing and audio electronics for USB-C devices, objective measurement, and designing hardware so that it can be manufactured and maintained at a reasonable cost.",
    focus: [
      "Acoustic engineering",
      "Digital signal processing",
      "USB-C audio electronics",
      "Acoustic measurement",
      "Design for manufacture",
    ],
    status: "Research focus",
  },
  {
    id: "ai",
    title: "AI & Intelligent Systems",
    short: "AI & Intelligent Systems",
    summary: "Applied machine learning built around specific, measurable problems.",
    description:
      "Exploring how machine learning, perception and decision-support methods can be applied to well-defined problems — with an emphasis on reliability, efficiency and systems that can run where they are needed, including on-device.",
    focus: [
      "Applied machine learning",
      "Signal and sensor data understanding",
      "Edge and on-device inference",
      "Decision-support tools",
    ],
    status: "Exploring",
  },
  {
    id: "xr",
    title: "Multisensory XR & Human–Computer Interfaces",
    short: "Multisensory XR",
    summary: "Interfaces that engage more than one sense, for learning, work and visualisation.",
    description:
      "Studying how immersive and multisensory interfaces — combining visual, audio and other sensory channels — can make complex information, spaces and skills easier to understand and use.",
    focus: [
      "Augmented and mixed reality",
      "Multisensory interaction",
      "Spatial audio and visualisation",
      "Human–computer interaction",
    ],
    status: "Exploring",
  },
  {
    id: "sustainable",
    title: "Sustainable & Applied Technology",
    short: "Sustainable & Applied",
    summary: "Practical, resource-efficient technology for everyday problems.",
    description:
      "Exploring practical applications of technology that reduce cost and resource use — longer-lasting and repairable hardware, efficient systems, and engineering approaches suited to local manufacturing.",
    focus: [
      "Resource-efficient design",
      "Durable and serviceable hardware",
      "Energy-aware systems",
      "Applied engineering",
    ],
    status: "Exploring",
  },
];

export const stages = [
  { id: "research", label: "Research", description: "Problem definition, literature and feasibility study, early experiments." },
  { id: "prototype", label: "Prototype", description: "A working proof-of-concept exists and is being tested internally." },
  { id: "development", label: "Development", description: "Engineering toward a robust, repeatable product or system." },
  { id: "validation", label: "Validation", description: "Structured testing with users, partners or in real conditions." },
  { id: "commercialization", label: "Commercialization", description: "Available, or being prepared for availability, to customers." },
] as const;

export type Project = {
  slug: string;
  name: string;
  summary: string;
  area: AreaId;
  stage: "research" | "prototype" | "development" | "validation" | "commercialization";
  problem: string;
  approach: string;
  technologies: string[];
  updated: string;
};

export const projects: Project[] = [
  {
    slug: "usb-c-audio-hardware",
    name: "Affordable USB-C Audio Hardware",
    summary: "Research into affordable, high-performance wired personal audio for USB-C devices.",
    area: "audio",
    stage: "research",
    problem:
      "Personal audio hardware with good, well-measured sound is often expensive, and much affordable hardware is difficult to evaluate objectively or to keep in service. As phones and laptops move to USB-C, there is room for audio hardware designed around that interface from the start.",
    approach:
      "A research-first process: reviewing the state of the art and the existing intellectual-property landscape, and planning objective measurement, before any prototype is built. The work spans acoustic engineering, digital signal processing and audio electronics, measurement methods and design for manufacture. Technical details are not published at this stage.",
    technologies: [
      "Acoustic engineering",
      "Digital signal processing",
      "USB-C audio electronics",
      "Acoustic measurement",
      "Design for manufacture",
    ],
    updated: "29 September 2026",
  },
];

export const researchSections = [
  {
    id: "rnd",
    title: "Research & development",
    description:
      "Structured investigation of technical problems: defining the question, reviewing prior work, and testing feasibility before committing to build.",
    emptyText: "R&D summaries will be published here as work reaches a disclosable point.",
  },
  {
    id: "prototypes",
    title: "Prototypes",
    description: "Working proofs-of-concept used to test whether an idea holds up outside of a document.",
    emptyText: "No prototypes are listed yet.",
  },
  {
    id: "experiments",
    title: "Experiments",
    description: "Smaller, time-boxed tests that answer a single technical question — including those that do not work out.",
    emptyText: "No experiments are listed yet.",
  },
  {
    id: "ip",
    title: "Patents & intellectual property",
    description:
      "Intellectual property is listed here only once it is on public record, with its official application or grant number.",
    emptyText: "No patents or patent applications are listed.",
  },
  {
    id: "publications",
    title: "Publications",
    description: "Papers, preprints and conference contributions, each linked to its public source.",
    emptyText: "No publications are listed yet.",
  },
  {
    id: "notes",
    title: "Technical notes",
    description: "Shorter write-ups on methods, findings and engineering decisions.",
    emptyText: "No technical notes are published yet.",
  },
  {
    id: "collaborations",
    title: "Collaborations",
    description:
      "Work with academic, research, industry and public-sector partners. Partners are named only with their agreement.",
    emptyText: "No collaborations are listed. Enquiries from potential research partners are welcome.",
  },
];

export const method = [
  {
    title: "Start from a defined problem",
    body: "Each line of work begins with a specific problem and the people who have it. The technology is chosen to fit the problem, not the other way round.",
  },
  {
    title: "Test ideas by building them",
    body: "Prototypes and time-boxed experiments are how ideas are checked against reality. Results that do not work out are recorded too — they shape what is tried next.",
  },
  {
    title: "Carry forward only what holds up",
    body: "Work moves from research to prototype to development only when the evidence supports it. Each public project states the stage it has actually reached.",
  },
  {
    title: "Build responsibly",
    body: "Safety, privacy, accessibility and regulation are considered from the start — particularly for anything related to health.",
  },
];

export const glance = [
  {
    q: "What is Navottara?",
    a: "Navottara Technologies Private Limited is an Indian technology R&D company, incorporated in September 2026, developing practical, affordable hardware and software.",
    to: "/about",
    label: "About",
  },
  {
    q: "What does it work on?",
    a: "Four technology areas: advanced audio hardware, AI and intelligent systems, multisensory XR and human–computer interfaces, and sustainable, applied technology.",
    to: "/technology",
    label: "Research areas",
  },
  {
    q: "What is being developed?",
    a: "Public projects are listed with their technology area and the stage they have actually reached. Most work is at an early research stage.",
    to: "/projects",
    label: "Projects",
  },
  {
    q: "How can I contact or verify the company?",
    a: "Enquiries go to the official company email. CIN, Udyam registration and registered office are on the Company information page.",
    to: "/company",
    label: "Company information",
  },
];

export const updates = [
  {
    title: "Affordable USB-C audio hardware research published as a project",
    date: "29 September 2026",
    category: "Company",
    summary:
      "A high-level description of the company's audio hardware research, currently at the research stage, is now listed under Projects.",
    to: "/projects/usb-c-audio-hardware",
  },
  {
    title: "Udyam (MSME) registration",
    date: "16 September 2026",
    category: "Company",
    summary:
      "Navottara Technologies Private Limited was registered under Udyam as a micro enterprise (registration no. UDYAM-TS-01-0037940).",
    to: "/company",
  },
  {
    title: "Company incorporated",
    date: "10 September 2026",
    category: "Company",
    summary:
      "Navottara Technologies Private Limited was incorporated in India under the Companies Act, 2013 (CIN U62011TS2026PTC222576).",
    to: "/company",
  },
];

export const collaborationWays = [
  {
    title: "Research collaboration",
    body: "Joint work with academic institutions, research labs and individual researchers on related technical problems.",
  },
  {
    title: "Incubation & acceleration",
    body: "Incubators and accelerator programmes supporting early-stage hardware and software R&D.",
  },
  {
    title: "Grants & funding",
    body: "Government, institutional and private funding programmes, and investors interested in early-stage technology development.",
  },
  {
    title: "Technical partnerships",
    body: "Engineering, testing, measurement and manufacturing partners.",
  },
];

export const enquiryTypes = [
  { title: "Research collaboration", body: "Academic institutions, labs and researchers working on related problems." },
  { title: "Grants, funding & incubation", body: "Programme managers, incubators and reviewers evaluating the company for support." },
  { title: "Investors", body: "Investment enquiries and requests for further information." },
  { title: "Technical partnerships", body: "Engineering, testing, measurement and manufacturing partners." },
];
