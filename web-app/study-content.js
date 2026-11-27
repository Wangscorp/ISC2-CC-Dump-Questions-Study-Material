export const lessons = {
  principles: [
    {
      title: "Information assurance and the CIA triad",
      paragraphs: [
        "Information assurance is the practice of protecting information and systems so an organization can rely on them. Confidentiality limits access and disclosure to authorized people; integrity protects information from unauthorized alteration or destruction; availability keeps information and services usable when needed. A single event may affect more than one objective, so identify what actually happened before choosing a control.",
        "Authentication verifies an asserted identity. Authorization determines what that authenticated identity can do. Accountability links actions to an identifiable subject through controls such as individual accounts, protected audit logs, and review. Non-repudiation provides evidence that helps prevent a party from credibly denying an action."
      ],
      takeaways: ["Confidentiality: prevent unauthorized disclosure.", "Integrity: protect accuracy and authorized modification.", "Availability: provide timely, reliable access.", "Authentication comes before authorization."]
    },
    {
      title: "Risk management",
      paragraphs: [
        "Risk describes the possibility of harm when a threat can exploit a vulnerability and cause an impact. Risk assessment identifies assets, threats, weaknesses, likelihood, and consequences so decision-makers can prioritize. Qualitative analysis uses descriptive scales such as low, medium, and high; quantitative analysis estimates risk numerically, often using financial values when credible data exists.",
        "Common risk treatments are avoidance (stop the activity that creates the risk), mitigation (reduce likelihood or impact), transfer or sharing (allocate some consequences through an arrangement such as insurance), and acceptance (knowingly retain the risk within authorized tolerance). A treatment should have an owner and be reviewed as conditions change."
      ],
      takeaways: ["A threat may exploit a vulnerability; impact describes the harm.", "Choose qualitative or quantitative methods to fit the available evidence.", "Risk acceptance is a documented decision, not an absence of thought."]
    },
    {
      title: "Controls, governance, and ethics",
      paragraphs: [
        "Security controls are safeguards selected to manage risk. Administrative controls govern people and processes; technical controls use hardware or software; physical controls protect facilities and tangible assets. Controls can also be classified by function: preventive, detective, corrective, deterrent, recovery, or compensating. A defense-in-depth strategy layers independent controls instead of relying on one barrier.",
        "Governance establishes direction and oversight. Policies state high-level management intent; standards set mandatory requirements; procedures provide required steps; guidelines offer recommended practices. Laws and regulations create external obligations. Security professionals should act honestly, protect the public, provide diligent service, and advance and protect the profession in keeping with the ISC2 Code of Ethics."
      ],
      takeaways: ["Select controls according to risk, business needs, and applicable obligations.", "A procedure explains how; a policy explains what and why.", "Ethical duties apply even when a shortcut seems convenient."]
    }
  ],
  continuity: [
    {
      title: "Business continuity and impact analysis",
      paragraphs: [
        "Business continuity planning prepares an organization to keep its most important services operating during a disruption. A business impact analysis identifies critical activities, their dependencies, and the consequences of interruption. It helps leadership set recovery priorities and targets; it is not itself a technology recovery procedure.",
        "Recovery Time Objective (RTO) is the target time for restoring a function or service. Recovery Point Objective (RPO) is the maximum acceptable period of data loss, expressed as time. Alternate sites may be hot (ready quickly with substantial equipment), warm (partly equipped), or cold (space and basic facilities requiring more setup)."
      ],
      takeaways: ["Prioritize business services and dependencies before selecting recovery measures.", "RTO is about time to restore; RPO is about tolerated data loss.", "Backups support recovery but do not replace a tested continuity plan."]
    },
    {
      title: "Incident response",
      paragraphs: [
        "Incident response is a coordinated process for handling suspected or confirmed security events. Organizations prepare roles, communication routes, tools, and evidence procedures in advance. Responders identify and analyze events, contain affected systems, eradicate causes, recover services, and capture lessons learned. Exact phase names vary by framework, but controlling impact and preserving reliable evidence remain important.",
        "Containment limits spread or damage; eradication removes the threat and its persistence; recovery restores systems to trusted operation and monitors them for recurrence. Responders should document decisions and preserve evidence according to policy and applicable law. Tabletop discussions and technical exercises reveal gaps before a real incident."
      ],
      takeaways: ["Follow the organization's approved response plan and escalation path.", "Containment is not the same as eradication or recovery.", "Record actions and preserve evidence carefully."]
    },
    {
      title: "Disaster recovery and plan testing",
      paragraphs: [
        "Disaster recovery (DR) focuses on restoring technology services, data, and infrastructure after a major interruption. Business continuity is broader: it addresses how essential organizational work continues. The plans should fit together and specify owners, dependencies, communication, alternate arrangements, and recovery priorities.",
        "Regular tests, from document reviews to tabletop exercises and technical recovery tests, validate that people understand their roles and that assumptions remain realistic. A successful backup job alone does not demonstrate that data can be restored within the required RTO or RPO. Record findings, assign corrective actions, and retest important changes."
      ],
      takeaways: ["BC supports essential operations; DR restores technology.", "Test restoration and dependencies, not only backup creation.", "Update plans when systems, staff, suppliers, or priorities change."]
    }
  ],
  access: [
    {
      title: "Identity, authentication, and authorization",
      paragraphs: [
        "Identification is the claimed identity, such as a username. Authentication checks that claim using one or more factors: something you know (a password or PIN), something you have (a token or device), or something you are (a biometric). Multi-factor authentication requires different factor types; two passwords are still one type of factor.",
        "Authorization grants a verified identity specific permissions. Access should follow least privilege: users and processes receive only the minimum permissions needed for their work. Account provisioning, role changes, periodic access reviews, and timely deprovisioning help keep permissions appropriate over time."
      ],
      takeaways: ["Identify, authenticate, then authorize.", "MFA combines distinct factor categories.", "Remove unnecessary permissions and disable access when no longer needed."]
    },
    {
      title: "Access control models and accountability",
      paragraphs: [
        "Discretionary Access Control (DAC) lets an object's owner decide who may access it. Mandatory Access Control (MAC) uses centrally enforced policy, often with labels and clearances. Role-Based Access Control (RBAC) assigns permissions to job roles; Attribute-Based Access Control (ABAC) evaluates attributes such as user, resource, action, and context.",
        "Separation of duties divides sensitive work so one person cannot complete every critical step alone. Individual accounts and audit trails support accountability. Shared accounts weaken the ability to attribute actions and should be avoided or tightly controlled when a technical exception makes them unavoidable."
      ],
      takeaways: ["Select the model that fits the organization's policy and operating context.", "Separate request, approval, and execution for sensitive tasks where appropriate.", "Access decisions and changes should be reviewable."]
    },
    {
      title: "Physical access controls",
      paragraphs: [
        "Physical controls protect people, facilities, equipment, and media. Examples include fences, doors, locks, guards, lighting, cameras, badge readers, and barriers. A mantrap uses a controlled space between doors to regulate entry and reduce tailgating. Visitor sign-in, escort rules, and badge return support a complete facility access process.",
        "Effective protection uses layers: discourage unauthorized entry, detect attempts, delay an intruder, and enable a response. Select controls based on the asset and threat. Physical safeguards and logical account controls complement one another: a secure server room does not replace access permissions, and a password does not stop someone from removing an unprotected device."
      ],
      takeaways: ["Physical controls protect physical spaces and assets.", "Layer deterrence, detection, delay, and response.", "Review both physical entry and logical access."]
    }
  ],
  network: [
    {
      title: "Network foundations and devices",
      paragraphs: [
        "The OSI reference model separates communication into physical, data-link, network, transport, session, presentation, and application layers. It is a learning model for understanding where protocols and controls operate. Switches commonly forward local frames, routers forward packets between IP networks, and firewalls enforce traffic rules between defined zones.",
        "A network design should document trusted boundaries, services, data flows, and management paths. Segmentation separates systems with different purposes or risk levels; a DMZ is a controlled zone for services that must be reachable from less-trusted networks. Segmentation reduces unnecessary connectivity, but rules must still be reviewed and monitored."
      ],
      takeaways: ["Routers connect IP networks; switches commonly connect local devices.", "Place public services in controlled zones rather than exposing internal networks.", "Segmentation limits paths and blast radius; it does not eliminate risk."]
    },
    {
      title: "Protocols, threats, and defensive tools",
      paragraphs: [
        "Protocols define how systems communicate. Prefer secure protocols such as SSH for remote administration and HTTPS for web traffic; insecure alternatives can expose credentials or data. Know that services use ports, but a port number alone does not prove a service is safe. Encrypt sensitive traffic and restrict management services to authorized paths.",
        "An IDS detects suspicious activity and raises alerts; an IPS can take configured action to block it. Firewalls enforce traffic policy, while network access control can evaluate devices seeking to connect. Denial-of-service attacks target availability; phishing manipulates people; on-path attacks intercept or alter communications. Choose defensive measures that address the threat and verify their operation."
      ],
      takeaways: ["Use encrypted protocols for sensitive communication.", "Detection, prevention, and access control are related but distinct functions.", "Map threats to the security objective and control they affect."]
    },
    {
      title: "Cloud and network service models",
      paragraphs: [
        "Cloud service models divide responsibilities differently. IaaS supplies configurable computing infrastructure; PaaS supplies a managed application platform; SaaS delivers a ready-to-use application. Customers remain responsible for their data, identities, configuration, and appropriate use even when a provider operates much of the underlying service.",
        "Public, private, community, and hybrid describe cloud deployment arrangements. A VPN can protect a connection across an untrusted network, but it does not automatically make a device or user trustworthy. Apply identity controls, least privilege, secure configuration, monitoring, and segmentation to cloud and on-premises environments alike."
      ],
      takeaways: ["Understand the customer/provider responsibility boundary.", "A VPN protects a connection; it does not replace endpoint or identity security.", "Cloud deployments still require access control, monitoring, and configuration."]
    }
  ],
  operations: [
    {
      title: "Data handling and information lifecycle",
      paragraphs: [
        "Data owners or authorized governance teams classify information according to its sensitivity and business or legal requirements. Classification guides who may access data and how it should be stored, transmitted, retained, and disposed of. Labels help people recognize those requirements; a label without appropriate handling does not protect the data.",
        "Protect data throughout its lifecycle: creation or collection, use, storage, sharing, retention, and secure disposal. Minimize unnecessary copies and access, use approved channels, and follow retention rules. Choose sanitization or destruction methods suitable for the medium and sensitivity, and document disposal where policy requires it."
      ],
      takeaways: ["Classification informs protection and handling requirements.", "Protect data in transit, at rest, and during use.", "Dispose of media using an approved method appropriate to its sensitivity."]
    },
    {
      title: "Cryptography, logging, and monitoring",
      paragraphs: [
        "Cryptography supports confidentiality, integrity, authentication, and non-repudiation when correctly selected and implemented. Symmetric encryption is efficient for bulk data; asymmetric techniques support uses such as key establishment and digital signatures. Hash functions produce a fixed-size digest and can help detect changes, but a hash alone is not encryption.",
        "Logs provide records of events such as sign-ins, configuration changes, and security alerts. Central collection helps correlate activity across systems. Restrict access to logs, protect their integrity, use reliable timestamps, and define retention. Monitoring reviews events for patterns that need investigation; an alert is a signal to validate, not proof by itself."
      ],
      takeaways: ["Encryption protects confidentiality; hashing can help verify integrity.", "Digital signatures support integrity and authenticity, not secrecy by themselves.", "Protect and review logs so they remain useful evidence."]
    },
    {
      title: "Configuration and operational security",
      paragraphs: [
        "Configuration management maintains approved system settings and records changes over time. A secure baseline defines a known starting configuration. Change management assesses proposed changes, obtains appropriate approval, tests impact, schedules deployment, and prepares recovery steps. Patch management prioritizes and applies vendor fixes based on risk and operational needs.",
        "Security awareness, acceptable-use rules, backup procedures, and clear reporting channels help employees make safer decisions. Operational safeguards should be assigned owners, measured, reviewed, and improved. A control that exists only in documentation but is not implemented, maintained, or tested may not reduce risk as intended."
      ],
      takeaways: ["Use baselines and controlled changes to reduce configuration drift.", "Prioritize patches according to exposure and impact.", "Train people on practical actions and how to report concerns."]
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
