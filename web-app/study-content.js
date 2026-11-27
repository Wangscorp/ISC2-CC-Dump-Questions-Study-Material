export const lessons = {
  principles: [
    {
      title: "Cybersecurity goals, privacy, and accountability",
      paragraphs: [
        "Cybersecurity protects people, information, systems, and services from harm while supporting the organization's purpose. Confidentiality limits disclosure to authorized parties; integrity preserves accuracy, completeness, and authorized change; availability provides reliable access when needed. A single event can affect more than one goal: ransomware, for example, can threaten availability and integrity, and may expose confidentiality if data is stolen.",
        "Authentication verifies a claimed identity, authorization determines permitted actions, and accounting records activity for review and accountability. Non-repudiation uses trustworthy evidence to support that an action or message came from a particular party. Privacy concerns appropriate collection, use, sharing, and retention of information about people; it overlaps with confidentiality but is not the same thing. Data can be kept secret and still be used unfairly or for an unauthorized purpose."
      ],
      takeaways: ["CIA describes security objectives, not specific products.", "AAA means authentication, authorization, and accounting.", "Privacy governs appropriate use of personal information as well as access.", "Non-repudiation depends on trustworthy identity, process, and evidence."]
    },
    {
      title: "Threats, vulnerabilities, and risk concepts",
      paragraphs: [
        "An asset is something valuable that needs protection. A threat is a potential cause of harm; a vulnerability is a weakness that could be exploited; likelihood estimates how probable an event is; impact describes its consequences. Risk is the possibility of loss or harm when a threat event affects an asset. Do not treat a vulnerability scan finding as proof of a breach or a threat as proof that harm will occur.",
        "Risk work is iterative: establish context and criteria, identify assets and risk scenarios, analyze likelihood and impact, evaluate priorities against risk appetite and tolerance, select a response, assign an owner, and monitor residual risk. Qualitative analysis uses defined descriptive scales; quantitative analysis uses numerical estimates when evidence supports them. Avoiding, mitigating, sharing or transferring, and accepting are common response choices. Acceptance is an authorized, informed decision, not ignoring a risk."
      ],
      takeaways: ["Separate threat, vulnerability, likelihood, impact, and risk.", "Risk priorities depend on organizational context and consequences.", "Risk responses require accountable owners and follow-up.", "Residual risk remains after controls are applied."]
    },
    {
      title: "Security controls and defense in depth",
      paragraphs: [
        "Controls reduce risk and can be categorized by implementation: administrative controls include policy, training, and approval processes; technical controls include authentication, encryption, and filtering; physical controls include locks, barriers, and guards. Controls can also be categorized by purpose: preventive, deterrent, detective, corrective, recovery, or compensating. A control may fit more than one purpose depending on how it is designed and used.",
        "Defense in depth layers controls so that one failure does not expose an asset by itself. A firewall, endpoint protection, least-privilege access, backups, and monitoring address different parts of a risk. Choose controls based on requirements and risk, ensure someone owns them, and verify that they operate as intended. A written policy alone does not demonstrate that a technical or physical safeguard is effective."
      ],
      takeaways: ["Know both control type and control purpose.", "Use layered safeguards rather than relying on one perimeter.", "A control must be implemented, maintained, and checked to reduce risk."]
    },
    {
      title: "Governance documents, frameworks, and obligations",
      paragraphs: [
        "Governance sets direction, assigns accountability, and oversees whether security supports organizational objectives. A framework organizes practices and outcomes; a policy expresses management intent; a standard sets mandatory requirements; a procedure gives required steps; and a guideline offers recommended advice. Laws and regulations create external obligations, while contracts and internal rules can add further requirements. These terms are related but are not interchangeable.",
        "Security work should follow applicable requirements and use approved exceptions rather than inventing local shortcuts. Frameworks help structure a program but do not automatically make an organization compliant or secure. Practitioners should know where to find current requirements, document evidence, escalate conflicts, and ask authorized owners when an obligation or control is unclear."
      ],
      takeaways: ["Policy says what and why; a procedure says how.", "Framework adoption does not itself prove compliance.", "Identify which laws, regulations, contracts, and policies apply."]
    },
    {
      title: "Ethics, due care, and responsible use of AI",
      paragraphs: [
        "Professional ethics require honest, competent, careful conduct that protects people and the public. Due care means taking reasonable protective steps; due diligence means continuing to investigate, verify, monitor, and improve. Follow the ISC2 Code of Ethics, protect confidential information, disclose conflicts, work within your competence, preserve evidence, and report concerns through appropriate channels. Authorization and organizational policy matter even when a task seems beneficial.",
        "AI systems introduce security and privacy considerations rather than replacing established principles. Protect training and operational data, verify data provenance and integrity, limit access to models and prompts, and consider whether outputs are biased, explainable, or suitable for a decision. A model can expose sensitive inputs or be manipulated by poisoned data. Treat AI services and agents as assets and identities subject to governance, risk review, and access controls."
      ],
      takeaways: ["Due care is reasonable action; due diligence is ongoing verification.", "Protect the public, act honestly, and work within authorized scope.", "AI data and outputs need confidentiality, integrity, privacy, and accountability controls."]
    }
  ],
  continuity: [
    {
      title: "Security governance and GRC",
      paragraphs: [
        "Governance, risk, and compliance (GRC) connect security decisions to organizational goals, risk appetite, and obligations. Leadership sets direction and accountability; risk owners make decisions about business exposure; security teams advise, implement, monitor, and report; staff and suppliers follow assigned responsibilities. Effective governance makes ownership and escalation paths clear.",
        "A security program translates requirements into policies, standards, procedures, controls, and evidence. Frameworks and tools help assess current capability, identify gaps, prioritize work, and track remediation. Select an approach suited to the organization's size, sector, and obligations; record why controls are selected or exceptions granted, and reassess when the environment changes."
      ],
      takeaways: ["GRC integrates security with business objectives and obligations.", "Assign owners for risks, controls, exceptions, and remediation.", "Frameworks guide improvement but do not replace evidence or judgment."]
    },
    {
      title: "Risk assessment, treatment, and third parties",
      paragraphs: [
        "Risk appetite is the broad level and type of risk leadership is willing to pursue or retain; risk tolerance defines acceptable variation for a particular objective. A risk assessment identifies assets, threats, vulnerabilities, likelihood, consequences, existing controls, and uncertainty. A risk register records prioritized scenarios, owners, decisions, planned treatments, due dates, and residual exposure.",
        "Treat risk by avoiding the activity, reducing likelihood or impact, sharing or transferring some consequences, or accepting the exposure with appropriate authority. Contracts and insurance do not remove all responsibility. Assess suppliers and cloud providers before and during a relationship: understand data access, subcontractors, security commitments, incident notification, availability, exit support, and evidence. Revisit risk when services, threats, or business conditions change."
      ],
      takeaways: ["Risk appetite and tolerance guide prioritization and acceptance.", "Record treatment decisions, owners, timelines, and residual risk.", "Outsourcing a service does not outsource all accountability."]
    },
    {
      title: "Compliance, assurance, and program improvement",
      paragraphs: [
        "Compliance work identifies applicable laws, regulations, contractual clauses, and internal requirements, then maps them to controls and evidence. An audit or assessment checks whether defined requirements are met; a gap analysis compares current practice with a target and helps plan remediation. Keep records accurate and disclose limitations instead of presenting unverified claims as assurance.",
        "Program measurement should answer a decision-relevant question. Key performance indicators (KPIs) track whether activities or controls are operating as intended; key risk indicators (KRIs) signal changing exposure or proximity to a threshold. Dashboards, scorecards, and reports should define measures, data sources, owners, baselines, and trends. Metrics need context: a rising number of alerts may reflect more attacks, better detection, or noisy rules."
      ],
      takeaways: ["Map obligations to controls and verifiable evidence.", "Use KPIs for performance and KRIs for changing risk.", "Explain metric definitions, limitations, and trends to decision-makers."]
    },
    {
      title: "Security awareness and organizational culture",
      paragraphs: [
        "A security-aware culture makes secure behavior part of normal work. Leadership support, clear policies, role-specific training, accessible reporting channels, and consistent reinforcement help employees recognize and report risk. Training should address real work tasks and common threats such as phishing, credential theft, social engineering, unsafe data sharing, and physical access abuse.",
        "Awareness is a continuing program, not a one-time presentation. Use appropriate measures such as participation, reporting quality, simulation trends, and time to report, while avoiding incentives that encourage hiding mistakes. Make reporting safe and timely. Update content when roles, technologies, incidents, or attacker techniques change, including the use of AI to scale convincing lures."
      ],
      takeaways: ["Build habits and reporting confidence, not just course completion.", "Tailor training to roles, risks, and observed incidents.", "Measure learning and behavior carefully; do not punish good-faith reporting."]
    },
    {
      title: "Business continuity, disaster recovery, and resilience",
      paragraphs: [
        "Business continuity (BC) sustains prioritized products and services during disruption; disaster recovery (DR) restores technology and supporting data. A business impact analysis identifies critical activities, dependencies, consequences of downtime, and recovery priorities. Maximum tolerable downtime is the outer limit before impact becomes unacceptable; recovery time objective (RTO) is the target restoration time; recovery point objective (RPO) is the maximum tolerable data-loss interval.",
        "Plans identify decision-makers, communications, alternate work arrangements, recovery sequences, suppliers, and resource needs. Backups must be protected and restoration-tested; alternate sites may be hot, warm, or cold depending on readiness and cost. Exercise plans with walkthroughs and technical tests, record gaps, and retest corrective actions. For AI-dependent services, include models, configurations, datasets, dependencies, and model drift in continuity and recovery considerations."
      ],
      takeaways: ["BC maintains prioritized work; DR restores technology.", "RTO is restoration time; RPO is tolerable data loss; MTD is the outer outage limit.", "Test recovery against actual business priorities and dependencies.", "Include critical data, models, configurations, and suppliers in recovery planning."]
    }
  ],
  access: [
    {
      title: "Identity lifecycle and role management",
      paragraphs: [
        "Identity and access management (IAM) ensures the right person or service receives the right access for the right reason and duration. Define roles from job responsibilities and separate incompatible duties. A joiner-mover-leaver process initiates approved provisioning, changes access when responsibilities change, and promptly disables or removes it when access is no longer needed.",
        "Provisioning should be authorized, attributable, and limited to approved resources. Reconcile accounts with authoritative workforce or service records, review dormant and orphaned accounts, and retain evidence of approvals. Non-human identities—including applications, automation, bots, and AI agents—need owners, purpose, scoped permissions, credential protection, rotation, monitoring, and a defined retirement process."
      ],
      takeaways: ["Manage identities from role definition through deprovisioning.", "Revoke access promptly after role changes or departures.", "Give service identities an owner, purpose, limited scope, and lifecycle."]
    },
    {
      title: "Identification, authentication, and MFA",
      paragraphs: [
        "Identification is the claimed account or identity; authentication verifies the claim; authorization determines allowed actions; accounting records activity. Authentication factors are something you know (password or PIN), have (token or device), or are (biometric). Multi-factor authentication (MFA) combines different factor categories, so two passwords are not MFA.",
        "Use unique accounts and approved authentication methods. Password managers help create unique credentials; rate limits, secure recovery, and phishing-resistant methods can reduce account takeover risk. Biometrics are sensitive identifiers and should be handled under policy. Authentication proves control of an identity factor, not that every later action is authorized or safe."
      ],
      takeaways: ["Authentication, authorization, and accounting answer different questions.", "MFA requires distinct factor categories.", "Secure account recovery and protect authentication secrets."]
    },
    {
      title: "Authorization models and access decisions",
      paragraphs: [
        "Least privilege grants only the permissions needed for assigned duties; need to know limits access to specific information required for a task. Role-based access control (RBAC) assigns permissions to job roles; attribute-based access control (ABAC) evaluates subject, resource, action, and context. Discretionary access control (DAC) lets an authorized owner grant access; mandatory access control (MAC) enforces centrally defined policy, often using labels and clearances.",
        "Use separation of duties to divide sensitive steps, such as requesting and approving a payment. Use dual control when an action requires two people together. Access decisions should be approved, logged, periodically reviewed, and changed when risk or responsibilities change. Emergency access should be time-limited, monitored, and reviewed after use."
      ],
      takeaways: ["Choose an access model that fits the resource and policy.", "Least privilege and need to know reduce unnecessary exposure.", "Separate incompatible tasks and review exceptions."]
    },
    {
      title: "Authentication services and identity federation",
      paragraphs: [
        "Single sign-on (SSO) lets a user authenticate through a trusted identity provider and access connected services without repeatedly entering credentials. Federation establishes trust between organizations or systems so an identity assertion can be accepted across a boundary. Both improve usability but make the identity provider and its configuration high-value security dependencies.",
        "Protect identity providers with strong authentication, carefully scoped administrator roles, secure recovery, monitoring, and tested availability plans. Validate relying-party configuration, certificate or token trust, audience, and session controls. SSO does not automatically grant unlimited access: each application still makes authorization decisions and should enforce least privilege."
      ],
      takeaways: ["SSO is a sign-in experience; federation is trust across identity domains.", "Protect identity providers as critical infrastructure.", "Applications still need their own authorization and monitoring."]
    },
    {
      title: "Physical access and access governance",
      paragraphs: [
        "Physical access controls protect facilities, equipment, and people. Examples include guards, badges, locks, barriers, cameras, visitor logs, escorts, and mantraps. Layer controls at site, building, room, and cabinet boundaries. Prevent tailgating without creating unsafe conditions, and provide controlled access for visitors, contractors, and emergency responders.",
        "An access review confirms that permissions remain appropriate and are supported by an owner and business need. Reconcile physical badges, logical accounts, privileged access, and third-party access when people change roles or leave. Investigate access anomalies and preserve audit records according to policy. IAM frameworks and tools can automate workflows, but owners remain responsible for approving and validating access."
      ],
      takeaways: ["Layer physical controls and manage visitors deliberately.", "Review logical, privileged, and physical access throughout its lifecycle.", "Automation supports but does not replace accountable approval."]
    }
  ],
  network: [
    {
      title: "Network foundations and communication models",
      paragraphs: [
        "The OSI model separates communication into physical, data-link, network, transport, session, presentation, and application layers. TCP/IP groups these functions into link, internet, transport, and application layers. Models help locate where a protocol or control operates; real products may implement functions across several layers.",
        "IP addresses identify interfaces for routing: IPv4 uses 32-bit addresses and IPv6 uses 128-bit addresses. TCP provides connection-oriented delivery with sequencing and reliability; UDP has lower overhead but does not provide the same delivery guarantees. Ports identify application endpoints on a host. A familiar port number is only a convention and does not prove that the service is legitimate or secure."
      ],
      takeaways: ["Use layered models to reason about communication and controls.", "Distinguish IP addressing, transport behavior, and application services.", "Restrict exposed ports and verify the service behind them."]
    },
    {
      title: "Network devices, protocols, and defensive controls",
      paragraphs: [
        "Switches forward local frames, routers connect IP networks, and firewalls enforce traffic policy between interfaces or zones. Proxies make requests on behalf of clients; network access control can evaluate a device before granting connectivity. IDS tools detect and alert; IPS tools may block activity. VPNs protect traffic across an untrusted path but do not make a compromised endpoint trustworthy.",
        "Use encrypted administration and communication such as SSH and HTTPS/TLS where appropriate; avoid sending sensitive credentials over cleartext protocols. Apply firewall rules based on source, destination, service, and business need. Monitor rule changes and logs, and test that controls block prohibited traffic without disrupting required services."
      ],
      takeaways: ["Know the purpose and limits of common network devices.", "IDS detects; IPS may take configured preventive action.", "Encryption in transit does not replace endpoint security or authorization."]
    },
    {
      title: "Wireless, embedded, and operational technology",
      paragraphs: [
        "Wi-Fi and Bluetooth provide convenient radio-based connectivity but introduce risks from weak configuration, rogue access points, unauthorized pairing, and signals extending beyond a facility. Use approved encryption, secure configuration, inventory, segmentation, and monitoring. Guest wireless should not provide an unrestricted path to sensitive internal systems.",
        "Internet of Things (IoT) devices and industrial control systems (ICS) can have limited resources, long service lives, specialized protocols, or safety and availability requirements. Identify owners and dependencies, change defaults, restrict management access, isolate devices, monitor unusual behavior, and plan vendor-supported patching or compensating controls. Coordinate changes with operational and safety owners before deployment."
      ],
      takeaways: ["Inventory wireless, IoT, and ICS assets and their owners.", "Isolate less-trusted and safety-critical devices appropriately.", "Plan security changes around operational and safety consequences."]
    },
    {
      title: "Secure network architecture and zero trust",
      paragraphs: [
        "Segmentation divides a network into zones and restricts unnecessary communication. VLANs provide logical separation at switching layers; firewall zones enforce policy between networks; micro-segmentation can restrict communication between individual workloads. A DMZ places externally reachable services behind controlled boundaries. Segmentation limits exposure and lateral movement but must be backed by correctly maintained rules.",
        "Defense in depth combines independent safeguards. Zero trust avoids granting trust solely because a user or device is inside a network; access decisions consider identity, device posture, resource, and context and may be reassessed during a session. Apply least privilege, verify requests, protect control planes, and monitor policy outcomes. AI development and production environments should be separated where data sensitivity or risk requires it."
      ],
      takeaways: ["Segment by trust, sensitivity, and business function.", "Zero trust is a continuing access approach, not a single product.", "Review network rules and verify segmentation works as designed."]
    },
    {
      title: "Cloud characteristics and shared responsibility",
      paragraphs: [
        "Cloud computing commonly offers on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. Deployment models include public, private, community, and hybrid cloud. Service models include IaaS (customer manages more of the stack), PaaS (provider manages the platform), and SaaS (provider delivers a managed application); the precise responsibility boundary depends on the service and contract.",
        "The shared responsibility model divides duties between provider and customer. Providers may secure facilities and underlying infrastructure, while customers remain responsible for identities, data, configuration, workload use, and other controls assigned to them. Misconfigured storage, excessive permissions, exposed management interfaces, and unclear logs are common customer-side risks. Confirm responsibilities, region and data handling, availability, incident notification, and exit arrangements."
      ],
      takeaways: ["Know cloud characteristics, deployment models, and service models.", "Customer responsibilities do not disappear in SaaS or outsourced services.", "Verify configuration, identity, data protection, monitoring, and contract boundaries."]
    }
  ],
  operations: [
    {
      title: "Data security and information handling",
      paragraphs: [
        "Classify information according to sensitivity, business value, and legal or contractual requirements; labels communicate how it should be handled. Apply controls through the data lifecycle: collection, use, storage, transfer, retention, archival, and disposal. Masking or tokenization can reduce exposure in non-production or shared contexts, but the original data and mappings still require protection.",
        "Minimize unnecessary collection and copies, restrict access, use approved transfer channels, and follow retention schedules. Sanitization makes data unrecoverable from media using a method suitable to its type and sensitivity; deletion alone may not remove recoverable content. Document handling and disposal when policy requires it, including with cloud and supplier-held data."
      ],
      takeaways: ["Classification and labels guide handling requirements.", "Protect data at rest, in transit, and during use.", "Masking reduces exposure but does not eliminate all re-identification risk.", "Sanitize media using an approved method appropriate to its sensitivity."]
    },
    {
      title: "Cryptography and protection of data",
      paragraphs: [
        "Encryption transforms readable data into ciphertext using keys. Symmetric encryption uses a shared secret and is efficient for bulk data; asymmetric cryptography uses a public/private key pair for functions such as key establishment and signatures. Key management—generation, storage, access, rotation, backup, and destruction—is essential; an algorithm cannot compensate for exposed keys.",
        "A cryptographic hash produces a fixed-size digest that can help detect changes but does not conceal data. A digital signature can support integrity and signer authenticity, but does not by itself provide confidentiality. Use approved protocols and algorithms, protect certificates and private keys, and follow organizational policy. Quantum-resistant cryptography is intended to address future risks from quantum-capable attacks; adoption should follow standards and migration guidance rather than improvised algorithms."
      ],
      takeaways: ["Encryption protects confidentiality; hashing detects changes; signatures support integrity and authenticity.", "Secure key management is part of cryptographic security.", "Use approved algorithms and plan cryptographic migrations responsibly."]
    },
    {
      title: "Logging, monitoring, and event triage",
      paragraphs: [
        "Logs record events such as authentication, administrative changes, network activity, and application errors. Centralized monitoring and SIEM tools collect and correlate events to help analysts identify patterns across systems. Protect log access and integrity, synchronize clocks, define retention, and collect enough context to support investigation without retaining data beyond policy.",
        "An alert is a signal, not proof of an incident. Triage validates the source and context, correlates related events, assesses severity and business impact, and follows escalation criteria. Prioritize events using defined use cases and service criticality. AI-assisted analytics can surface anomalies and reduce repetitive work, but analysts must validate evidence, account for false positives and blind spots, and retain human oversight for consequential decisions."
      ],
      takeaways: ["Collect useful, protected, time-aligned logs from appropriate sources.", "Correlate events and triage by credibility, severity, and impact.", "Treat automated findings as leads to validate, not conclusive proof."]
    },
    {
      title: "Threat actors, intelligence, and threat frameworks",
      paragraphs: [
        "Threat actors may include cybercriminals, nation-state groups, hacktivists, insiders, or opportunists; their capabilities, access, and motivations differ. Threat intelligence adds context about actors, tactics, indicators, and likely targets. Assess the relevance, timeliness, source reliability, and confidence of intelligence before using it to make decisions.",
        "Threat frameworks provide structured ways to describe adversary behavior and organize defensive analysis. For example, MITRE ATT&CK catalogs tactics and techniques observed in real-world behavior; it is not a checklist that proves an attack occurred. Use framework mappings to improve detection and communicate gaps, then prioritize mitigations based on local assets, exposure, and risk. Protect sensitive intelligence and avoid treating an indicator as a complete picture of a threat."
      ],
      takeaways: ["Actor type and motivation help frame—but do not prove—risk.", "Threat intelligence requires context, confidence, and timely validation.", "Frameworks organize observations; they do not replace investigation."]
    },
    {
      title: "Incident response and evidence handling",
      paragraphs: [
        "An incident response plan defines roles, authority, communications, severity criteria, escalation, and coordination with legal, privacy, operations, and external parties. Responders identify and validate events, contain harm, preserve relevant evidence, eradicate causes, recover trusted services, and capture lessons learned. Follow approved playbooks, document decisions and timestamps, and communicate through authorized channels.",
        "Containment limits spread; eradication removes causes and persistence; recovery returns systems to trusted operation and monitors for recurrence. Evidence may be volatile, so actions should be coordinated with trained responders. Preserve originals where possible, record collection details and transfers, maintain chain of custody, and avoid unnecessary changes to affected systems. Report suspected incidents promptly rather than trying to investigate beyond your role."
      ],
      takeaways: ["Follow the incident response plan and escalation path.", "Distinguish containment, eradication, and recovery.", "Preserve evidence integrity and document who handled it."]
    },
    {
      title: "Exercises, readiness, and security testing",
      paragraphs: [
        "Exercises test whether people and processes can perform under realistic conditions. A tabletop discussion walks through roles and decisions; a functional or technical exercise tests actions and coordination; recovery tests verify restoration objectives. Record observations, assign corrective owners, and repeat tests after meaningful changes. Exercises should have clear objectives and avoid unnecessary disruption.",
        "Security readiness testing can include red teaming (simulated attacker perspective), blue teaming (defense and response), and purple teaming (collaborative learning). Application testing may include vulnerability scanning, static analysis of code, dynamic testing of running applications, and threat modeling during design. Physical tests may assess controls through authorized scenarios such as phishing simulations, tailgating attempts, or impersonation. Obtain written authorization, define scope and safety limits, protect test data, and report findings through approved channels."
      ],
      takeaways: ["Test people, technology, recovery, and coordination against explicit objectives.", "Know the distinction among red, blue, and purple team activities.", "Use static, dynamic, scanning, and threat-modeling methods appropriately.", "Physical and social-engineering tests require authorization and safeguards."]
    }
  ]
};

export const securityPlusDomains = [
  { id: "sp-threats", number: "01", name: "Threats, Vulnerabilities & Mitigations", shortName: "Threats & mitigations", summary: "Analyze attack paths, weaknesses, indicators, and layered defensive responses.", topics: ["Threat actors and vectors", "Vulnerability and exposure management", "Indicators and attack techniques", "Mitigation and validation"] },
  { id: "sp-architecture", number: "02", name: "Security Architecture", shortName: "Architecture", summary: "Apply secure design to networks, cloud services, endpoints, and identity boundaries.", topics: ["Secure network design", "Cloud and virtualization", "Zero trust and segmentation", "Resilient infrastructure"] },
  { id: "sp-implementation", number: "03", name: "Security Implementation", shortName: "Implementation", summary: "Select and deploy appropriate security controls across infrastructure and applications.", topics: ["Identity and access", "Cryptography and PKI", "Secure protocols", "Application and endpoint controls"] },
  { id: "sp-operations", number: "04", name: "Security Operations & Incident Response", shortName: "Operations & response", summary: "Monitor environments, investigate events, and coordinate incident handling and recovery.", topics: ["Logging and detection", "Incident response", "Forensics and evidence", "Resilience and recovery"] },
  { id: "sp-governance", number: "05", name: "Governance, Risk & Compliance", shortName: "Governance & risk", summary: "Connect security decisions to risk, policy, third parties, and compliance obligations.", topics: ["Risk analysis and treatment", "Policies and control selection", "Third-party risk", "Audit and compliance"] }
];
