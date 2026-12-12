import {
  FiBarChart2,
  FiBriefcase,
  FiCalendar,
  FiClipboard,
  FiDatabase,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiUsers,
  FiSettings,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";
import type { IconType } from "react-icons";

export const site = {
  name: "Prashanthi Boddupally",
  role: "Project Coordinator & Consultation Specialist",
  bio: "Project Coordinator and operations professional with 7+ years of experience supporting workforce planning, stakeholder management, scheduling, reporting, resource allocation and HR administration across UK, European and Irish environments.",
  email: "prashanthiboddupally.1996@gmail.com",
  phone: "+353 899869757",
  location: "Dublin, Ireland",
  cvUrl: "/cv.pdf",
  formspreeEndpoint: "",
};

export const about = {
  paragraphs: [
    "I am a highly motivated and results-driven professional with strong technical, analytical and organisational skills. I combine enthusiasm and perseverance with a structured approach to delivering complex projects in fast-paced environments.",
    "I have experience managing competing priorities, coordinating consultation and stakeholder activities, maintaining accurate workforce and operational records, resolving scheduling challenges and supporting business objectives through proactive planning and communication. I hold an MBA in International Business Management from Griffith College Dublin.",
  ],
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "Voltedge Management",
    role: "Project Coordinator & Consultation Scheduler",
    location: "Blackrock, Dublin",
    period: "August 2026 – Present",
    highlights: [
      "Supporting a confidential employee consultation, restructuring and workforce rationalisation programme across Ireland and the UK.",
      "Coordinating consultation activities and stakeholder engagement involving 150+ employees.",
      "Providing end-to-end project coordination, PMO support, consultation scheduling and HR project administration.",
      "Maintaining confidential employee data, HR trackers and project documentation in line with GDPR.",
      "Tracking employee queries, actions and outcomes and preparing dashboards, status reports and management updates.",
    ],
  },
  {
    company: "Sweeney's Centra",
    role: "Senior Customer Service Associate - Fresh Food",
    location: "Dublin",
    period: "Nov 2024 – July 2026",
    highlights: [
      "Managed inventory checks and supported stock accuracy in a fast-paced retail environment.",
      "Supported stock rotation, replenishment and product availability.",
      "Delivered excellent customer service and professionally resolved customer queries.",
      "Onboarded and trained staff on procedures and compliance standards.",
    ],
  },
  {
    company: "SCUBE Dimensions",
    role: "Lead Resource Coordinator & Operations Specialist",
    location: "London, UK | Remote",
    period: "Jan 2023 – Jan 2025",
    highlights: [
      "Coordinated stakeholder requests across UK and European operations while balancing competing priorities.",
      "Managed scheduling, allocation and workflow coordination.",
      "Maintained accurate workforce, compliance and operational records.",
      "Produced workforce reports and insights to support management decisions.",
    ],
  },
  {
    company: "Skilliantech Pvt. Ltd",
    role: "Resource Coordination Specialist",
    location: "Birmingham, UK | Remote",
    period: "Feb 2021 – Jan 2023",
    highlights: [
      "Managed operational databases, workforce records and reporting documentation.",
      "Supported invoice, payroll, timesheet and documentation processes.",
      "Worked closely with internal teams, contractors and stakeholders.",
      "Utilised Microsoft Office to analyse information and produce reports.",
    ],
  },
  {
    company: "Infinity Quest Pvt. Ltd",
    role: "Resource Coordination Consultant",
    location: "West Midlands, UK | Remote",
    period: "Jul 2020 – Feb 2021",
    highlights: [
      "Coordinated multiple client requests while ensuring timely delivery against priorities.",
      "Managed scheduling, stakeholder communication and workflow coordination.",
      "Analysed requirements and matched available resources to client needs.",
      "Maintained tracking systems and operational documentation.",
    ],
  },
  {
    company: "Winborough Technologies Pvt. Ltd",
    role: "IT Resourcing Consultant",
    location: "Surrey, UK | Remote",
    period: "Sep 2018 – July 2020",
    highlights: [
      "Managed full life-cycle recruitment strategies, screening, interviewing and candidate negotiation.",
      "Handled 6–8 requirements monthly with an 80% qualified profile submission rate.",
      "Managed job postings, head-hunting, reference checks and pre-engagement processes.",
      "Maintained recruitment databases and candidate pools for IT requirements.",
    ],
  },
];

export const education = [
  {
    degree: "MBA in International Business Management",
    institution: "Griffith College Dublin",
    location: "Dublin, Ireland",
    period: "2025 · 63%",
  },
  {
    degree: "B.Tech",
    institution: "Brilliant Institute of Engineering and Technology",
    location: "Hyderabad, India",
    period: "2018 · 68%",
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  period: string;
  github?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
];

export type Skill = { name: string; Icon: IconType };

export const skills: Skill[] = [
  { name: "Resource planning", Icon: FiCalendar },
  { name: "Allocation", Icon: FiLayers },
  { name: "Stakeholders", Icon: FiUsers },
  { name: "Consultation", Icon: FiClipboard },
  { name: "Reporting", Icon: FiBarChart2 },
  { name: "HR administration", Icon: FiBriefcase },
  { name: "Data analysis", Icon: FiDatabase },
  { name: "Process improvement", Icon: FiTrendingUp },
  { name: "PMO coordination", Icon: FiSettings },
  { name: "GDPR", Icon: FiShield },
];

export const skillAreas = [
  { name: "Workforce planning", details: "Resource allocation, scheduling, capacity planning and operational coordination" },
  { name: "Project & PMO", details: "Consultation scheduling, RAID tracking, status reporting and programme administration" },
  { name: "Stakeholder management", details: "Employee, manager, HR, consultant and senior stakeholder engagement" },
  { name: "Operations", details: "Workflow improvement, issue resolution, documentation and accurate record keeping" },
  { name: "Compliance", details: "GDPR, confidential employee data and UK & EU employment legislation awareness" },
  { name: "Tools", details: "Microsoft Office, Microsoft Teams, Excel, Workday HCM and HRIS / ATS systems" },
];

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/prashanthi-b-474141179/", Icon: FiLinkedin },
  { name: "Email", href: `mailto:${site.email}`, Icon: FiMail },
];

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
