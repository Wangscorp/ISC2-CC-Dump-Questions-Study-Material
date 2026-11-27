export const domains = [
  {
    id: "principles",
    number: "01",
    name: "Security Principles",
    shortName: "Principles",
    examWeight: "24%",
    summary: "Apply foundational cybersecurity concepts, risk thinking, controls, privacy, and professional ethics.",
    topics: ["Confidentiality, integrity, availability, and AAA", "Threats, vulnerabilities, and risk lifecycle", "Security controls and governance documents", "Privacy, due care, due diligence, and ethics"],
    resources: [
      { label: "Security Principles", path: "Resources by ISC2/Security Principles.pdf" },
      { label: "Risk Management", path: "Resources by ISC2/Risk Management.pdf" },
      { label: "Chapter 1", path: "Resources by ISC2/Chapter - 1.pdf" }
    ]
  },
  {
    id: "continuity",
    number: "02",
    name: "Security Governance",
    shortName: "Governance",
    examWeight: "17.3%",
    summary: "Connect governance, risk, compliance, security culture, program measurement, and resilience.",
    topics: ["Governance, risk, and compliance (GRC)", "Frameworks, policies, laws, and obligations", "Awareness, culture, metrics, and reporting", "Business continuity, disaster recovery, and resilience"],
    resources: [
      { label: "Chapter 2", path: "Resources by ISC2/Chapter - 2.pdf" },
      { label: "BCP, IR, and DR notes", path: "Last Week Preparations/Clear Your Knowledge on IRP DRP BCP.pdf" },
      { label: "Incident and recovery plans", path: "Last Week Preparations/difference between IRP & DRP.pdf" }
    ]
  },
  {
    id: "access",
    number: "03",
    name: "Identity and Access Management (IAM) Concepts",
    shortName: "IAM",
    examWeight: "20%",
    summary: "Manage identities through their lifecycle and enforce appropriate logical and physical access.",
    topics: ["Identity lifecycle, roles, and provisioning", "Authentication, MFA, SSO, and federation", "Authorization models and access reviews", "Least privilege, separation of duties, and service identities"],
    resources: [
      { label: "Access Control Concepts", path: "Resources by ISC2/Access Control Concepts.pdf" },
      { label: "Chapter 3", path: "Resources by ISC2/Chapter -  3.pdf" }
    ]
  },
  {
    id: "network",
    number: "04",
    name: "Networking and Cloud Security Concepts",
    shortName: "Networking & cloud",
    examWeight: "21.3%",
    summary: "Protect network paths, modern architectures, wireless and embedded systems, and cloud services.",
    topics: ["OSI, TCP/IP, IPv4/IPv6, and VPNs", "Firewalls, ports, wireless, IoT, and ICS", "Segmentation, defense in depth, and zero trust", "Cloud models, characteristics, and shared responsibility"],
    resources: [
      { label: "Network Security", path: "Resources by ISC2/Network Security.pdf" },
      { label: "Chapter 4", path: "Resources by ISC2/Chapter -  4.pdf" },
      { label: "Protocols and ports reference", path: "Last Week Preparations/Protocals with port numbers.jpg" }
    ]
  },
  {
    id: "operations",
    number: "05",
    name: "Security Operations and Incident Response",
    shortName: "Operations & response",
    examWeight: "17.3%",
    summary: "Handle data securely, interpret events, use threat context, respond to incidents, and test readiness.",
    topics: ["Data handling, classification, encryption, and sanitization", "Logging, monitoring, correlation, and event triage", "Threat actors, intelligence, and threat frameworks", "Incident response, evidence, exercises, and security testing"],
    resources: [
      { label: "Security Operations", path: "Resources by ISC2/Security Operations.pdf" },
      { label: "Chapter 5", path: "Resources by ISC2/Chapter -  5.pdf" }
    ]
  }
];

export const coreQuestions = [
  {
    id: "p1",
    domain: "principles",
    topic: "CIA triad",
    prompt: "A staff member changes a customer's approved account details without permission. Which security objective has been directly affected?",
    choices: ["Availability", "Integrity", "Confidentiality", "Non-repudiation"],
    answer: 1,
    explanation: "Integrity means information remains accurate and is changed only in an authorized way. Unauthorized modification is an integrity failure; it does not, by itself, show that the information was disclosed or unavailable.",
    source: "Resources by ISC2/Security Principles.pdf"
  },
  {
    id: "p2",
    domain: "principles",
    topic: "Risk treatment",
    prompt: "A company stops offering a service because its risks cannot be reduced to an acceptable level. Which risk treatment is this?",
    choices: ["Risk acceptance", "Risk transfer", "Risk avoidance", "Risk mitigation"],
    answer: 2,
    explanation: "Risk avoidance removes the activity or exposure that creates the risk. Mitigation would reduce the risk while continuing the activity; transfer shares some financial consequences with another party.",
    source: "Resources by ISC2/Risk Management.pdf"
  },
  {
    id: "p3",
    domain: "principles",
    topic: "Security controls",
    prompt: "An organization requires managers to approve access requests using a written policy. What is the primary category of this control?",
    choices: ["Administrative", "Technical", "Physical", "Environmental"],
    answer: 0,
    explanation: "Policies and approval procedures direct how people manage security, so they are administrative controls. Technical controls are implemented through systems, while physical controls protect facilities and tangible assets.",
    source: "Resources by ISC2/Security Principles.pdf"
  },
  {
    id: "p4",
    domain: "principles",
    topic: "Risk assessment",
    prompt: "An analyst has limited time and no reliable financial valuation for the assets. Which risk assessment approach is the best fit?",
    choices: ["Quantitative analysis using monetary loss estimates", "Qualitative analysis using ratings such as low, medium, and high", "Penetration testing as a replacement for risk analysis", "Risk acceptance without assessment"],
    answer: 1,
    explanation: "Qualitative analysis compares risks using descriptive ratings and is useful when dependable monetary values are unavailable. Quantitative analysis relies on numerical estimates, often including financial impact.",
    source: "Resources by ISC2/Risk Management.pdf"
  },
  {
    id: "p5",
    domain: "principles",
    topic: "Confidentiality, integrity, and availability",
    prompt: "Which security objective is most directly supported by ensuring authorized staff can access a critical service when they need it?",
    choices: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
    answer: 2,
    explanation: "Availability is timely, reliable access to information and services for authorized users. Confidentiality limits disclosure, while integrity protects accuracy and authorized modification.",
    source: "Resources by ISC2/Security Principles.pdf"
  },
  {
    id: "p6",
    domain: "principles",
    topic: "Governance",
    prompt: "Which governance document usually gives mandatory, step-by-step instructions for performing a recurring security task?",
    choices: ["Guideline", "Procedure", "Security principle", "Mission statement"],
    answer: 1,
    explanation: "A procedure documents the specific steps people are required to follow. A policy sets higher-level direction, while a guideline typically recommends a preferred approach without the same mandatory status.",
    source: "Resources by ISC2/Chapter - 1.pdf"
  },
  {
    id: "c1",
    domain: "continuity",
    topic: "Business continuity",
    prompt: "What is the main purpose of a business continuity plan (BCP)?",
    choices: ["Prevent every disruptive event from happening", "Keep essential business functions operating during a disruption", "Replace the organization's incident response plan", "Restore only the technology infrastructure after an outage"],
    answer: 1,
    explanation: "A BCP helps the organization continue prioritized business functions during and after a disruption. It does not prevent every event; technology restoration is generally addressed in more detail by disaster recovery plans.",
    source: "Resources by ISC2/Chapter - 2.pdf"
  },
  {
    id: "c2",
    domain: "operations",
    topic: "Incident response",
    prompt: "A monitoring alert indicates a compromised workstation. After confirming the incident, what is the most appropriate immediate response objective?",
    choices: ["Contain the incident to limit further impact", "Wipe all organizational systems", "Resume normal operations without investigation", "Publish the incident details publicly"],
    answer: 0,
    explanation: "Containment limits the incident's spread and impact while preserving the ability to investigate and recover. Response actions should follow the organization's plan and evidence-handling requirements.",
    source: "Resources by ISC2/Security Operations.pdf"
  },
  {
    id: "c3",
    domain: "continuity",
    topic: "Disaster recovery",
    prompt: "Which plan focuses most directly on restoring servers, applications, and technology services after a major outage?",
    choices: ["Acceptable use policy", "Disaster recovery plan", "Data classification policy", "Security awareness plan"],
    answer: 1,
    explanation: "A disaster recovery plan describes how to restore technology and supporting infrastructure after disruption. Business continuity focuses more broadly on maintaining essential business operations.",
    source: "Resources by ISC2/Chapter - 2.pdf"
  },
  {
    id: "c4",
    domain: "continuity",
    topic: "Recovery objectives",
    prompt: "A service has an RTO of four hours. What does this target describe?",
    choices: ["The maximum acceptable amount of data loss measured in time", "The target time for restoring the service after disruption", "The number of recovery sites required", "The time between scheduled security audits"],
    answer: 1,
    explanation: "Recovery Time Objective (RTO) is the target duration for restoring a service after an outage. Recovery Point Objective (RPO) describes the acceptable amount of data loss, measured as time.",
    source: "Resources by ISC2/Chapter - 2.pdf"
  },
  {
    id: "c5",
    domain: "continuity",
    topic: "Recovery objectives",
    prompt: "A team can tolerate losing at most 30 minutes of recent transaction data. Which objective expresses this tolerance?",
    choices: ["Recovery Time Objective (RTO)", "Recovery Point Objective (RPO)", "Mean time between failures", "Maximum tolerable downtime"],
    answer: 1,
    explanation: "RPO defines the maximum tolerable period of data loss, so a 30-minute tolerance is an RPO. RTO is about how quickly the service should be restored.",
    source: "Resources by ISC2/Risk Management.pdf"
  },
  {
    id: "c6",
    domain: "continuity",
    topic: "Plan testing",
    prompt: "During a tabletop exercise, participants talk through how they would respond to a simulated disruption. What is a key benefit of this exercise?",
    choices: ["It proves that no disaster can affect the organization", "It helps identify gaps in plans and clarify roles without disrupting live systems", "It replaces the need for backups", "It automatically restores critical services"],
    answer: 1,
    explanation: "A tabletop exercise lets participants review decisions, communication paths, and plan gaps in a discussion-based setting. It does not prove a plan will work in every situation or replace technical recovery tests.",
    source: "Last Week Preparations/Clear Your Knowledge on IRP DRP BCP.pdf"
  },
  {
    id: "a1",
    domain: "access",
    topic: "Authentication and authorization",
    prompt: "A system checks a user's password to confirm who they are, then checks whether they may view a payroll report. Which sequence describes these checks?",
    choices: ["Authorization, then identification", "Authentication, then authorization", "Accounting, then authentication", "Identification, then encryption"],
    answer: 1,
    explanation: "Authentication verifies a claimed identity. Authorization determines what that authenticated identity is permitted to do.",
    source: "Resources by ISC2/Access Control Concepts.pdf"
  },
  {
    id: "a2",
    domain: "access",
    topic: "Multi-factor authentication",
    prompt: "Which sign-in combination is multi-factor authentication?",
    choices: ["A password and a PIN", "A fingerprint and a face scan", "A password and a one-time code from a physical token", "Two different passwords"],
    answer: 2,
    explanation: "MFA combines two or more distinct factor types: something you know, have, or are. A password plus a token combines knowledge with possession; two passwords are both knowledge factors.",
    source: "Resources by ISC2/Access Control Concepts.pdf"
  },
  {
    id: "a3",
    domain: "access",
    topic: "Least privilege",
    prompt: "A new analyst needs read-only access to one project folder. What access decision best follows least privilege?",
    choices: ["Grant administrator access for convenience", "Grant read-only access to the required folder", "Give access to all folders in the department", "Share a manager's account"],
    answer: 1,
    explanation: "Least privilege grants only the permissions and scope needed for assigned duties. Broad access or shared accounts increase risk and weaken accountability.",
    source: "Resources by ISC2/Access Control Concepts.pdf"
  },
  {
    id: "a4",
    domain: "access",
    topic: "Access control models",
    prompt: "A company grants access based on job functions such as payroll clerk or help-desk technician. Which access control model is this?",
    choices: ["Discretionary Access Control (DAC)", "Mandatory Access Control (MAC)", "Role-Based Access Control (RBAC)", "Open access control"],
    answer: 2,
    explanation: "RBAC assigns permissions to roles and then assigns users to the roles. DAC gives resource owners discretion, while MAC uses centrally enforced policy labels and rules.",
    source: "Resources by ISC2/Access Control Concepts.pdf"
  },
  {
    id: "a5",
    domain: "access",
    topic: "Separation of duties",
    prompt: "One employee requests a payment, while a second employee approves it. Which principle is being applied?",
    choices: ["Defense in depth", "Separation of duties", "Single sign-on", "Mandatory access control"],
    answer: 1,
    explanation: "Separation of duties divides sensitive tasks among multiple people to reduce error and misuse by a single individual. It is often paired with least privilege and auditing.",
    source: "Resources by ISC2/Chapter -  3.pdf"
  },
  {
    id: "a6",
    domain: "access",
    topic: "Physical access controls",
    prompt: "Which physical control is designed to prevent two people from entering a secure area on one person's authorization?",
    choices: ["A mantrap", "A software firewall", "A password manager", "A network switch"],
    answer: 0,
    explanation: "A mantrap uses a controlled entry space, commonly with interlocking doors, to restrict passage and help prevent tailgating. The other options are not physical entry controls.",
    source: "Resources by ISC2/Access Control Concepts.pdf"
  },
  {
    id: "n1",
    domain: "network",
    topic: "Network devices",
    prompt: "Which device primarily forwards traffic between different IP networks?",
    choices: ["Router", "Hub", "Access point", "Repeater"],
    answer: 0,
    explanation: "Routers forward packets between networks using network-layer addressing. Switches generally forward frames within a local network, while hubs and repeaters do not make IP routing decisions.",
    source: "Resources by ISC2/Network Security.pdf"
  },
  {
    id: "n2",
    domain: "network",
    topic: "Security monitoring",
    prompt: "Which statement best distinguishes an intrusion prevention system (IPS) from an intrusion detection system (IDS)?",
    choices: ["An IPS can actively block detected traffic; an IDS primarily alerts on it", "An IDS encrypts traffic; an IPS assigns user roles", "An IPS is only a physical control; an IDS is only an administrative control", "An IDS replaces the need for firewalls"],
    answer: 0,
    explanation: "An IDS detects suspicious activity and reports it. An IPS is positioned to take action, such as blocking traffic, based on its rules and configuration.",
    source: "Resources by ISC2/Network Security.pdf"
  },
  {
    id: "n3",
    domain: "network",
    topic: "Network architecture",
    prompt: "Why might an organization place a public-facing web server in a DMZ?",
    choices: ["To isolate the server from internal networks while allowing required public access", "To give the server unrestricted access to every internal system", "To replace all authentication on the server", "To guarantee the server cannot be attacked"],
    answer: 0,
    explanation: "A DMZ creates a controlled network zone for public-facing services and helps limit direct exposure of internal systems. It reduces risk but cannot guarantee that a server is attack-proof.",
    source: "Resources by ISC2/Network Security.pdf"
  },
  {
    id: "n4",
    domain: "network",
    topic: "Secure protocols",
    prompt: "Which protocol should be preferred for secure remote command-line administration?",
    choices: ["Telnet", "FTP", "SSH", "HTTP"],
    answer: 2,
    explanation: "SSH provides encrypted remote administration. Telnet, FTP, and HTTP do not provide equivalent protection for credentials and session data by default.",
    source: "Resources by ISC2/Network Security.pdf"
  },
  {
    id: "n5",
    domain: "network",
    topic: "Network segmentation",
    prompt: "What is a key security benefit of separating guest Wi-Fi from corporate systems?",
    choices: ["It limits unnecessary paths from guest devices to internal resources", "It guarantees that guest devices are malware-free", "It removes the need to monitor either network", "It makes every guest device a trusted endpoint"],
    answer: 0,
    explanation: "Segmentation limits connectivity between groups of systems and can reduce the spread and impact of compromise. It does not make endpoints inherently trustworthy or eliminate monitoring needs.",
    source: "Resources by ISC2/Network Security.pdf"
  },
  {
    id: "n6",
    domain: "network",
    topic: "Cloud service models",
    prompt: "A provider supplies a managed runtime and development tools, while the customer deploys and maintains its own applications. Which cloud service model is this?",
    choices: ["Infrastructure as a Service (IaaS)", "Platform as a Service (PaaS)", "Software as a Service (SaaS)", "Private cloud"],
    answer: 1,
    explanation: "PaaS provides a managed platform for building and running customer applications. IaaS provides more direct control over infrastructure, while SaaS delivers a ready-to-use application.",
    source: "Resources by ISC2/Network Security.pdf"
  },
  {
    id: "o1",
    domain: "operations",
    topic: "Data classification",
    prompt: "Why should an organization classify its information?",
    choices: ["To apply handling and protection appropriate to its sensitivity", "To make all information public by default", "To avoid assigning data owners", "To ensure every file uses the same retention period"],
    answer: 0,
    explanation: "Classification communicates sensitivity and helps determine suitable access, storage, transmission, retention, and disposal controls. It does not mean all information should be handled identically.",
    source: "Resources by ISC2/Security Operations.pdf"
  },
  {
    id: "o2",
    domain: "operations",
    topic: "Logging and monitoring",
    prompt: "What is a primary security benefit of centralized logging?",
    choices: ["It helps correlate events from multiple systems and supports investigation", "It prevents every unauthorized login", "It removes the need to protect log data", "It replaces access control policies"],
    answer: 0,
    explanation: "Centralized logs help analysts correlate activity across systems and investigate events. Logs still need suitable access controls, retention, and integrity protection.",
    source: "Resources by ISC2/Security Operations.pdf"
  },
  {
    id: "o3",
    domain: "operations",
    topic: "Cryptography",
    prompt: "Which method is generally most efficient for encrypting a large volume of data?",
    choices: ["Symmetric encryption", "A digital signature alone", "A cryptographic hash alone", "Asymmetric encryption for every data block"],
    answer: 0,
    explanation: "Symmetric algorithms are generally efficient for bulk data encryption. Asymmetric cryptography is commonly used for key exchange or signatures, while a hash is not encryption and does not provide confidentiality.",
    source: "Resources by ISC2/Security Operations.pdf"
  },
  {
    id: "o4",
    domain: "operations",
    topic: "Data integrity",
    prompt: "A recipient calculates a cryptographic hash of a downloaded file and compares it with a trusted published hash. What can a matching value help verify?",
    choices: ["The file's integrity against accidental or unauthorized changes", "That the file is confidential", "That the sender is authorized to access the recipient's system", "That the file is always safe to execute"],
    answer: 0,
    explanation: "A matching trusted hash provides evidence that the file's contents have not changed relative to the reference value. Hashing does not encrypt data or prove that a file is safe to run.",
    source: "Resources by ISC2/Security Operations.pdf"
  },
  {
    id: "o5",
    domain: "operations",
    topic: "Change management",
    prompt: "Why should a significant system change be reviewed and approved before deployment?",
    choices: ["To assess risk, coordinate the change, and plan for issues or rollback", "To prevent administrators from documenting the change", "To guarantee that the change has no security impact", "To bypass testing so deployment happens faster"],
    answer: 0,
    explanation: "Change management reviews the purpose, risk, approvals, testing, timing, and recovery approach for changes. A review reduces uncertainty but cannot guarantee a change will have no impact.",
    source: "Resources by ISC2/Security Operations.pdf"
  },
  {
    id: "o6",
    domain: "operations",
    topic: "Data handling",
    prompt: "A company no longer needs a file containing sensitive personal information. What should staff do?",
    choices: ["Use the organization's approved secure disposal method", "Move it to an untracked personal device", "Delete the label but keep unrestricted copies", "Send it to an external party for convenience"],
    answer: 0,
    explanation: "Sensitive information should be retained only as required and disposed of using approved methods appropriate to its media and classification. Untracked copies increase exposure and undermine retention controls.",
    source: "Resources by ISC2/Security Operations.pdf"
  }
];
