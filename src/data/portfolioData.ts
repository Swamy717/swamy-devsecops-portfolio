export interface SkillItem {
  name: string;
  iconKey: string;
  note?: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  accent: 'blue' | 'cyan' | 'emerald';
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  githubUrl: string;
  githubPlaceholderNote?: string;
  demoStatus: 'architecture-preview' | 'lab-walkthrough';
  architectureSteps: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  shortCode: string;
  focusArea: string;
  accent: 'emerald' | 'blue' | 'cyan';
  verificationPlaceholder: string;
  summary: string;
  competencies: string[];
}

export const PROFILE = {
  name: 'SWAMY',
  headlineRole: 'Aspiring DevOps | DevSecOps | Cybersecurity Engineer',
  location: 'Bengaluru, India',
  availabilityStatus: 'Open to Work — Available for Opportunities',
  intro:
    'I am a Computer Science graduate specializing in Cybersecurity and an EC-Council Certified SOC Analyst, passionate about cloud infrastructure, automation, secure software deployment, and threat detection. I am actively seeking entry-level opportunities in DevOps, DevSecOps, Cybersecurity, and Security Operations.',
  typingRoles: [
    'DevOps Engineer',
    'DevSecOps Engineer',
    'Cybersecurity Engineer',
    'SOC Analyst',
    'Cloud Security Enthusiast',
  ],
  links: {
    github: 'https://github.com/Swamy717',
    linkedinPlaceholder: 'https://linkedin.com/in/swamy-placeholder',
    emailPlaceholder: 'swamy.contact@example.com',
  },
  aboutImage: '/src/assets/images/about_engineer_visual_1796838890661.jpg',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'devops',
    title: 'DevOps & Automation',
    summary: 'Source control, containerization, infrastructure fundamentals, and Linux scripting.',
    accent: 'blue',
    skills: [
      {
        name: 'Git and GitHub',
        iconKey: 'git',
        detail: 'Branching workflows, version control, pull requests, and repository management.',
      },
      {
        name: 'Docker and Docker Hub',
        iconKey: 'docker',
        detail: 'Application containerization, Dockerfiles, image builds, and registry publishing.',
      },
      {
        name: 'CI/CD Fundamentals',
        iconKey: 'cicd',
        detail: 'Automated build, test, and deployment pipeline stages for reliable delivery.',
      },
      {
        name: 'Terraform Fundamentals',
        iconKey: 'terraform',
        detail: 'Declarative Infrastructure as Code concepts for repeatable cloud provisioning.',
      },
      {
        name: 'Linux and Bash',
        iconKey: 'linux',
        detail: 'System administration, permissions, process inspection, and shell automation.',
      },
      {
        name: 'Kubernetes',
        iconKey: 'kubernetes',
        note: 'Currently Learning',
        detail: 'Container orchestration concepts, pods, deployments, and cluster fundamentals.',
      },
      {
        name: 'Jenkins',
        iconKey: 'jenkins',
        note: 'Currently Learning',
        detail: 'Pipeline automation fundamentals and build orchestration workflows.',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    summary: 'Core AWS compute, storage, identity access, networking, monitoring, and resilience.',
    accent: 'cyan',
    skills: [
      {
        name: 'Amazon Web Services (AWS)',
        iconKey: 'aws',
        detail: 'Cloud architecture fundamentals, shared responsibility model, and resource management.',
      },
      {
        name: 'EC2, S3, IAM, VPC',
        iconKey: 'aws-core',
        detail: 'Virtual compute instances, object storage, least-privilege IAM, and isolated VPCs.',
      },
      {
        name: 'Amazon RDS',
        iconKey: 'database',
        detail: 'Managed relational database deployment and foundational backup configuration.',
      },
      {
        name: 'CloudWatch',
        iconKey: 'cloudwatch',
        detail: 'Operational metrics, log streams, and resource health monitoring.',
      },
      {
        name: 'AWS Backup',
        iconKey: 'backup',
        detail: 'Automated EC2 snapshot policies, recovery points, and data protection.',
      },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & DevSecOps',
    summary: 'SOC monitoring, threat analysis, incident triage, and embedding security into delivery.',
    accent: 'emerald',
    skills: [
      {
        name: 'Security Operations Center (SOC)',
        iconKey: 'soc',
        detail: 'Alert triage, event correlation, escalation procedures, and continuous monitoring.',
      },
      {
        name: 'Threat Detection and Analysis',
        iconKey: 'radar',
        detail: 'Identifying anomalous authentication patterns, suspicious processes, and IOCs.',
      },
      {
        name: 'Incident Response',
        iconKey: 'incident',
        detail: 'Structured identification, containment, eradication, and post-incident documentation.',
      },
      {
        name: 'SIEM and Log Monitoring',
        iconKey: 'siem',
        detail: 'Centralizing host and network telemetry to surface actionable security alerts.',
      },
      {
        name: 'Vulnerability Management Fundamentals',
        iconKey: 'vuln',
        detail: 'Understanding CVE severity, remediation prioritization, and exposure reduction.',
      },
      {
        name: 'Network Security',
        iconKey: 'network',
        detail: 'Packet inspection fundamentals, port/protocol analysis, and perimeter defense.',
      },
      {
        name: 'Secure CI/CD Fundamentals',
        iconKey: 'devsecops',
        detail: 'Integrating secret hygiene, dependency checks, and security gates into pipelines.',
      },
      {
        name: 'MITRE ATT&CK Framework',
        iconKey: 'mitre',
        detail: 'Mapping adversary tactics and techniques for structured threat investigation.',
      },
    ],
  },
  {
    id: 'security-tools',
    title: 'Security Tools',
    summary: 'Hands-on familiarity with SIEM platforms, packet capture, endpoint telemetry, and labs.',
    accent: 'cyan',
    skills: [
      {
        name: 'Splunk',
        iconKey: 'splunk',
        detail: 'Log ingestion, SPL search fundamentals, and alert investigation dashboards.',
      },
      {
        name: 'ELK Stack',
        iconKey: 'elk',
        detail: 'Elasticsearch, Logstash, and Kibana log aggregation and security event visualization.',
      },
      {
        name: 'IBM QRadar',
        iconKey: 'qradar',
        detail: 'SIEM offense analysis, log source inspection, and SOC workflow familiarity.',
      },
      {
        name: 'Wireshark',
        iconKey: 'wireshark',
        detail: 'Network protocol inspection and packet capture analysis for traffic anomalies.',
      },
      {
        name: 'Kali Linux',
        iconKey: 'kali',
        detail: 'Security testing environment and defensive lab simulation workflows.',
      },
      {
        name: 'Sysmon',
        iconKey: 'sysmon',
        detail: 'Detailed Windows endpoint telemetry for process creation and PowerShell auditing.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Development',
    summary: 'Application development, scripting, relational storage, and everyday engineering tools.',
    accent: 'blue',
    skills: [
      {
        name: 'Python',
        iconKey: 'python',
        detail: 'Web backends, security scripting, automation helpers, and RAG prototypes.',
      },
      {
        name: 'Flask',
        iconKey: 'flask',
        detail: 'Lightweight Python web framework used for PrimeCart routes and session logic.',
      },
      {
        name: 'SQL and SQLite',
        iconKey: 'sql',
        detail: 'Relational schema design, CRUD queries, and persistent local order storage.',
      },
      {
        name: 'HTML, CSS and JavaScript',
        iconKey: 'web',
        detail: 'Responsive frontend layouts, semantic markup, and client-side interactivity.',
      },
      {
        name: 'PowerShell',
        iconKey: 'powershell',
        detail: 'Windows administrative scripting and investigating malicious PowerShell telemetry.',
      },
      {
        name: 'VS Code',
        iconKey: 'vscode',
        detail: 'Primary development environment with Git, Docker, and Python extensions.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'primecart',
    title: 'PrimeCart — E-Commerce DevOps Project',
    subtitle: 'Containerized Flask Application & Source Control Workflow',
    category: 'DevOps & Containerization',
    description:
      'A Flask-based shopping application featuring product management, shopping cart, checkout, and persistent order storage. Containerized using Docker and managed through Git and GitHub.',
    highlights: [
      'Built end-to-end product catalog, cart state management, and checkout workflow with Flask and SQLite.',
      'Authored Dockerfile for consistent local and containerized runtime packaging across environments.',
      'Managed iterative feature development, commits, and documentation using Git and GitHub.',
    ],
    technologies: ['Python', 'Flask', 'SQLite', 'Docker', 'Git', 'GitHub'],
    image: '/src/assets/images/project_primecart_devops_1796838888400.jpg',
    githubUrl: 'https://github.com/Swamy717',
    githubPlaceholderNote: 'Direct repository link placeholder — visit Swamy717 GitHub profile.',
    demoStatus: 'architecture-preview',
    architectureSteps: [
      'Git Commit & Branch Push to GitHub',
      'Docker Image Build (Python / Flask Runtime)',
      'SQLite Persistent Order & Catalog Layer',
      'Containerized Web Server Exposure & Health Check',
    ],
  },
  {
    id: 'siem-lab',
    title: 'SIEM Log Monitoring & Threat Detection Lab',
    subtitle: 'Multi-Host Telemetry Ingestion & SOC Investigation',
    category: 'Cybersecurity & SOC',
    description:
      'A cybersecurity lab focused on collecting security logs, monitoring suspicious activities, detecting brute-force attempts, and investigating malicious PowerShell activity.',
    highlights: [
      'Configured Sysmon and OS log forwarding across Windows and Linux lab hosts into Splunk and ELK Stack.',
      'Analyzed repeated failed authentication logs to surface brute-force login attempts.',
      'Investigated encoded and suspicious PowerShell command execution chains mapped to SOC triage workflows.',
    ],
    technologies: ['Splunk', 'ELK Stack', 'Sysmon', 'Windows', 'Linux'],
    image: '/src/assets/images/project_siem_threat_lab_1796838889250.jpg',
    githubUrl: 'https://github.com/Swamy717',
    githubPlaceholderNote: 'Lab documentation repository placeholder — visit Swamy717 GitHub profile.',
    demoStatus: 'lab-walkthrough',
    architectureSteps: [
      'Windows (Sysmon) & Linux Auth Log Collection',
      'Centralized Ingestion into Splunk & ELK Stack',
      'Brute-Force & Malicious PowerShell Query Correlation',
      'Alert Triage & Incident Documentation',
    ],
  },
  {
    id: 'aws-backup-lab',
    title: 'AWS Cloud Backup Lab',
    subtitle: 'Automated EC2 Protection & Recovery Practice',
    category: 'Cloud Infrastructure',
    description:
      'A cloud infrastructure practice project focused on EC2 backup, recovery, and AWS resource protection.',
    highlights: [
      'Configured AWS Backup vaults and scheduled backup plans targeting EC2 instances.',
      'Applied least-privilege IAM roles to authorize backup creation and point-in-time restoration.',
      'Practiced end-to-end instance recovery verification to validate cloud resilience procedures.',
    ],
    technologies: ['AWS EC2', 'AWS Backup', 'IAM'],
    image: '/src/assets/images/project_aws_backup_cloud_1796838889828.jpg',
    githubUrl: 'https://github.com/Swamy717',
    githubPlaceholderNote: 'Lab architecture repository placeholder — visit Swamy717 GitHub profile.',
    demoStatus: 'architecture-preview',
    architectureSteps: [
      'EC2 Resource Tagging & Target Selection',
      'Scoped IAM Role Assignment for Backup Operations',
      'Automated AWS Backup Vault Snapshot Schedule',
      'Point-in-Time EC2 Recovery Verification',
    ],
  },
  {
    id: 'rag-chatbot',
    title: 'Intelligent Chatbot Using RAG',
    subtitle: 'Context-Aware Retrieval-Augmented Generation Prototype',
    category: 'Software & Applied AI',
    description:
      'An intelligent chatbot project utilizing retrieval-augmented generation to provide context-aware responses.',
    highlights: [
      'Structured a document retrieval pipeline to surface relevant contextual passages before response generation.',
      'Grounded generated responses on retrieved source segments to improve answer relevance.',
      'Designed an interactive query interface demonstrating context-aware Q&A workflows.',
    ],
    technologies: ['Python', 'RAG Architecture', 'Semantic Retrieval', 'NLP'],
    image: '/src/assets/images/project_rag_chatbot_1796838889950.jpg',
    githubUrl: 'https://github.com/Swamy717',
    githubPlaceholderNote: 'Project repository link placeholder — visit Swamy717 GitHub profile.',
    demoStatus: 'architecture-preview',
    architectureSteps: [
      'Document Chunking & Indexing Pipeline',
      'User Query Semantic Similarity Retrieval',
      'Context Window Prompt Augmentation',
      'Grounded Context-Aware Response Generation',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ec-council-csa',
    title: 'EC-Council Certified SOC Analyst (CSA)',
    issuer: 'EC-Council',
    shortCode: 'CSA',
    focusArea: 'Security Operations & SIEM Analysis',
    accent: 'emerald',
    verificationPlaceholder: 'Credential Verification URL — Placeholder (Available upon request)',
    summary:
      'Industry-recognized credential focused on Security Operations Center workflows, log management, SIEM deployment fundamentals, threat detection, and incident triage.',
    competencies: [
      'SOC Operations & Alert Triage',
      'SIEM Log Correlation & Threat Detection',
      'Incident Escalation & Threat Intelligence Basics',
    ],
  },
  {
    id: 'cisco-threat-investigation',
    title: 'Cisco Threat Investigation',
    issuer: 'Cisco',
    shortCode: 'CTI',
    focusArea: 'Network & Endpoint Threat Investigation',
    accent: 'cyan',
    verificationPlaceholder: 'Credential Verification URL — Placeholder (Available upon request)',
    summary:
      'Focused training on analyzing security alerts, inspecting network and host artifacts, and tracing attack paths during cybersecurity investigations.',
    competencies: [
      'Alert Evidence Collection & Analysis',
      'Network Traffic & Endpoint Artifact Review',
      'Structured Threat Investigation Methodologies',
    ],
  },
  {
    id: 'ibm-genai-software-dev',
    title: 'IBM — Use Generative AI for Software Development',
    issuer: 'IBM',
    shortCode: 'IBM',
    focusArea: 'AI-Assisted Software Engineering',
    accent: 'blue',
    verificationPlaceholder: 'Credential Verification URL — Placeholder (Available upon request)',
    summary:
      'Course certification exploring practical applications of generative AI workflows to accelerate code authoring, debugging, documentation, and testing.',
    competencies: [
      'AI-Assisted Code Generation & Refactoring',
      'Prompting Patterns for Engineering Tasks',
      'Responsible Review of Generated Code',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology — Computer Science (Cybersecurity)',
  institution: 'Garden City University, Bengaluru',
  graduationYear: '2026',
  location: 'Bengaluru, India',
  highlights: [
    'Specialized academic focus in Cybersecurity fundamentals, Network Security, and Cloud Systems.',
    'Hands-on laboratory work in SIEM log monitoring, Linux administration, containerization, and Python development.',
  ],
};

export const TARGET_ROLES = [
  { title: 'DevOps Engineer — Fresher', track: 'Infrastructure & Delivery' },
  { title: 'DevSecOps Engineer — Fresher', track: 'Secure Pipelines' },
  { title: 'Cybersecurity Engineer', track: 'Security Engineering' },
  { title: 'SOC Analyst L1', track: 'Monitoring & Triage' },
  { title: 'Cloud Security Associate', track: 'AWS & Cloud Defense' },
  { title: 'IT Security Intern', track: 'Internship / Apprenticeship' },
  { title: 'DevOps Intern', track: 'Internship / Apprenticeship' },
];
