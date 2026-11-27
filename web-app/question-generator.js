import { domains } from "./question-bank.js";
import { securityPlusDomains } from "./study-content.js";

const settings = [
  "regional hospital", "online retailer", "university", "financial services firm",
  "cloud provider", "manufacturing company", "government agency", "remote-work business",
  "software company", "regional utility"
];

const roles = [
  "security analyst", "system administrator", "network engineer", "risk manager",
  "incident responder", "security architect", "operations specialist", "auditor",
  "cloud engineer", "application owner"
];

const promptForms = [
  (setting, role, application) => `At ${setting}, a ${role} needs to ${application}. Which security concept is the best fit?`,
  (setting, role, application) => `${setting[0].toUpperCase()}${setting.slice(1)} is planning controls to ${application}. Which concept most directly supports that objective?`,
  (setting, role, application) => `During a review at ${setting}, the stated requirement is to ${application}. Which concept does that requirement describe?`,
  (setting, role, application) => `A ${role} at ${setting} is asked how to ${application}. Which security concept should they apply?`,
  (setting, role, application) => `The security team for ${setting} wants to ${application}. Which concept is most relevant?`
];

const ccSources = {
  principles: "Security Principles.pdf",
  continuity: "Risk Management.pdf",
  access: "Access Control Concepts.pdf",
  network: "Network Security.pdf",
  operations: "Security Operations.pdf"
};

const ccRows = {
  principles: [
    ["confidentiality", "CIA triad", "Confidentiality", "Confidentiality prevents unauthorized disclosure of information. Access restrictions, encryption, and careful handling can help protect it.", "prevent sensitive information from being disclosed to unauthorized people"],
    ["integrity", "CIA triad", "Integrity", "Integrity protects the accuracy and completeness of information and prevents unauthorized modification or destruction.", "keep information accurate and protected from unauthorized changes"],
    ["availability", "CIA triad", "Availability", "Availability means information and services are accessible to authorized users when needed.", "keep essential systems and information accessible to authorized users"],
    ["authentication", "Identity and access", "Authentication", "Authentication verifies that a user or system is the identity it claims to be.", "verify a user's claimed identity before granting access"],
    ["authorization", "Identity and access", "Authorization", "Authorization determines which actions an authenticated identity is permitted to perform.", "limit an authenticated user's actions to approved permissions"],
    ["non-repudiation", "Information assurance", "Non-repudiation", "Non-repudiation uses evidence, such as a properly managed digital signature, to help prevent a party from denying an action.", "provide evidence that a specific party performed or approved an action"],
    ["threat", "Risk management", "Threat", "A threat is a potential cause of harm, such as a malicious actor, human error, equipment failure, or natural event.", "identify a potential cause of harm to an asset or system"],
    ["vulnerability", "Risk management", "Vulnerability", "A vulnerability is a weakness that a threat could exploit, such as an unpatched flaw or an inadequate process.", "identify a weakness that could be exploited by a threat"],
    ["risk", "Risk management", "Risk", "Risk is the possibility of harm when a threat may exploit a vulnerability and produce an impact.", "evaluate the possibility and consequences of a threat exploiting a weakness"],
    ["impact", "Risk management", "Impact", "Impact is the magnitude of harm or consequence if a threat successfully affects an asset or activity.", "estimate the harm that could result if an adverse event occurs"],
    ["likelihood", "Risk management", "Likelihood", "Likelihood estimates the chance that a threat event will occur or exploit a vulnerability in a given environment.", "estimate how probable a threat event is in the current environment"],
    ["risk tolerance", "Risk management", "Risk tolerance", "Risk tolerance is the amount and type of risk an organization is willing to accept while pursuing its objectives.", "set the level of risk an organization is willing to retain"],
    ["qualitative risk analysis", "Risk assessment", "Qualitative risk analysis", "Qualitative analysis ranks risk using descriptive scales such as low, medium, and high rather than precise monetary estimates.", "prioritize risks using descriptive ratings when exact financial data is unavailable"],
    ["quantitative risk analysis", "Risk assessment", "Quantitative risk analysis", "Quantitative analysis uses numerical values to estimate likelihood and impact, often including monetary loss estimates.", "estimate risk using numerical values and credible loss data"],
    ["risk avoidance", "Risk treatment", "Risk avoidance", "Risk avoidance removes the activity or exposure that creates a risk, for example by discontinuing a risky service.", "eliminate an exposure by stopping the activity that creates it"],
    ["risk mitigation", "Risk treatment", "Risk mitigation", "Risk mitigation reduces the likelihood or impact of a risk through safeguards while the organization continues the activity.", "reduce the likelihood or impact of a risk with safeguards"],
    ["risk transfer", "Risk treatment", "Risk transfer", "Risk transfer or sharing allocates some consequences to another party through an arrangement such as insurance or a contract.", "share or reallocate some financial consequences of a risk"],
    ["risk acceptance", "Risk treatment", "Risk acceptance", "Risk acceptance is an informed decision by an authorized owner to retain a risk within the organization's tolerance.", "formally retain a known risk within approved tolerance"],
    ["administrative control", "Security controls", "Administrative control", "Administrative controls use policies, procedures, training, and governance to direct people's security behavior.", "guide people's security behavior through policy, procedure, or training"],
    ["technical control", "Security controls", "Technical control", "Technical controls are implemented through hardware, software, or firmware, such as access enforcement or encryption.", "enforce security requirements through hardware or software"],
    ["physical control", "Security controls", "Physical control", "Physical controls protect people, facilities, equipment, and media using tangible safeguards such as locks or guards.", "protect a facility or physical asset with a tangible safeguard"],
    ["preventive control", "Control functions", "Preventive control", "A preventive control is intended to stop or reduce the chance of an unwanted event before it occurs.", "block an unwanted action before it succeeds"],
    ["detective control", "Control functions", "Detective control", "A detective control identifies or alerts on events that have occurred or are occurring, such as monitoring and alarms.", "identify or alert on suspicious activity that has occurred"],
    ["defense in depth", "Security strategy", "Defense in depth", "Defense in depth uses multiple layers of safeguards so a single control failure does not expose an asset by itself.", "use multiple protective layers so one control failure does not expose an asset"],
    ["separation of duties", "Security strategy", "Separation of duties", "Separation of duties divides sensitive tasks among people so no single person controls every critical step.", "require more than one person to complete a sensitive process"]
  ],
  continuity: [
    ["business continuity plan", "Business continuity", "Business continuity plan (BCP)", "A BCP coordinates how the organization maintains prioritized business functions during and after a disruption.", "continue essential business functions during a disruption"],
    ["business impact analysis", "Business continuity", "Business impact analysis (BIA)", "A BIA identifies critical functions, dependencies, and the consequences of interruption to set recovery priorities.", "identify critical functions and prioritize them by interruption impact"],
    ["recovery time objective", "Recovery objectives", "Recovery Time Objective (RTO)", "RTO is the target time within which a service or function should be restored after disruption.", "set the target time for restoring a disrupted service"],
    ["recovery point objective", "Recovery objectives", "Recovery Point Objective (RPO)", "RPO defines the maximum tolerable period of data loss, measured as time before the disruption.", "define how much recent data loss is tolerable, measured in time"],
    ["disaster recovery plan", "Disaster recovery", "Disaster recovery plan (DRP)", "A DRP provides procedures for restoring technology systems, data, and infrastructure after a major disruption.", "restore technology systems and data after a major disruption"],
    ["hot site", "Alternate recovery sites", "Hot site", "A hot site is an alternate facility with substantial equipment and services ready for rapid recovery.", "resume operations quickly at a fully equipped alternate facility"],
    ["warm site", "Alternate recovery sites", "Warm site", "A warm site has some equipment and services prepared but requires additional setup before full operation.", "resume operations at a partly equipped site that needs setup"],
    ["cold site", "Alternate recovery sites", "Cold site", "A cold site provides space and basic facilities but little preinstalled equipment, so recovery takes longer.", "use an alternate facility that has space but little preinstalled equipment"],
    ["tabletop exercise", "Plan testing", "Tabletop exercise", "A tabletop exercise is a discussion-based walkthrough that tests decisions, responsibilities, and plan understanding.", "discuss a simulated event to check roles and plan decisions"],
    ["recovery testing", "Plan testing", "Recovery test", "A recovery test validates that systems, data, dependencies, and people can meet recovery requirements.", "verify that systems and data can actually be restored within targets"],
    ["backup", "Resilience", "Backup", "A backup is a separate copy of data retained so it can be restored after loss, corruption, or disruption.", "restore information from a separately retained copy"],
    ["full backup", "Resilience", "Full backup", "A full backup copies all selected data at the time the backup is run.", "create a complete copy of all selected data"],
    ["incremental backup", "Resilience", "Incremental backup", "An incremental backup copies data changed since the most recent backup of any type.", "copy only changes made since the last backup"],
    ["differential backup", "Resilience", "Differential backup", "A differential backup copies data changed since the last full backup.", "copy changes made since the most recent full backup"],
    ["crisis communication", "Business continuity", "Crisis communication", "Crisis communication delivers timely, approved information to staff, customers, partners, and other stakeholders during a disruption.", "share timely and approved information with stakeholders during a disruption"],
    ["business continuity", "Business continuity", "Business continuity", "Business continuity is the capability to continue prioritized products and services at acceptable levels during a disruption.", "maintain prioritized products and services during disruption"],
    ["disaster recovery", "Disaster recovery", "Disaster recovery", "Disaster recovery restores technology and supporting infrastructure after an outage or disaster.", "recover technology infrastructure after an outage"],
    ["compliance obligation", "Governance and compliance", "Compliance obligation", "A compliance obligation is a binding legal, regulatory, contractual, or internal requirement that applies to an organization.", "identify a requirement the organization is required to meet"],
    ["maximum tolerable downtime", "Recovery objectives", "Maximum tolerable downtime (MTD)", "MTD is the longest duration a business process can be unavailable before its consequences become unacceptable.", "set the longest acceptable period that a process can remain unavailable"],
    ["risk appetite", "Risk governance", "Risk appetite", "Risk appetite describes the broad amount and type of risk leadership is willing to pursue or retain while meeting objectives.", "describe leadership's broad willingness to take risk"],
    ["risk assessment", "Risk governance", "Risk assessment", "Risk assessment identifies, analyzes, and prioritizes risk scenarios using context, likelihood, impact, and existing controls.", "identify and prioritize risk scenarios for an organization"],
    ["risk register", "Risk governance", "Risk register", "A risk register records risk scenarios, owners, treatment decisions, due dates, and residual exposure.", "track identified risks, accountable owners, and treatment status"],
    ["risk treatment plan", "Risk governance", "Risk treatment plan", "A risk treatment plan assigns actions, owners, and timelines for modifying risks and tracking residual exposure.", "assign owners and deadlines to actions that address assessed risks"],
    ["security framework", "Governance and compliance", "Security framework", "A security framework organizes practices and outcomes to help an organization manage and improve its security program.", "organize security practices and measure program improvement"],
    ["security policy", "Governance and compliance", "Security policy", "A security policy states management intent and required direction for protecting organizational information and systems.", "communicate management's required security direction"],
    ["security standard", "Governance and compliance", "Security standard", "A security standard defines mandatory, specific requirements that support an organization's policies.", "set mandatory security requirements for systems or teams"],
    ["regulatory obligation", "Governance and compliance", "Regulatory obligation", "A regulatory obligation is a binding requirement imposed by an applicable regulator or law.", "identify a binding external security or privacy requirement"],
    ["security awareness program", "Security culture", "Security awareness program", "A security awareness program builds role-appropriate knowledge, safe habits, and timely reporting across an organization.", "build security knowledge and reporting habits across staff"],
    ["key risk indicator", "Security metrics", "Key Risk Indicator (KRI)", "A KRI signals changing exposure or proximity to a defined risk threshold and supports timely decisions.", "report a change in risk exposure before a threshold is exceeded"],
    ["key performance indicator", "Security metrics", "Key Performance Indicator (KPI)", "A KPI measures progress or performance against a defined security objective.", "measure progress toward a defined security objective"],
    ["third-party risk assessment", "Third-party risk", "Third-party risk assessment", "A third-party risk assessment evaluates supplier access, controls, dependencies, and obligations before and during a relationship.", "evaluate security risks introduced by an external service provider"]
  ],
  access: [
    ["identification", "Identity and access", "Identification", "Identification is the identity a user or system presents, such as an individual account name.", "present a unique identity to a system"],
    ["authentication", "Identity and access", "Authentication", "Authentication verifies a claimed identity using one or more recognized factors.", "verify a claimed identity using approved factors"],
    ["authorization", "Identity and access", "Authorization", "Authorization determines what an authenticated identity is permitted to access or do.", "grant only approved actions to an authenticated identity"],
    ["accounting and accountability", "Identity and access", "Accounting and accountability", "Accounting records user activity so actions can be reviewed and attributed to responsible identities.", "record actions so they can be traced to responsible identities"],
    ["something you know", "Authentication factors", "Knowledge factor", "A knowledge factor is information the user knows, such as a password or PIN.", "verify identity with information the user knows"],
    ["something you have", "Authentication factors", "Possession factor", "A possession factor is an item controlled by the user, such as a hardware token or enrolled device.", "verify identity using a device or token the user possesses"],
    ["something you are", "Authentication factors", "Inherence factor", "An inherence factor uses a characteristic of the person, such as a fingerprint or other biometric.", "verify identity using a measured biometric characteristic"],
    ["multi-factor authentication", "Authentication factors", "Multi-factor authentication (MFA)", "MFA combines two or more distinct factor categories, not merely two credentials of the same type.", "require proof from two or more distinct authentication factor categories"],
    ["least privilege", "Access principles", "Least privilege", "Least privilege limits users and processes to the minimum permissions needed to perform their assigned tasks.", "give a user or process only the permissions needed for its task"],
    ["need to know", "Access principles", "Need to know", "Need to know limits access to specific information required for a person's current responsibilities.", "limit access to information required for current responsibilities"],
    ["discretionary access control", "Access control models", "Discretionary Access Control (DAC)", "DAC allows an object's owner or authorized controller to decide who may access that object.", "let an authorized resource owner grant access to an object"],
    ["mandatory access control", "Access control models", "Mandatory Access Control (MAC)", "MAC enforces centrally defined access rules, commonly using information labels and clearances.", "enforce centrally controlled access decisions based on policy labels"],
    ["role-based access control", "Access control models", "Role-Based Access Control (RBAC)", "RBAC assigns permissions to job roles and grants users access through their assigned roles.", "grant permissions according to an approved job role"],
    ["attribute-based access control", "Access control models", "Attribute-Based Access Control (ABAC)", "ABAC evaluates attributes about the subject, resource, action, and context to make access decisions.", "make access decisions using user, resource, action, and context attributes"],
    ["separation of duties", "Access principles", "Separation of duties", "Separation of duties distributes sensitive steps among different people to reduce error and misuse.", "require different people to perform sensitive approval and execution steps"],
    ["privileged access management", "Privileged accounts", "Privileged access management", "Privileged access management controls, monitors, and limits powerful administrative accounts and credentials.", "control and monitor powerful administrative accounts"],
    ["user provisioning", "Identity lifecycle", "User provisioning", "User provisioning creates or changes accounts and assigns approved access when a person or service needs it.", "create an account and grant formally approved access"],
    ["deprovisioning", "Identity lifecycle", "Deprovisioning", "Deprovisioning removes or disables access when it is no longer authorized or required.", "remove access promptly when it is no longer authorized"],
    ["access review", "Identity lifecycle", "Access review", "An access review checks whether existing permissions remain appropriate for the user's current responsibilities.", "confirm existing permissions still match current job duties"],
    ["single sign-on", "Authentication services", "Single sign-on (SSO)", "SSO allows a user to authenticate once with a trusted identity service and access multiple connected applications.", "use one trusted authentication session for multiple connected applications"],
    ["federated identity", "Authentication services", "Federated identity", "Federated identity lets separate organizations or services trust agreed identity assertions from an identity provider.", "accept identity assertions from a trusted external identity provider"],
    ["mantrap", "Physical access controls", "Mantrap", "A mantrap is a controlled entry space using interlocking access points to regulate entry and reduce tailgating.", "control entry through a space that prevents both doors opening together"],
    ["badge reader", "Physical access controls", "Badge reader", "A badge reader checks a credential at a physical entry point and can record or control access.", "check a presented credential before opening a secure physical entry"],
    ["tailgating prevention", "Physical access controls", "Tailgating prevention", "Tailgating prevention stops an unauthorized person from following an authorized person through a controlled entry.", "stop an unverified person following staff through a secured doorway"],
    ["visitor management", "Physical access controls", "Visitor management", "Visitor management records visitors, verifies their purpose, issues appropriate credentials, and controls escorting.", "register and control nonemployee access to a facility"]
  ],
  network: [
    ["router", "Network devices", "Router", "A router forwards packets between IP networks using network-layer addressing and routing information.", "forward traffic between separate IP networks"],
    ["switch", "Network devices", "Switch", "A network switch forwards frames within a local network, commonly using MAC addresses.", "forward local network frames toward the appropriate connected device"],
    ["firewall", "Network controls", "Firewall", "A firewall enforces traffic rules between network interfaces or zones according to configured policy.", "allow or deny network traffic according to security rules"],
    ["intrusion detection system", "Monitoring tools", "Intrusion Detection System (IDS)", "An IDS detects suspicious activity and generates alerts for investigation.", "detect suspicious network or system activity and alert analysts"],
    ["intrusion prevention system", "Monitoring tools", "Intrusion Prevention System (IPS)", "An IPS can detect suspicious traffic and take configured action to block or limit it.", "inspect traffic and automatically block activity matching prevention rules"],
    ["network access control", "Network controls", "Network Access Control (NAC)", "NAC evaluates users or device posture and applies policy before or during network access.", "check a user's device and apply access policy when joining a network"],
    ["network segmentation", "Secure architecture", "Network segmentation", "Network segmentation separates systems into zones and restricts unnecessary communication between them.", "isolate systems to limit unnecessary connectivity and lateral movement"],
    ["demilitarized zone", "Secure architecture", "Demilitarized Zone (DMZ)", "A DMZ is a controlled network zone for services that must communicate with less-trusted external networks.", "place public-facing services in a controlled zone separated from internal systems"],
    ["virtual private network", "Secure connectivity", "Virtual Private Network (VPN)", "A VPN creates a protected logical connection across an untrusted network, subject to endpoint and access controls.", "protect a remote connection across an untrusted network"],
    ["secure shell", "Network protocols", "Secure Shell (SSH)", "SSH provides encrypted remote administration and secure command-line communication.", "administer a remote system through an encrypted command-line session"],
    ["HTTPS and TLS", "Network protocols", "HTTPS with TLS", "HTTPS uses TLS to protect web communications in transit and help authenticate the server.", "protect web traffic in transit and authenticate the service"],
    ["domain name system", "Network protocols", "Domain Name System (DNS)", "DNS resolves human-readable domain names to network records such as IP addresses.", "resolve a requested domain name to the network address of a service"],
    ["network address translation", "Network addressing", "Network Address Translation (NAT)", "NAT translates network addresses between address spaces, commonly between private internal and public networks.", "translate addresses between an internal network and an external one"],
    ["virtual local area network", "Network architecture", "Virtual LAN (VLAN)", "A VLAN logically separates a switched network into distinct broadcast domains.", "separate devices into logical broadcast domains on shared switching infrastructure"],
    ["proxy server", "Network services", "Proxy server", "A proxy makes requests on behalf of clients and can apply policy, logging, or content controls.", "mediate client requests to external services and apply organizational rules"],
    ["load balancer", "Resilient network design", "Load balancer", "A load balancer distributes client requests among service instances to support performance and availability.", "distribute client requests across multiple service instances"],
    ["denial of service", "Network threats", "Denial-of-Service (DoS)", "A denial-of-service attack exhausts or disrupts a service so legitimate users cannot use it reliably.", "identify an attack intended to make a service unavailable"],
    ["on-path attack", "Network threats", "On-path attack", "An on-path attacker places themselves in a communication path to observe or alter traffic between parties.", "recognize an attacker intercepting communication between two endpoints"],
    ["phishing", "Network threats", "Phishing", "Phishing uses deceptive messages or sites to trick people into revealing information or taking unsafe actions.", "recognize a deceptive message designed to steal credentials or prompt unsafe action"],
    ["network access control list", "Network controls", "Access Control List (ACL)", "A network ACL is an ordered set of rules that permits or denies specified traffic.", "filter network traffic using explicit permit and deny rules"],
    ["cloud access security broker", "Cloud security", "Cloud Access Security Broker (CASB)", "A CASB provides visibility and policy enforcement for an organization's use of cloud services.", "monitor cloud service use and apply organizational security policy"],
    ["zero trust", "Secure architecture", "Zero trust", "Zero trust continuously evaluates access using identity, device, and context rather than trusting location alone.", "verify each access request instead of trusting it based only on network location"],
    ["bastion host", "Secure architecture", "Bastion host", "A bastion host is a hardened, monitored system that provides a controlled entry point for administrative access.", "provide a hardened and monitored gateway for administrative connections"],
    ["wireless encryption", "Wireless security", "Wireless encryption", "Modern wireless security protects the confidentiality and integrity of Wi-Fi traffic using approved protocols and strong configuration.", "protect wireless communications against unauthorized observation and access"],
    ["network monitoring", "Network operations", "Network monitoring", "Network monitoring observes traffic and device health to detect outages, anomalies, and security events.", "observe network behavior and raise alerts for anomalies or outages"],
    ["cloud computing characteristics", "Cloud security", "Cloud computing characteristics", "Cloud computing commonly provides on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.", "recognize the common characteristics that distinguish cloud services"],
    ["infrastructure as a service", "Cloud service models", "Infrastructure as a Service (IaaS)", "IaaS provides configurable compute, storage, and networking while the customer manages more of the operating environment.", "select a cloud model where the customer manages operating systems and workloads"],
    ["platform as a service", "Cloud service models", "Platform as a Service (PaaS)", "PaaS provides a managed platform for building and running applications, with the provider managing more of the underlying stack.", "select a managed platform for developing and running applications"],
    ["software as a service", "Cloud service models", "Software as a Service (SaaS)", "SaaS delivers a provider-managed application accessed by customers, who remain responsible for their data, identities, and use.", "use a provider-managed application while protecting customer data and access"],
    ["cloud deployment model", "Cloud service models", "Cloud deployment model", "Public, private, community, and hybrid describe different cloud deployment arrangements and tenancy patterns.", "distinguish public, private, community, and hybrid cloud arrangements"],
    ["cloud shared responsibility", "Cloud security", "Shared responsibility model", "The shared responsibility model assigns security duties between provider and customer according to the service and contract.", "identify which security duties belong to the cloud provider and customer"],
    ["ipv4 and ipv6", "Network concepts", "IPv4 and IPv6", "IPv4 uses 32-bit addresses and IPv6 uses 128-bit addresses; both identify network interfaces for communication.", "distinguish the address capacity and format of IPv4 and IPv6"],
    ["industrial control system", "Embedded systems", "Industrial Control System (ICS)", "ICS monitors or controls industrial processes and requires security decisions that account for safety and availability.", "protect a control environment without ignoring safety and uptime needs"]
  ],
  operations: [
    ["data classification", "Data handling", "Data classification", "Data classification groups information by sensitivity and business or legal requirements to guide protection.", "assign protection requirements based on information sensitivity"],
    ["data labeling", "Data handling", "Data labeling", "Data labeling visibly marks information with its classification so people can handle it appropriately.", "mark information so users can recognize its handling requirements"],
    ["data minimization", "Data handling", "Data minimization", "Data minimization limits collection and retention to information needed for a defined purpose.", "collect and retain only the information needed for a defined purpose"],
    ["data retention", "Data handling", "Data retention", "Data retention applies approved time periods for keeping records based on business, legal, and regulatory needs.", "keep records only for an approved business or legal retention period"],
    ["secure data disposal", "Data handling", "Secure data disposal", "Secure disposal renders information unrecoverable using an approved method appropriate to the media and sensitivity.", "make sensitive information unrecoverable when it is no longer required"],
    ["encryption at rest", "Cryptography", "Encryption at rest", "Encryption at rest protects stored information from disclosure if storage media or files are accessed improperly.", "protect stored data against unauthorized reading"],
    ["encryption in transit", "Cryptography", "Encryption in transit", "Encryption in transit protects information as it moves across networks between systems.", "protect information while it travels across a network"],
    ["symmetric encryption", "Cryptography", "Symmetric encryption", "Symmetric encryption uses a shared secret key for encryption and decryption and is efficient for bulk data.", "efficiently encrypt a large amount of data using a managed secret key"],
    ["asymmetric encryption", "Cryptography", "Asymmetric encryption", "Asymmetric cryptography uses a public and private key pair for functions such as key establishment and signatures.", "use a public and private key pair for secure key exchange or signatures"],
    ["cryptographic hash", "Cryptography", "Cryptographic hash", "A cryptographic hash produces a fixed-length digest that can help detect changes but does not encrypt data.", "compare a file with a trusted digest to detect unexpected changes"],
    ["digital signature", "Cryptography", "Digital signature", "A digital signature uses cryptography to support integrity and verify that a message was signed by the associated key holder.", "verify the integrity and signer association of a digital message"],
    ["public key infrastructure", "Cryptography", "Public Key Infrastructure (PKI)", "PKI manages certificates, keys, and trust relationships for public-key cryptographic services.", "manage certificates and trust for public-key cryptography"],
    ["certificate authority", "Cryptography", "Certificate Authority (CA)", "A CA issues and manages digital certificates that bind identities to public keys under defined trust rules.", "issue certificates that associate verified identities with public keys"],
    ["logging", "Monitoring", "Logging", "Logging records system and user events so activity can be monitored, investigated, and audited.", "record relevant system and user events for later review"],
    ["centralized log management", "Monitoring", "Centralized log management", "Centralized logging collects events from multiple systems to support correlation, retention, and investigation.", "correlate events from multiple systems in one protected location"],
    ["security information and event management", "Monitoring", "Security Information and Event Management (SIEM)", "A SIEM collects and correlates security events to identify patterns and support investigation.", "correlate security events from many sources to identify patterns"],
    ["alert triage", "Monitoring", "Alert triage", "Alert triage validates signals, determines severity and context, and prioritizes investigation.", "validate alerts and prioritize them by severity and context"],
    ["configuration baseline", "Configuration management", "Configuration baseline", "A configuration baseline documents an approved, secure starting state for a system or environment.", "define the approved secure starting configuration for a system"],
    ["change management", "Configuration management", "Change management", "Change management reviews, approves, tests, schedules, and documents changes to reduce avoidable disruption and risk.", "assess and approve system changes before controlled deployment"],
    ["patch management", "Configuration management", "Patch management", "Patch management evaluates, prioritizes, tests, and deploys vendor updates to address defects and vulnerabilities.", "prioritize and deploy updates that remediate known weaknesses"],
    ["hardening", "Configuration management", "System hardening", "System hardening reduces the attack surface by disabling unnecessary services and applying secure settings.", "reduce a system's attack surface by removing unnecessary features"],
    ["security awareness training", "Security policies", "Security awareness training", "Security awareness training teaches people to recognize risks and follow safe practices and reporting procedures.", "teach staff to recognize common risks and report them promptly"],
    ["acceptable use policy", "Security policies", "Acceptable Use Policy (AUP)", "An AUP defines permitted and prohibited use of organizational systems and resources.", "tell users what uses of organizational technology are allowed"],
    ["backup restoration test", "Resilience", "Backup restoration test", "A restoration test confirms that backed-up data is usable and can be recovered within required targets.", "verify that backed-up data can be restored successfully"],
    ["secure configuration review", "Configuration management", "Secure configuration review", "A secure configuration review compares deployed settings with approved requirements and investigates deviations.", "compare system settings against an approved secure baseline"],
    ["incident response plan", "Incident response", "Incident response plan", "An incident response plan assigns roles, authority, communications, and procedures for handling security incidents.", "coordinate roles and actions when a security incident occurs"],
    ["incident containment", "Incident response", "Containment", "Containment limits an incident's spread or impact while responders investigate and prepare remediation.", "limit an active incident's spread and impact"],
    ["incident eradication", "Incident response", "Eradication", "Eradication removes malware, unauthorized access, and other causes or persistence mechanisms from affected systems.", "remove the attacker's foothold and the underlying cause from affected systems"],
    ["incident recovery", "Incident response", "Incident recovery", "Incident recovery restores affected systems to trusted operation and monitors them for recurrence.", "restore affected systems to trusted operation and monitor them"],
    ["incident triage", "Incident response", "Incident triage", "Incident triage validates and prioritizes events by credibility, severity, urgency, and business impact.", "prioritize events according to credibility, severity, and urgency"],
    ["evidence preservation", "Incident response", "Evidence preservation", "Evidence preservation protects the integrity and traceability of information that may be needed for investigation.", "protect potential investigation evidence from alteration or loss"],
    ["threat actor motivation", "Threat intelligence", "Threat actor motivation", "Threat actors may be motivated by financial gain, espionage, ideology, disruption, or personal benefit.", "consider why an actor may target a system or organization"],
    ["cyber threat intelligence", "Threat intelligence", "Cyber threat intelligence", "Cyber threat intelligence provides contextual information about threats, actors, tactics, and indicators to inform defensive decisions.", "use contextual threat information to prioritize defensive actions"],
    ["threat framework", "Threat intelligence", "Threat framework", "A threat framework organizes observed adversary tactics and techniques to support analysis and defensive planning.", "map observed adversary behavior to a structured framework"],
    ["vulnerability scanning", "Security testing", "Vulnerability scanning", "Vulnerability scanning identifies potential weaknesses in systems or applications for validation and remediation.", "identify known weaknesses across authorized systems"],
    ["static application security testing", "Security testing", "Static Application Security Testing (SAST)", "SAST analyzes source code or binaries without executing the application to find potential defects.", "analyze application code without running it"],
    ["dynamic application security testing", "Security testing", "Dynamic Application Security Testing (DAST)", "DAST tests a running application from the outside to identify runtime weaknesses.", "test a running application for exploitable behavior"],
    ["threat modeling", "Security testing", "Threat modeling", "Threat modeling identifies assets, trust boundaries, threats, and mitigations during system design.", "identify design threats and mitigations before deployment"],
    ["red blue purple teaming", "Security readiness testing", "Red, blue, and purple teaming", "Red teams emulate adversaries, blue teams defend, and purple teaming coordinates learning between them.", "distinguish offensive simulation, defense, and collaborative improvement"],
    ["physical security testing", "Security readiness testing", "Physical security testing", "Authorized physical tests evaluate controls against scenarios such as tailgating, phishing, or impersonation.", "test physical and human controls within an approved scope"]
  ]
};

const plusRows = {
  "sp-threats": [
    ["advanced persistent threat", "Threat actors", "Advanced Persistent Threat (APT)", "An APT is a capable, persistent adversary that pursues objectives over an extended period using repeated, adaptive techniques.", "investigate a persistent, resourced adversary maintaining access over time"],
    ["supply chain attack", "Threat vectors", "Supply chain attack", "A supply chain attack compromises a trusted supplier, component, or update path to reach downstream organizations.", "assess risk introduced through trusted suppliers or software components"],
    ["zero-day vulnerability", "Vulnerability management", "Zero-day vulnerability", "A zero-day vulnerability is exploited before a broadly available patch or effective mitigation is established.", "respond to an exploited flaw that has no widely available fix"],
    ["common vulnerability scoring system", "Vulnerability management", "Common Vulnerability Scoring System (CVSS)", "CVSS provides standardized severity scores for vulnerabilities; the score is one input to, not a substitute for, contextual prioritization.", "compare vulnerability severity using a standardized scoring framework"],
    ["attack surface reduction", "Mitigation", "Attack surface reduction", "Attack surface reduction removes unnecessary exposure, services, privileges, and reachable interfaces that attackers could target.", "reduce reachable entry points and unnecessary exposed services"],
    ["web application firewall", "Defensive technologies", "Web Application Firewall (WAF)", "A WAF inspects HTTP application traffic and can block requests that match configured web attack patterns.", "filter malicious or policy-violating HTTP requests"],
    ["endpoint detection and response", "Defensive technologies", "Endpoint Detection and Response (EDR)", "EDR collects endpoint telemetry and supports detection, investigation, and response actions on endpoint devices.", "investigate endpoint activity and respond to suspicious behavior"],
    ["data loss prevention", "Data protection", "Data Loss Prevention (DLP)", "DLP detects and can restrict sensitive data transfers that violate defined handling policies.", "identify and control unauthorized movement of sensitive information"],
    ["indicator of compromise", "Threat intelligence", "Indicator of Compromise (IOC)", "An IOC is observable evidence, such as a hash or domain, associated with possible malicious activity.", "search systems for observable evidence associated with compromise"],
    ["threat hunting", "Threat intelligence", "Threat hunting", "Threat hunting proactively searches for hidden malicious activity that automated alerts may not have identified.", "proactively investigate systems for activity not already detected"]
  ],
  "sp-architecture": [
    ["zero trust architecture", "Secure design", "Zero trust architecture", "Zero trust architecture makes access decisions using identity, device posture, resource, and context rather than implicit network trust.", "continuously verify identities and device context for each access request"],
    ["microsegmentation", "Network architecture", "Microsegmentation", "Microsegmentation applies fine-grained security boundaries between workloads to limit lateral movement.", "restrict traffic between individual workloads inside a larger network"],
    ["software-defined networking", "Network architecture", "Software-Defined Networking (SDN)", "SDN separates network control from forwarding to enable centralized, programmable network policy.", "centrally program and apply network forwarding policy"],
    ["secure access service edge", "Cloud architecture", "Secure Access Service Edge (SASE)", "SASE combines network connectivity and cloud-delivered security services for distributed users and locations.", "apply integrated network and security services to distributed users"],
    ["cloud shared responsibility", "Cloud architecture", "Shared responsibility model", "The shared responsibility model divides security tasks between a cloud provider and its customer according to service type.", "determine which security tasks belong to the provider and which to the customer"],
    ["container isolation", "Virtualization", "Container isolation", "Container isolation uses runtime and host controls to limit how containerized workloads interact with each other and the host.", "limit interactions between container workloads and their host"],
    ["hypervisor security", "Virtualization", "Hypervisor security", "Hypervisor security protects the layer that hosts virtual machines through hardening, patching, and restricted administration.", "protect the virtualization layer that hosts multiple virtual machines"],
    ["high availability", "Resilience", "High availability", "High availability reduces service interruption using redundant components and failover arrangements.", "maintain service through component redundancy and failover"],
    ["fault tolerance", "Resilience", "Fault tolerance", "Fault tolerance allows a system to continue operating despite a defined component failure.", "continue operating when a component fails"],
    ["secure enclave", "Hardware security", "Secure enclave", "A secure enclave isolates sensitive computation and keys using hardware-supported protections.", "isolate sensitive operations and key material using hardware protections"]
  ],
  "sp-implementation": [
    ["mutual TLS", "Cryptography and protocols", "Mutual TLS (mTLS)", "mTLS uses certificates to authenticate both endpoints of a TLS connection.", "authenticate both a client and a server during a protected connection"],
    ["perfect forward secrecy", "Cryptography and protocols", "Perfect Forward Secrecy (PFS)", "PFS uses session key agreement so later compromise of a long-term key does not reveal previously recorded session traffic.", "protect past sessions if a long-term private key is later compromised"],
    ["certificate pinning", "PKI", "Certificate pinning", "Certificate pinning restricts a client to an expected certificate or public key, reducing reliance on the general trust store.", "limit a client to an expected server certificate or public key"],
    ["hardware security module", "Cryptography", "Hardware Security Module (HSM)", "An HSM is a hardened device for generating, protecting, and using cryptographic keys.", "protect cryptographic keys using a specialized tamper-resistant device"],
    ["key rotation", "Cryptography", "Key rotation", "Key rotation replaces cryptographic keys on a defined schedule or after suspected compromise.", "replace cryptographic keys periodically or after a security event"],
    ["secrets management", "Identity and access", "Secrets management", "Secrets management stores, distributes, rotates, and audits credentials and keys without embedding them in source code.", "securely store and rotate application credentials outside source code"],
    ["privileged access workstation", "Identity and access", "Privileged Access Workstation (PAW)", "A PAW is a hardened, dedicated endpoint used for sensitive administrative tasks.", "perform high-risk administrative work from a dedicated hardened device"],
    ["just-in-time access", "Identity and access", "Just-in-Time (JIT) access", "JIT access grants elevated privileges only when needed and for a limited, approved duration.", "grant temporary elevated permissions only for an approved task"],
    ["secure boot", "Endpoint security", "Secure Boot", "Secure Boot verifies signed boot components before execution to help prevent unauthorized startup code.", "verify boot components before allowing the operating system to start"],
    ["application allowlisting", "Application security", "Application allowlisting", "Application allowlisting permits execution only for explicitly approved software.", "prevent unapproved applications from executing on managed endpoints"]
  ],
  "sp-operations": [
    ["security orchestration automation and response", "Security operations", "Security Orchestration, Automation, and Response (SOAR)", "SOAR coordinates security tools and automates approved response workflows while retaining appropriate human oversight.", "coordinate security tools and automate defined incident workflows"],
    ["digital forensics chain of custody", "Incident response", "Chain of custody", "Chain of custody records who collected, handled, transferred, and stored evidence to support its integrity and admissibility.", "document each person and transfer involved in handling digital evidence"],
    ["volatile evidence collection", "Incident response", "Volatile evidence collection", "Volatile evidence collection captures short-lived data, such as memory contents and active connections, before shutdown or change.", "preserve short-lived system evidence before it disappears"],
    ["isolation containment", "Incident response", "Network isolation", "Network isolation restricts a compromised endpoint's communication to prevent spread while preserving it for investigation.", "limit a compromised endpoint's network communication during investigation"],
    ["playbook", "Incident response", "Response playbook", "A playbook gives repeatable, scenario-specific steps and decision points for a defined security event.", "give responders consistent steps for a recurring incident type"],
    ["mean time to detect", "Security metrics", "Mean Time to Detect (MTTD)", "MTTD measures the average time between the start of an incident and its detection.", "measure how long it takes to detect incidents"],
    ["mean time to respond", "Security metrics", "Mean Time to Respond (MTTR)", "MTTR measures average response or recovery duration; organizations should define precisely which interval their metric covers.", "measure the average duration of incident response or recovery"],
    ["threat intelligence enrichment", "Security operations", "Threat intelligence enrichment", "Threat intelligence enrichment adds external or internal context to an indicator to help judge relevance and risk.", "add context to an indicator before deciding how to respond"],
    ["false positive tuning", "Security monitoring", "Alert tuning", "Alert tuning adjusts detections to reduce noise while preserving coverage for meaningful suspicious behavior.", "reduce repeated benign alerts without losing important detection coverage"],
    ["immutable backup", "Resilience", "Immutable backup", "An immutable backup cannot be altered or deleted during a defined retention period, helping resist ransomware and tampering.", "protect backup copies from alteration or deletion during retention"]
  ],
  "sp-governance": [
    ["risk register", "Risk management", "Risk register", "A risk register records identified risks, owners, assessments, treatment decisions, and status.", "track identified risks, owners, and treatment status in one record"],
    ["quantitative risk analysis", "Risk management", "Quantitative risk analysis", "Quantitative risk analysis uses numerical estimates of likelihood and impact to support comparison and decisions.", "compare risks using numerical likelihood and impact estimates"],
    ["qualitative risk analysis", "Risk management", "Qualitative risk analysis", "Qualitative risk analysis ranks risk using descriptive scales and expert judgment when exact numerical estimates are not suitable.", "prioritize risks using descriptive ratings and structured judgment"],
    ["third-party risk assessment", "Supply chain governance", "Third-party risk assessment", "A third-party risk assessment evaluates a supplier's controls, access, resilience, and potential impact on the organization.", "evaluate a supplier's security and resilience before granting access"],
    ["service level agreement", "Supplier governance", "Service Level Agreement (SLA)", "An SLA documents measurable service commitments, responsibilities, and remedies between a provider and customer.", "define measurable availability and support commitments with a provider"],
    ["data processing agreement", "Privacy governance", "Data Processing Agreement (DPA)", "A DPA sets obligations for a party processing personal data on another party's behalf.", "define privacy and security obligations for a service processing personal data"],
    ["security audit", "Assurance", "Security audit", "A security audit systematically evaluates whether controls and practices meet defined requirements.", "independently assess whether controls meet specified requirements"],
    ["control gap analysis", "Assurance", "Control gap analysis", "A gap analysis compares current controls with required or desired controls to identify remediation needs.", "compare current safeguards with required controls to identify gaps"],
    ["risk appetite", "Risk management", "Risk appetite", "Risk appetite is the broad amount and type of risk an organization is willing to pursue or retain in achieving objectives.", "express leadership's broad willingness to take risk while pursuing objectives"],
    ["risk treatment plan", "Risk management", "Risk treatment plan", "A risk treatment plan assigns actions, owners, and timelines for modifying risks and tracking residual exposure.", "assign owners and deadlines to actions that address assessed risks"]
  ]
};

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

function makeDomainQuestions(rows, domain, course, source) {
  const questions = [];
  rows.forEach(([id, topic, term, explanation, application], conceptIndex) => {
    for (let settingIndex = 0; settingIndex < settings.length; settingIndex += 1) {
      for (let formIndex = 0; formIndex < promptForms.length; formIndex += 1) {
        const distractors = [1, 3, 7].map((offset) => {
          const distance = 1 + ((offset - 1 + settingIndex + formIndex) % (rows.length - 1));
          const otherIndex = (conceptIndex + distance) % rows.length;
          return rows[otherIndex][2];
        });
        const choices = shuffle([...new Set([term, ...distractors])]);
        questions.push({
          id: `${course}-${domain}-${id}-${settingIndex}-${formIndex}`,
          conceptId: `${course}-${domain}-${id}`,
          domain,
          course,
          topic,
          prompt: promptForms[formIndex](
            `${/^[aeiou]/i.test(settings[settingIndex]) ? "an" : "a"} ${settings[settingIndex]}`,
            roles[settingIndex],
            application
          ),
          choices,
          answer: choices.indexOf(term),
          explanation,
          choiceExplanations: choices.map((choice) => {
            if (choice === term) return explanation;
            const distractor = rows.find((row) => row[2] === choice);
            return `${choice} refers to a different concept: ${distractor[3]} The scenario asks to ${application}, which is why ${term} is the better match.`;
          }),
          source
        });
      }
    }
  });
  return questions;
}

export function generateCcQuestions() {
  return domains.flatMap((domain) =>
    makeDomainQuestions(ccRows[domain.id], domain.id, "cc", `Resources by ISC2/${ccSources[domain.id]}`)
  );
}

export function generateSecurityPlusQuestions() {
  return securityPlusDomains.flatMap((domain) =>
    makeDomainQuestions(
      plusRows[domain.id],
      domain.id,
      "security-plus",
      "Also Good For CC exam ____CompTIA Security+ (Study Notes).pdf"
    )
  );
}
