import portraitAsset from '@/assets/mutaganda-elysee-portrait.jpg.asset.json';
import cvAsset from '@/assets/mutaganda-elysee-cv.pdf.asset.json';

export const profile = {
  name: "Mutaganda Elysee",
  title: "Software Developer & Solutions Consultant",
  location: "Kigali, Rwanda",
  github: "https://github.com/M-Elysee",
  linkedin: "https://www.linkedin.com/in/mutagandaelysee",
  email: "mutagandaelysee2@gmail.com",
  cvUrl: cvAsset.url,
  photoUrl: portraitAsset.url,
  availability: "Let’s discuss your next project",
};
export const navigation = [
  ["Home", "home"],
  ["Services", "services"],
  ["Projects", "projects"],
  ["How I Work", "process"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;
export const services = [
  {
    title: "Dynamics 365 & CRM Solutions",
    short: "Customer relationships. Connected.",
    description:
      "Implement, customize, and extend Microsoft Dynamics 365 to improve customer management and give you a clearer view of your business.",
    icon: "crm",
    capabilities: [
      "Customer Engagement implementation",
      "CRM forms, views, tables, and business rules",
      "C# plugins and JavaScript customization",
      "Dataverse development and CRM integrations",
      "Solution deployment, optimization, and maintenance",
    ],
  },
  {
    title: "Power Platform Development",
    short: "Less repetition. More possibility.",
    description:
      "Turn everyday processes into intuitive business applications and automated workflows with Microsoft Power Platform.",
    icon: "power",
    capabilities: [
      "Canvas and Model-Driven Power Apps",
      "Power Automate workflows",
      "Microsoft Dataverse",
      "Approval and notification workflows",
      "Business process automation and integration",
    ],
  },
  {
    title: "Custom Software Development",
    short: "Built around your business.",
    description:
      "Purpose-built software for the challenges an off-the-shelf application can’t solve. From business logic to complete applications.",
    icon: "code",
    capabilities: [
      "Custom business applications",
      "C#/.NET and Python backend development",
      "REST API development",
      "Database design and development",
      "Tailored application business logic",
    ],
  },
  {
    title: "System Integration & Automation",
    short: "Your systems, working together.",
    description:
      "Connect applications, synchronize information, and automate the manual work that slows your business down.",
    icon: "integration",
    capabilities: [
      "REST API and Dataverse integrations",
      "Application-to-application connectivity",
      "Data exchange and synchronization",
      "Automated notifications and workflows",
      "Integration troubleshooting",
    ],
  },
  {
    title: "Technical Consulting",
    short: "Clarity for your next technical move.",
    description:
      "Understand your technical challenges, assess existing applications, and find practical ways to make your technology work better.",
    icon: "consulting",
    capabilities: [
      "Technical requirements analysis",
      "Existing application assessment",
      "Debugging and performance improvement",
      "Root cause analysis",
      "Application maintenance and continuous improvement",
    ],
  },
];
export const projects = [
  {
    id: "shell",
    title: "Simple Shell",
    category: "SYSTEMS PROGRAMMING",
    tags: ["C", "UNIX", "Process management"],
    repo: "https://github.com/M-Elysee/simple_shell",
    description:
      "A UNIX command-line interpreter exploring command parsing, process execution, environment management, and built-in commands.",
    details:
      "Developed as part of software engineering training, this project explores what happens between entering a command and running a process. It demonstrates systems-level problem solving and programming fundamentals.",
    concepts: [
      "Command parsing and input handling",
      "Process creation and execution",
      "Environment variables and built-in commands",
      "Memory management and error handling",
    ],
  },
  {
    id: "lowlevel",
    title: "Low-Level Programming",
    category: "SOFTWARE ENGINEERING FUNDAMENTALS",
    tags: ["C", "Data structures", "Memory"],
    repo: "https://github.com/M-Elysee/alx-low_level_programming",
    description:
      "A hands-on collection of C implementations, from pointers and memory management to data structures and algorithms.",
    details:
      "Educational exercises and implementations covering fundamental software engineering concepts. This repository is a training collection, not a completed client application.",
    concepts: [
      "Pointers, arrays, strings, and dynamic allocation",
      "Linked lists and hash tables",
      "File input/output and function pointers",
      "Dynamic libraries and search algorithms",
    ],
  },
  {
    id: "devops",
    title: "Systems Engineering & DevOps",
    category: "INFRASTRUCTURE & AUTOMATION",
    tags: ["Linux", "Bash", "Networking"],
    repo: "https://github.com/M-Elysee/alx-system_engineering-devops",
    description:
      "Exploring the systems behind the software: Linux, scripting, networking, web infrastructure, and debugging.",
    details:
      "A collection of hands-on educational exercises in Linux system administration and web infrastructure. These foundations support a broader understanding of reliable applications.",
    concepts: [
      "Linux shell, permissions, processes, and signals",
      "Shell scripting and networking",
      "SSH, web servers, MySQL, and APIs",
      "HTTPS, firewalls, load balancing, and monitoring",
    ],
  },
];
export const steps = [
  [
    "Discovery & requirements",
    "Understand your business, the challenges you face, and the outcomes you want to achieve.",
  ],
  [
    "Solution design",
    "Choose appropriate technologies and plan a scalable, maintainable solution around your needs.",
  ],
  [
    "Development & implementation",
    "Build applications, configure systems, and connect the pieces into a working solution.",
  ],
  [
    "Testing & deployment",
    "Validate functionality, resolve issues, and prepare your solution for its intended environment.",
  ],
  [
    "Support & improvement",
    "Maintain, troubleshoot, and improve your solution as your business evolves.",
  ],
];
export const skills = [
  [
    "Microsoft technologies",
    [
      "Dynamics 365 CE",
      "Dynamics 365 Sales",
      "Customer Service",
      "Power Apps",
      "Power Automate",
      "Dataverse",
    ],
  ],
  [
    "Programming & development",
    ["C#", ".NET", "JavaScript", "TypeScript", "Python", "C", "HTML & CSS", "REST APIs"],
  ],
  [
    "Databases & integration",
    ["SQL Server", "Dataverse", "FetchXML", "REST API Integration", "MySQL", "Data Integration"],
  ],
  [
    "Systems & infrastructure",
    ["Linux", "Shell scripting", "Networking", "Web infrastructure", "SSH", "System debugging"],
  ],
  [
    "Development tools",
    [
      "Visual Studio",
      "VS Code",
      "Git & GitHub",
      "Postman",
      "XrmToolBox",
      "Plugin Registration Tool",
    ],
  ],
  [
    "Engineering practices",
    [
      "Application Development",
      "CRM Customization",
      "Process Automation",
      "Solution Deployment",
      "Root Cause Analysis",
    ],
  ],
] as const;
export const experience = [
  {
    title: "Technical Support Engineer",
    subtitle: "Enterprise applications & technical problem-solving",
    items: [
      "Supported global customers using Dynamics 365 Customer Engagement.",
      "Investigated production issues, C# plugins, JavaScript customizations, Power Automate, and Dataverse.",
      "Documented root causes and coordinated complex issues with Microsoft Engineering.",
    ],
  },
  {
    title: "Deputy Technical Lead",
    subtitle: "Engineering mentorship & escalation management",
    items: [
      "Led and supported eight Dynamics 365 support engineers.",
      "Mentored engineers, reviewed cases, and served as a primary technical escalation point.",
      "Improved troubleshooting, knowledge sharing, backlog management, and service-level compliance.",
    ],
  },
  {
    title: "Acting Technical Lead",
    subtitle: "Technical coordination & engineering leadership",
    items: [
      "Managed high-severity escalations and bridged technical and business teams.",
      "Served as an escalation point for Microsoft production engineering.",
      "Guided a newly established West Africa team through onboarding and operational transition.",
    ],
  },
];
export const inquiryServices = [
  "Dynamics 365 Implementation",
  "Dynamics 365 Customization",
  "Power Apps Development",
  "Power Automate & Workflow Automation",
  "Custom Software Development",
  "System Integration",
  "Technical Consulting",
  "Other",
];
export type Inquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  description: string;
  budget: string;
  website: string;
};
export function prepareInquiry(
  inquiry: Inquiry,
  email: string,
): { error: string } | { href: string } {
  if (inquiry.website) return { error: "Unable to prepare this inquiry." };
  if (
    !inquiry.name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) ||
    !inquiry.service ||
    !inquiry.description.trim()
  )
    return { error: "Please complete your name, a valid email, service, and project description." };
  if (!email)
    return {
      error:
        "Email contact is not configured yet. Please connect with me on LinkedIn to discuss your project.",
    };
  const body = `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nCompany: ${inquiry.company || "Not specified"}\nService: ${inquiry.service}\nBudget: ${inquiry.budget || "Not specified"}\n\n${inquiry.description}`;
  return {
    href: `mailto:${email}?subject=${encodeURIComponent(`Project inquiry: ${inquiry.service}`)}&body=${encodeURIComponent(body)}`,
  };
}
