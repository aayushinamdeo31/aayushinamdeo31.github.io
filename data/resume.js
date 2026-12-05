export const PROFILE = {
  name: "Aayushi Namdeo",
  title: "Software Development Engineer II",
  company: "Amazon Development Center India",
  location: "Bangalore, India",
  email: "aayushi.namdeo.3112@gmail.com",
  github: "https://github.com/aayushinamdeo31",
  githubHandle: "aayushinamdeo31",
  linkedin: "https://www.linkedin.com/in/aayushi-namdeo-b17a74149/"
};

export const EXPERIENCE = [
  {
    id: "amazon",
    company: "Amazon Development Center India",
    role: "Software Development Engineer II",
    period: "June 2021 – Present",
    location: "Bangalore, India",
    streams: [
      {
        id: "substitution-eval",
        title: "Substitution Model Aggregation Service",
        articleSlug: "multi-agent-llm-judge-annotation",
        skills: [
          "Python",
          "Java",
          "Bedrock",
          "S3",
          "Airflow",
          "Microservices",
          "Distributed Systems"
        ],
        bullets: [
          "Designed a pluggable, zero-code, open-source model architecture for an end-to-end product-substitution quality evaluation system, orchestrated with Apache Airflow.",
          "Built an independent LLM judge using Anthropic Claude on Amazon Bedrock batch inference; LLM-vs-human alignment evaluation (81.2% accuracy) validated the judge's reranking as reliable and unbiased.",
          "Integrated and benchmarked 9 open-source models (MiniLM L6/L12 [62.9% accuracy], BGE rerankers) against 10 internal upstream substitution models; the winning model powers multiple Detail Page substitution widgets and product re-rankings.",
          "Own the customer-experience (CX) dashboard and ongoing operations (deploys, weekly runs, troubleshooting); authored the team SOP and architecture and design documentation.",
          "Built a multi-agent framework for data annotation where specialized annotator agents and judge agents label data at scale: annotated 15,000 pairs in 2 days vs 12 weeks for a four-person team and cut annotation cost by ~99% ($900 vs $200,000 annually)."
        ]
      },
      {
        id: "ml-pipeline-builder",
        title: "ML Pipeline Builder Platform",
        articleSlug: "ml-pipeline-builder-and-mcp",
        skills: [
          "React",
          "TypeScript",
          "Python",
          "AWS CloudFormation",
          "CDK",
          "SageMaker",
          "Glue",
          "Lambda",
          "S3",
          "Airflow"
        ],
        bullets: [
          "Built a visual, drag-and-drop platform that generates production-ready AWS CloudFormation stacks and Airflow DAGs (SageMaker inference, Glue, S3, Lambda, CloudWatch monitoring, IAM roles and policies, retries) from a UI-defined pipeline topology; one code review deploys everything.",
          "Reduced pipeline setup from 8–16 weeks to 1–2 days and pipeline replication from one week to one day (7x); launched 10+ internal and 4+ external model pipelines.",
          "Built an MCP server from scratch so AI assistants such as Kiro and Claude can create pipelines from natural-language prompts."
        ]
      },
      {
        id: "retail-detail-page",
        title: "Customer-Facing Retail Systems (Amazon Detail Page)",
        articleSlug: "detail-page-personalization-prime-day",
        skills: [
          "Java",
          "Spring Boot",
          "REST APIs",
          "Microservices",
          "Distributed Systems",
          "DynamoDB",
          "PostgreSQL",
          "JavaScript",
          "TypeScript"
        ],
        bullets: [
          "Delivered 10+ experimentation launches across 24+ global marketplaces by building backend services, feature-flag integrations, and a subscription/order-history data system supporting customer-engagement initiatives.",
          "Led end-to-end CX experiments on Amazon Detail Page widgets, increasing CTR and conversion by 25%+ annually.",
          "Designed a signal-driven page-rendering framework with a tailoring layer that personalizes the Detail Page by product, customer, and request context using behavioral and purchase-history signals.",
          "Owned peak-event readiness (Amazon Prime Day) for the team for 3+ years across multiple regions and locales: ran resiliency checks to validate graceful degradation coordinating with multiple partner teams."
        ]
      }
    ]
  },
  {
    id: "security-brigade",
    company: "Security Brigade",
    role: "Python Developer",
    period: "Oct 2020 – June 2021",
    location: "Remote",
    streams: [
      {
        id: "security-automation",
        title: "Network Security & Vulnerability Monitoring Automation",
        articleSlug: "security-automation-python-tooling",
        skills: ["Python", "Operating Systems", "REST APIs"],
        bullets: [
          "Engineered custom automation Python libraries, frameworks, and web scraping tools to monitor vulnerabilities and strengthen overall network security.",
          "Leveraged Requests, BeautifulSoup, Scrapy, and Scapy to streamline security workflows, automate data collection, and continuously enhance script performance."
        ]
      }
    ]
  }
];

export const SKILL_GROUPS = [
  {
    group: "Languages",
    items: ["Java", "Python", "TypeScript", "JavaScript", "C++", "C"]
  },
  {
    group: "Backend & APIs",
    items: ["Spring Boot", "REST APIs", "Microservices", "Distributed Systems", "Airflow"]
  },
  {
    group: "Frontend",
    items: ["React", "TypeScript", "JavaScript"]
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "DynamoDB"]
  },
  {
    group: "Cloud & Infrastructure",
    items: [
      "Lambda",
      "Glue",
      "S3",
      "SageMaker",
      "Bedrock",
      "AWS CloudFormation",
      "CDK",
      "Docker"
    ]
  },
  {
    group: "CS Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Design",
      "DBMS",
      "Operating Systems"
    ]
  }
];

export const PROJECTS = [
  {
    name: "kitty-come-home",
    displayName: "Kitty Come Home",
    featured: true,
    language: "JavaScript / Canvas",
    skills: ["JavaScript"],
    description:
      "A cozy 2D mobile web game built with plain HTML, CSS, and Canvas JavaScript—zero external libraries and zero build steps. Aim and toss hearts to coax Mochi the cat back home.",
    repoUrl: "https://github.com/aayushinamdeo31/kitty-come-home",
    liveUrl: "https://aayushinamdeo31.github.io/kitty-come-home/"
  },
  {
    name: "Python_Intern-SecurityBrigade",
    displayName: "Security Brigade Tooling",
    featured: false,
    language: "Python",
    skills: ["Python"],
    description:
      "Python automation utilities and security workflow scripts developed during my Python Developer role at Security Brigade.",
    repoUrl: "https://github.com/aayushinamdeo31/Python_Intern-SecurityBrigade"
  },
  {
    name: "Cardiac-Arrest-Prediction",
    displayName: "Cardiac Arrest Prediction",
    featured: false,
    language: "Python / ML",
    skills: ["Python"],
    description:
      "Comparative evaluation of three machine learning predictive models for clinical cardiac arrest diagnosis based on patient parameters.",
    repoUrl: "https://github.com/aayushinamdeo31/Cardiac-Arrest-Prediction"
  },
  {
    name: "Facial_Recognition_Attendance_System",
    displayName: "Facial Recognition Attendance",
    featured: false,
    language: "Python / OpenCV",
    skills: ["Python"],
    description:
      "OpenCV biometric facial recognition software automating student attendance tracking from live camera feeds.",
    repoUrl: "https://github.com/aayushinamdeo31/Facial_Recognition_Attendance_System"
  },
  {
    name: "Drowsiness_Detector",
    displayName: "Driver Drowsiness Detector",
    featured: false,
    language: "Python / OpenCV",
    skills: ["Python"],
    description:
      "Real-time computer vision safety monitor using OpenCV to detect driver drowsiness cues.",
    repoUrl: "https://github.com/aayushinamdeo31/Drowsiness_Detector"
  }
];

export const EDUCATION = [
  {
    institution: "Gyan Ganga College of Technology (Rajiv Gandhi Technical University)",
    degree: "B.Tech. in Computer Science Engineering",
    detail: "CGPA: 8.6",
    period: "2017 – 2021",
    location: "Jabalpur, MP, India"
  }
];

export const ACHIEVEMENTS = [
  {
    title: "1st Runner-Up in Hackfest, Jabalpur SmartCity Hackathon",
    year: "2021",
    badge: "1st Runner-Up · ₹21,000 Prize",
    image: "./assets/images/smartcity-hackfest-2021.jpeg",
    imageAlt: "Aayushi Namdeo receiving the Hackfest Jabalpur SmartCity Hackathon 2021 award on stage",
    detail:
      "Awarded 1st Runner-Up (Team Virtual Vibes) at Hackfest, Jabalpur SmartCity Hackathon 2021."
  },
  {
    title: "3rd Rank (Team Leader), EMPI Hackathon, Delhi",
    year: "2019",
    badge: "3rd Rank · Team Leader · ₹20,000 Prize",
    image: "./assets/images/empi-hackathon-2019.jpeg",
    imageAlt: "Aayushi Namdeo holding the EMPI Mobility Mission Festival 2019 Hackathon Third Prize certificate and check",
    detail:
      "Led the team to 3rd Rank at the EMPI Mobility Mission Festival Hackathon in New Delhi (2019)."
  }
];
