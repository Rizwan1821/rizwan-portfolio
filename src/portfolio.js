/* Personal portfolio content */

const settings = {
  isSplash: true,
};

const seo = {
  title: "Rizwan Abdul | Cybersecurity Portfolio",
  description:
    "Cybersecurity undergraduate focused on security operations, network security, digital forensics, packet analysis, and security investigation techniques.",
  og: {
    title: "Rizwan Abdul | Cybersecurity Portfolio",
    type: "website",
  },
};

const greeting = {
  title: "Rizwan Abdul",
  logo_name: "RizwanAbdul",
  nickname: "Cybersecurity Undergraduate",
  subTitle:
    "B.Tech CSE (Cyber Security), expected May 2027. Interested in defensive security, application security and secure software engineering. Open to technical internships. Explore my AI-assisted project portfolio and documented engineering exercises.",
  resumeLink: "/resume",
  portfolio_repository: "https://github.com/Rizwan1821",
  githubProfile: "https://github.com/Rizwan1821",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/Rizwan1821",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "Gmail",
    link: "mailto:rizwanabdul8227@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
];

const skills = {
  data: [
    {
      title: "Cybersecurity",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Network Security, Security Monitoring, Vulnerability Assessment, Incident Response Fundamentals",
        "⚡ Digital Forensics, Threat Analysis, Authentication & Access Control",
        "⚡ Security investigation techniques and forensic collection workflows",
      ],
      softwareSkills: [
        { skillName: "Wireshark", fontAwesomeClassname: "simple-icons:wireshark", style: { color: "#1679A7" } },
        { skillName: "Kali Linux", fontAwesomeClassname: "simple-icons:kalilinux", style: { color: "#557C94" } },
        { skillName: "Linux", fontAwesomeClassname: "simple-icons:linux", style: { color: "#FCC624" } },
        { skillName: "DCFLDD", fontAwesomeClassname: "simple-icons:linux", style: { color: "#555555" } },
        { skillName: "LiME", fontAwesomeClassname: "simple-icons:linux", style: { color: "#555555" } },
      ],
    },
    {
      title: "Networking & Systems",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ TCP/IP, HTTP, DNS, IP Addressing, Ports & Protocols, Packet Analysis",
        "⚡ Network Traffic Monitoring and client-server communication",
        "⚡ Linux, Kali Linux, Windows, Process Management, Memory Management, File Systems, CPU Scheduling",
      ],
      softwareSkills: [
        { skillName: "TCP/IP", fontAwesomeClassname: "simple-icons:internetexplorer", style: { color: "#1976D2" } },
        { skillName: "HTTP", fontAwesomeClassname: "simple-icons:googlechrome", style: { color: "#4285F4" } },
        { skillName: "DNS", fontAwesomeClassname: "simple-icons:cloudflare", style: { color: "#F38020" } },
        { skillName: "Linux", fontAwesomeClassname: "simple-icons:linux", style: { color: "#FCC624" } },
        { skillName: "Windows", fontAwesomeClassname: "simple-icons:windows", style: { color: "#0078D4" } },
      ],
    },
    {
      title: "Programming & Databases",
      fileName: "FullStackImg",
      skills: [
        "⚡ Python, Java, C, JavaScript, and SQL",
        "⚡ PostgreSQL, MySQL, DBMS, SQL Queries, and Database Design",
        "⚡ HTML, CSS, JavaScript, React, Node.js, FastAPI, and REST APIs",
      ],
      softwareSkills: [
        { skillName: "Python", fontAwesomeClassname: "ion-logo-python", style: { color: "#3776AB" } },
        { skillName: "Java", fontAwesomeClassname: "simple-icons:openjdk", style: { color: "#007396" } },
        { skillName: "C", fontAwesomeClassname: "simple-icons:c", style: { color: "#A8B9CC" } },
        { skillName: "JavaScript", fontAwesomeClassname: "simple-icons:javascript", style: { color: "#F7DF1E" } },
        { skillName: "SQL", fontAwesomeClassname: "simple-icons:postgresql", style: { color: "#336791" } },
        { skillName: "React", fontAwesomeClassname: "simple-icons:react", style: { color: "#61DAFB" } },
        { skillName: "Node.js", fontAwesomeClassname: "devicon-plain:nodejs-wordmark", style: { color: "#339933" } },
        { skillName: "FastAPI", fontAwesomeClassname: "simple-icons:fastapi", style: { color: "#009688" } },
      ],
    },
    {
      title: "Security Tools & Platforms",
      fileName: "DesignImg",
      skills: [
        "⚡ Wireshark, Kali Linux, VS Code, Postman, Git/GitHub, pgAdmin, and Termux",
        "⚡ Packet capture, network traffic inspection, memory acquisition, and disk imaging",
        "⚡ Evidence handling fundamentals, volatile data analysis, and security experimentation",
      ],
      softwareSkills: [
        { skillName: "VS Code", fontAwesomeClassname: "simple-icons:visualstudiocode", style: { color: "#007ACC" } },
        { skillName: "Postman", fontAwesomeClassname: "simple-icons:postman", style: { color: "#FF6C37" } },
        { skillName: "Git", fontAwesomeClassname: "simple-icons:git", style: { color: "#F05032" } },
        { skillName: "GitHub", fontAwesomeClassname: "simple-icons:github", style: { color: "#181717" } },
        { skillName: "PostgreSQL", fontAwesomeClassname: "simple-icons:postgresql", style: { color: "#336791" } },
      ],
    },
  ],
};

const competitiveSites = { competitiveSites: [] };

const degrees = {
  degrees: [
    {
      title: "Swarnandhra College of Engineering and Technology, Narsapur",
      subtitle: "B.Tech — Cybersecurity",
      logo_path: "education.svg",
      alt_name: "Swarnandhra College of Engineering and Technology",
      duration: "Expected Graduation: 2027",
      descriptions: [
        "⚡ Relevant Coursework: Computer Networks, Operating Systems, DBMS, Cybersecurity, Digital Forensics, Programming, Web Technologies.",
        "⚡ Cybersecurity-focused undergraduate with hands-on exposure to network traffic analysis, Linux environments, and forensic investigation techniques.",
      ],
      website_link: "",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Cyber Security",
      subtitle: "Project — Embrizon Technologies",
      logo_path: "education.svg",
      certificate_link: "",
      alt_name: "Cyber Security",
      color_code: "#26323899",
    },
    {
      title: "Integrating AI in Web & Application Development",
      subtitle: "Practical Workshop — Mentorly",
      logo_path: "education.svg",
      certificate_link: "",
      alt_name: "Mentorly Workshop",
      color_code: "#1565C099",
    },
    {
      title: "Cyber Security",
      subtitle: "Hands-on Workshop — Synthoquest Pvt. Limited",
      logo_path: "education.svg",
      certificate_link: "",
      alt_name: "Synthoquest Cyber Security Workshop",
      color_code: "#6A1B9A99",
    },
  ],
};

const experience = {
  title: "Experience & Security Practice",
  subtitle: "Internship and independent learning",
  description:
    "Hands-on cybersecurity work covering network traffic inspection, Linux and Kali Linux experimentation, digital forensics, RAM acquisition, disk imaging, and security investigation fundamentals.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Internship",
      experiences: [{ title: "Cyber Security Intern", company: "Synthoquest", company_url: "", logo_path: "education.svg", duration: "May–June 2026 (one month)", location: "India", description: "Completed a one-month cybersecurity internship.", color: "#1679A7" }],
    },
    {
      title: "Security Projects",
      experiences: [
        {
          title: "Network Traffic Analysis & Security Monitoring",
          company: "Independent Security Project",
          company_url: "",
          logo_path: "education.svg",
          duration: "Hands-on Project",
          location: "Cybersecurity Lab",
          description:
            "Captured and analyzed network packets using Wireshark. Inspected HTTP traffic, filtered packets using source and destination IP addresses, examined Apache and MySQL communication, and used packet-level analysis to understand protocols, ports, endpoints, and communication flows.",
          color: "#1679A7",
        },
        {
          title: "Digital Forensics & Memory Analysis",
          company: "Independent Security Project",
          company_url: "",
          logo_path: "education.svg",
          duration: "Hands-on Project",
          location: "Linux / Kali Linux",
          description:
            "Practiced volatile memory acquisition and disk imaging concepts using LiME and DCFLDD. Studied evidence integrity, forensic collection workflows, Linux-based forensic environments, and evidence collection and analysis fundamentals.",
          color: "#455A64",
        },
        {
          title: "UrbanSeva — Community Service Platform",
          company: "Web Development Project",
          company_url: "",
          logo_path: "education.svg",
          duration: "Project",
          location: "Web / Backend",
          description:
            "Designed a web platform connecting users with local service providers. Developed backend functionality for profile management and administrative operations, with server-side logic, data handling, API-based communication, and access-control considerations.",
          color: "#2E7D32",
        },
      ],
    },
  ],
};

const projectsHeader = {
  "title": "Security engineering projects",
  "description": "Four featured cybersecurity projects and eight additional independent prototypes. AI-assisted development; repository verification records are linked separately from personal hands-on testing.",
  "avatar_image_path": "projects_image.svg"
};

const projects = {
  "data": [
    {
      "id": "firehothram",
      "name": "FireHothram — Ember Trap",
      "description": "Defensive monitoring and incident investigation with sensor events, rule-based correlation, administrator-approved response and signed evidence snapshots.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/firehothram",
      "evidenceUrl": "https://github.com/Rizwan1821/firehothram/blob/main/docs/VERIFICATION.md",
      "limitation": "Prototype for authorized local security operations; not an enterprise SIEM.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "Flask",
          "iconifyClass": "simple-icons:flask"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    },
    {
      "id": "rz-guard",
      "name": "RZ Guard",
      "description": "Static source analysis of Python and selected JavaScript/TypeScript patterns, with revision comparisons, coverage gaps and SARIF exports.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/rz-guard",
      "evidenceUrl": "https://github.com/Rizwan1821/rz-guard/blob/main/docs/testing.md",
      "limitation": "Focused syntactic checks; findings require human review.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "JavaScript",
          "iconifyClass": "simple-icons:javascript"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    },
    {
      "id": "TraceLock",
      "name": "TraceLock",
      "description": "Authentication log investigation with sliding-window detection, source digests and verifiable evidence journals.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/TraceLock",
      "evidenceUrl": "https://github.com/Rizwan1821/TraceLock/blob/main/LEARNING.md",
      "limitation": "Heuristic findings are investigation leads, not proof of compromise.",
      "languages": [
        {
          "name": "Java",
          "iconifyClass": "simple-icons:openjdk"
        },
        {
          "name": "Maven",
          "iconifyClass": "simple-icons:apachemaven"
        }
      ]
    },
    {
      "id": "riz-campus",
      "name": "R1 Arena",
      "description": "Defensive training range with randomized synthetic investigations, short-lived Docker labs and instructor progress tracking.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/riz-campus",
      "evidenceUrl": "https://github.com/Rizwan1821/riz-campus/blob/main/docs/testing.md",
      "limitation": "Controlled exercises, not a general-purpose penetration testing range.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "Docker",
          "iconifyClass": "simple-icons:docker"
        },
        {
          "name": "Linux",
          "iconifyClass": "simple-icons:linux"
        }
      ]
    },
    {
      "id": "riz-network",
      "name": "RIZ Network",
      "description": "Local TCP service reachability checks and encrypted backup verification.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/riz-network",
      "evidenceUrl": "https://github.com/Rizwan1821/riz-network/blob/main/docs/testing.md",
      "limitation": "Reachability does not establish application health.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        },
        {
          "name": "Linux",
          "iconifyClass": "simple-icons:linux"
        }
      ]
    },
    {
      "id": "riz-vault",
      "name": "RIZ Vault",
      "description": "Encrypted local document storage, source-line search and time-limited redacted excerpt sharing.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/riz-vault",
      "evidenceUrl": "https://github.com/Rizwan1821/riz-vault/blob/main/docs/testing.md",
      "limitation": "Redactions require manual review.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    },
    {
      "id": "rz404",
      "name": "RZ404",
      "description": "Privacy ledger for owner-supplied profile excerpts and exposure indicator changes.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/rz404",
      "evidenceUrl": "https://github.com/Rizwan1821/rz404/blob/main/docs/testing.md",
      "limitation": "Not an internet-wide scanner.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    },
    {
      "id": "r1-shield",
      "name": "R1 Shield",
      "description": "Multilingual scam-indicator review with optional local screenshot OCR.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/r1-shield",
      "evidenceUrl": "https://github.com/Rizwan1821/r1-shield/blob/main/docs/testing.md",
      "limitation": "Rule-based warnings, not definitive fraud judgments.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "JavaScript",
          "iconifyClass": "simple-icons:javascript"
        }
      ]
    },
    {
      "id": "rz-verify",
      "name": "RZ Verify",
      "description": "Evidence dossiers for job and internship claims and conflicting observations.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/rz-verify",
      "evidenceUrl": "https://github.com/Rizwan1821/rz-verify/blob/main/docs/testing.md",
      "limitation": "Does not certify employers or recruiters.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    },
    {
      "id": "r1-access",
      "name": "R1 Access",
      "description": "HTML accessibility checks and revision comparison with manual review records.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/r1-access",
      "evidenceUrl": "https://github.com/Rizwan1821/r1-access/blob/main/docs/testing.md",
      "limitation": "Not accessibility certification.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "HTML",
          "iconifyClass": "simple-icons:html5"
        }
      ]
    },
    {
      "id": "r1-box",
      "name": "R1 Box",
      "description": "Delivery handover simulation with single-use pickup passes and role boundaries.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/r1-box",
      "evidenceUrl": "https://github.com/Rizwan1821/r1-box/blob/main/docs/testing.md",
      "limitation": "Software simulation without physical locker control.",
      "languages": [
        {
          "name": "Node.js",
          "iconifyClass": "devicon-plain:nodejs-wordmark"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    },
    {
      "id": "ra1-civic",
      "name": "RA1 Civic",
      "description": "Local issue reporting with geographic duplicate review and moderation.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/ra1-civic",
      "evidenceUrl": "https://github.com/Rizwan1821/ra1-civic/blob/main/docs/testing.md",
      "limitation": "No municipal integration.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ]
    }
  ]
};

const publicationsHeader = {
  title: "Publications",
  description: "No publications listed on the current resume.",
  avatar_image_path: "projects_image.svg",
};

const publications = { data: [] };

const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "r1-logo.svg",
    description:
      "Open to opportunities related to Security Operations, Security Analysis, Network Security, Threat Detection, Incident Response, Digital Forensics, Vulnerability Assessment, Cloud Security, and Application Security.",
  },
  blogSection: {
    title: "GitHub",
    subtitle: "Explore my code and projects on GitHub.",
    link: "https://github.com/Rizwan1821",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Availability",
    subtitle: "Open to cybersecurity opportunities",
    locality: "",
    country: "",
    region: "",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
    location_map_link: "",
  },
  phoneSection: {
    title: "Phone",
    subtitle: "6301238079",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  projects,
  publicationsHeader,
  publications,
  contactPageData,
};
