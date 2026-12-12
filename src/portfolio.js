/* Personal portfolio content */

const settings = {
  isSplash: false,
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
    "B.Tech CSE (Cyber Security), expected 2027. Interested in defensive security, application security and secure software engineering. Open to technical internships. Explore my AI-assisted project portfolio and documented engineering exercises.",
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
  subtitle: "Internships and independent learning",
  description:
    "Hands-on cybersecurity work covering network traffic inspection, Linux and Kali Linux experimentation, digital forensics, RAM acquisition, disk imaging, and security investigation fundamentals.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Internships",
      experiences: [
        {
          title: "Cybersecurity Intern",
          company: "Synthoquest Private Limited",
          logo_path: "education.svg",
          duration: "18 May – 3 July 2026",
          description: "Studied network security, threat analysis and incident response in a programme run with APSCHE.",
        },
        {
          title: "Cybersecurity Intern",
          company: "Datavalley India Pvt. Ltd.",
          logo_path: "education.svg",
          duration: "5 May – 27 June 2026",
          location: "Online",
          description: "Completed a short-term cybersecurity internship in collaboration with APSCHE.",
        },
        {
          title: "Cloud Computing Intern",
          company: "Micro Information Technology Services",
          logo_path: "education.svg",
          duration: "One month in 2025",
          description: "Completed the cloud computing internship programme. The certificate was issued on 1 June 2025.",
        },
      ],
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
  "description": "Explore the implementation, test notes and screenshots for each project. Development was AI-assisted. The linked checks document automated testing.",
  "avatar_image_path": "projects_image.svg"
};

const projects = {
  "data": [
    {
      "id": "firehothram",
      "name": "FireHothram — Ember Trap",
      "description": "CHINNU links defensive sensor events to incident review. Administrative decisions and their audit entries share one database transaction.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/firehothram",
      "evidenceUrl": "https://github.com/Rizwan1821/firehothram/blob/69f7830a7b6738f3e32d0d0c4914bd665bb61583/docs/VERIFICATION.md",
      "limitation": "Signed audit records cover new events. Older events have no retroactive signature.",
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
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/firehothram/blob/69f7830a7b6738f3e32d0d0c4914bd665bb61583/docs/images/chinnu-response.png",
      "changeUrl": "https://github.com/Rizwan1821/firehothram/pull/1"
    },
    {
      "id": "TraceLock",
      "name": "TraceLock",
      "description": "TraceLock processes authentication logs in time windows and records a source digest so an investigator can verify the resulting journal.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/TraceLock",
      "evidenceUrl": "https://github.com/Rizwan1821/TraceLock/blob/036b508c4c42b050efdc9bb4dab02e6b4e792b14/LEARNING.md",
      "limitation": "A reviewer needs a trusted reference digest to detect replacement of the entire journal.",
      "languages": [
        {
          "name": "Java",
          "iconifyClass": "simple-icons:openjdk"
        },
        {
          "name": "Maven",
          "iconifyClass": "simple-icons:apachemaven"
        }
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/TraceLock/blob/036b508c4c42b050efdc9bb4dab02e6b4e792b14/docs/images/triage-run.png",
      "changeUrl": "https://github.com/Rizwan1821/TraceLock/pull/3"
    },
    {
      "id": "rz-guard",
      "name": "RZ Guard",
      "description": "RZ Guard compares source revisions, flags gaps in scan coverage and exports review findings. An interrupted scan returns an error and leaves history untouched.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/rz-guard",
      "evidenceUrl": "https://github.com/Rizwan1821/rz-guard/blob/3da3a172812502f28dc01fac6f3e9cb53157666f/docs/testing.md",
      "limitation": "Static rules can miss issues. Each finding needs review.",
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
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/rz-guard/blob/3da3a172812502f28dc01fac6f3e9cb53157666f/screenshots/review-desk.png",
      "changeUrl": "https://github.com/Rizwan1821/rz-guard/pull/2"
    },
    {
      "id": "riz-campus",
      "name": "R1 Arena",
      "description": "R1 Arena runs short defensive exercises in isolated Docker sessions. A failed cleanup keeps its slot reserved until the service reconciles the container state.",
      "featured": true,
      "url": "https://github.com/Rizwan1821/riz-campus",
      "evidenceUrl": "https://github.com/Rizwan1821/riz-campus/blob/e03c1415b6a04a366d44d8bc85109eddb11e605f/docs/testing.md",
      "limitation": "Exercises use synthetic evidence and require Docker.",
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
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/riz-campus/blob/e03c1415b6a04a366d44d8bc85109eddb11e605f/screenshots/session.png",
      "changeUrl": "https://github.com/Rizwan1821/riz-campus/pull/1"
    },
    {
      "id": "riz-network",
      "name": "RIZ Network",
      "description": "RIZ Network serves private sites with Nginx and isolated application containers. It checks health before switching traffic and keeps the previous release for rollback.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/riz-network",
      "evidenceUrl": "https://github.com/Rizwan1821/riz-network/blob/293bd7db188e5be88cf0d350a286496e93ac297e/docs/testing.md",
      "limitation": "Live Tailscale and Headscale connectivity still needs validation.",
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
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/riz-network/blob/293bd7db188e5be88cf0d350a286496e93ac297e/screenshots/probe-cli.png",
      "changeUrl": "https://github.com/Rizwan1821/riz-network/pull/6"
    },
    {
      "id": "riz-vault",
      "name": "RIZ Vault",
      "description": "RIZ Vault encrypts local documents. Recovery verifies an authenticated inventory before restoring files to a separate vault.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/riz-vault",
      "evidenceUrl": "https://github.com/Rizwan1821/riz-vault/blob/43e4e28f2cc2857b4f8f9a35892539a1d4e84aee/docs/testing.md",
      "limitation": "Rotation preserves earlier copies. Review redactions before sharing.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/riz-vault/blob/43e4e28f2cc2857b4f8f9a35892539a1d4e84aee/screenshots/desktop.png",
      "changeUrl": "https://github.com/Rizwan1821/riz-vault/pull/1"
    },
    {
      "id": "rz404",
      "name": "RZ404",
      "description": "RZ404 compares owner-supplied records over time. A retention preview shows which records qualify for cleanup before any deletion.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/rz404",
      "evidenceUrl": "https://github.com/Rizwan1821/rz404/blob/4ae8d2baf36142155f07bc683ce487a4abc16c21/docs/testing.md",
      "limitation": "The ledger covers material the owner provides.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/rz404/blob/4ae8d2baf36142155f07bc683ce487a4abc16c21/screenshots/ledger.png",
      "changeUrl": "https://github.com/Rizwan1821/rz404/pull/2"
    },
    {
      "id": "r1-shield",
      "name": "R1 Shield",
      "description": "R1 Shield explains suspicious wording and URL patterns in English, Telugu and Hindi. Optional screenshot recognition runs locally.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/r1-shield",
      "evidenceUrl": "https://github.com/Rizwan1821/r1-shield/blob/d769bae59d689c952765652c5559ddb7c4af3eec/docs/testing.md",
      "limitation": "The 36-message synthetic evaluation missed three positive cases and flagged three negative cases.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "JavaScript",
          "iconifyClass": "simple-icons:javascript"
        }
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/r1-shield/blob/d769bae59d689c952765652c5559ddb7c4af3eec/screenshots/telugu-review.png",
      "changeUrl": "https://github.com/Rizwan1821/r1-shield/pull/2"
    },
    {
      "id": "rz-verify",
      "name": "RZ Verify",
      "description": "RZ Verify keeps dated evidence for hiring claims, including corrections and disagreements. Reviewers can compare a case against a saved fingerprint.",
      "featured": false,
      "url": "https://github.com/Rizwan1821/rz-verify",
      "evidenceUrl": "https://github.com/Rizwan1821/rz-verify/blob/1e3d613eefec3af8b8020b67df130d0eea945783/docs/testing.md",
      "limitation": "A matching fingerprint cannot establish recruiter identity.",
      "languages": [
        {
          "name": "Python",
          "iconifyClass": "ion-logo-python"
        },
        {
          "name": "SQLite",
          "iconifyClass": "simple-icons:sqlite"
        }
      ],
      "screenshotUrl": "https://github.com/Rizwan1821/rz-verify/blob/1e3d613eefec3af8b8020b67df130d0eea945783/screenshots/dossier.png",
      "changeUrl": "https://github.com/Rizwan1821/rz-verify/pull/2"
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
