/**
 * ALL SITE TEXT LIVES HERE.
 * Edit this file to change anything on the page; you don't need to touch the components.
 *
 * Source of truth: LinkedIn profile export (linkedin.pdf).
 * Any string that starts with "TODO:" is shown on the page in a highlighted box,
 * so it can't go live by accident. Replace it with real content, or delete it.
 */

export const site = {
  title: 'Alson Fajardo | Site Reliability Engineer',
  description:
    'Site Reliability Engineer with 20 years in IT operations. Owns observability governance for 1,500+ hosts: Splunk Observability, RUM, APM and metrics, AWS, Microsoft 365 and Entra ID. Open to remote SRE and Observability roles.',
  ogImage: 'og.png',
  ogImageAlt: 'Alson Fajardo, Site Reliability Engineer: Observability, Cloud & Identity, Microsoft 365',
  locale: 'en_US',
};

export const profile = {
  name: 'Alson Fajardo',
  headline: 'Site Reliability Engineer',
  currentRole: 'Site Reliability Engineer at Nu Skin',
  location: 'Philippines',
  valueStatement:
    'I own observability for 1,500+ Windows, Linux and macOS hosts and systems, using RUM, APM, metrics and Splunk detectors to catch problems before they become incidents. I bring 20 years in IT operations, from AWS to Microsoft 365 at global scale.',
  email: 'alsonfajardo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sprite007',
  /** Put your CV at public/cv.pdf. Until that file exists, the button shows a TODO. */
  cvFile: 'cv.pdf',
  photoAlt: 'Headshot of Alson Fajardo in a dark suit and tie',
};

export const about: string[] = [
  "I'm a Site Reliability Engineer at Nu Skin, with 20 years in IT operations that started in technical support and grew into systems engineering and global Microsoft 365 leadership.",
  'At Nu Skin I own observability governance for more than 1,500 hosts and systems. I instrument applications and orchestration tools with RUM, APM and metrics, build alerts and detectors in Splunk Observability and Splunk Core, and support the command center with the data it needs for postmortems.',
  'As a Microsoft 365 Technical Lead in a 12–14-person team, I supported Exchange, Intune, Azure AD and Teams Voice for customers worldwide. Earlier, I built monitoring, backup and failover for Linux and Windows estates.',
  'I automate with PowerShell and shell scripting, and I focus on monitoring, remediation, security baselines and preventive maintenance.',
];

export type SkillGroup = { name: string; skills: string[] };

export const skills: SkillGroup[] = [
  {
    name: 'Observability & Monitoring',
    skills: ['Splunk Observability Cloud', 'Splunk Enterprise / Cloud', 'RUM', 'APM', 'Metrics & detectors', 'AWS CloudWatch', 'Zabbix', 'Icinga2', 'Nagios', 'Pandora FMS', 'Azure Log Analytics'],
  },
  {
    name: 'Cloud & Containers',
    skills: ['AWS (EC2, IAM, VPC, S3, Lambda)', 'AWS CloudFormation', 'Kubernetes (EKS, self-managed)', 'Docker', 'Helm', 'Terraform'],
  },
  {
    name: 'Identity & Microsoft 365',
    skills: ['Azure AD / Entra ID', 'Active Directory', 'ADFS', 'Azure AD Connect', 'SSO', 'Conditional Access', 'Intune (MDM / MAM)', 'Exchange Online & hybrid', 'SharePoint Online', 'Teams Voice', 'DLP & eDiscovery', 'PKI / certificates'],
  },
  {
    name: 'Infrastructure',
    skills: ['Windows Server 2012–2019', 'Failover clustering', 'Linux', 'VMware vSphere (HA, DRS)', 'Hyper-V', 'KVM', 'MySQL replication', 'Backup & DR (RTO/RPO)'],
  },
  {
    name: 'Automation',
    skills: ['PowerShell', 'Bash', 'Azure Logic Apps', 'Azure Workbooks', 'SCCM / ConfigMgr', 'WSUS'],
  },
  {
    name: 'Networking',
    skills: ['Cisco routers / switches', 'VLANs', 'NAT', 'VPNs', 'Load balancing', 'DNS / DHCP'],
  },
];

export type Role = { title: string; start: string; end: string; bullets: string[]; note?: string };
export type Job = { company: string; location?: string; roles: Role[] };

export const experience: Job[] = [
  {
    company: 'Nu Skin',
    roles: [
      {
        title: 'Site Reliability Engineer',
        start: 'Mar 2021',
        end: 'Present',
        bullets: [
          'Own overall observability governance for 1,500+ hosts and systems across Windows, Linux and macOS.',
          'Instrument applications, orchestration tools and supporting platforms with RUM, APM and metrics, giving end-to-end visibility from user experience down to infrastructure.',
          'Build alerts and detectors in Splunk Observability and Splunk Core to detect problems in systems, applications and infrastructure early.',
          'Support the command center during incidents, supplying the data and timelines needed for postmortems.',
          'Administer AWS: EC2 provisioning, CloudWatch monitoring, CloudFormation and Kubernetes.',
          'Integrate identity and automation with Azure AD SSO, Azure Workbooks and Logic Apps.',
        ],
      },
    ],
  },
  {
    company: 'Upwork Concierge (Microsoft partner)',
    roles: [
      {
        title: 'Microsoft 365 Technical Lead / SME',
        start: 'Mar 2019',
        end: 'Sep 2025',
        bullets: [
          'Technical lead and subject-matter expert in a 12–14-person team delivering global English support for Microsoft 365.',
          'Resolved complex mail-flow, hybrid connectivity and migration issues across Exchange Online and Exchange Server 2013/2016.',
          'Managed tenant configuration (DNS, organization relationships, Azure B2B, Azure AD integrations) and role-based access across Microsoft 365 and Security & Compliance Center.',
          'Configured Intune Conditional Access, MDM and MAM policies to secure endpoints. Supported SharePoint Online deployments and migrations.',
          'Implemented DLP, archiving, ATP, AIP and eDiscovery. Deployed Teams Voice (SIP trunks, dial plans, call queues, auto attendants).',
          'Built PowerShell automation and reporting scripts for tenant management and troubleshooting.',
        ],
      },
    ],
  },
  {
    company: 'Arcanys',
    roles: [
      {
        title: 'Microsoft SysOps Engineer',
        start: 'Jul 2018',
        end: 'Feb 2020',
        bullets: [
          'Troubleshot hybrid Exchange infrastructure: Exchange 2016 mailboxes, migrations, groups and mail flow.',
          'Provisioned and supported Office 365 services, including Exchange Online, Skype for Business and Azure AD.',
          'Maintained SCCM 2012 R2 sites, distribution and management points, task sequences and OS deployments.',
          'Administered AD, domain controllers, Azure AD Connect/DirSync, DNS, DHCP, VMware and Hyper-V with PowerShell.',
        ],
      },
    ],
  },
  {
    company: 'eLink Systems & Concepts Corp.',
    roles: [
      {
        title: 'Senior Systems and Network Administrator',
        start: 'Jul 2017',
        end: 'Jul 2018',
        bullets: [
          'Ensured business continuity to defined RTO/RPO targets, with failover across critical services.',
          'Deployed Nagios and Icinga2 host monitoring, and built CRM redundancy with MySQL replication and rsync.',
          'Designed disaster recovery on VMware ESX 6.0 clusters with vSphere HA and DRS, backed by Veritas Backup Exec.',
          'Ran Windows Server 2016 domain controllers, Exchange 2016, GPO, FSMO roles and WSUS, plus Linux services (Apache, MySQL, Postfix, FreePBX) with shell automation.',
        ],
      },
    ],
  },
  {
    company: '1&1 Internet, Inc.',
    roles: [
      {
        title: 'IT System Administrator',
        start: 'Jul 2012',
        end: 'Jun 2016',
        bullets: [
          'Administered AD, DNS and DHCP across main and sub-sites, and backed up critical LDAP, RADIUS and AD systems.',
          'Automated daily administration with Bash, PowerShell, VBScript and batch scripts.',
          'Managed KVM, ESXi and Hyper-V in live and test environments, and ran daily server and network health checks.',
        ],
      },
      {
        title: 'IT Engineer',
        start: 'Jul 2010',
        end: 'Jun 2012',
        bullets: [
          'Owned IT hardware, software and network availability (data and voice) for operations and support teams.',
        ],
      },
      {
        title: 'Technical Support Specialist',
        start: 'Jul 2006',
        end: '2009',
        bullets: [
          'Built technical training and exam content, and facilitated training and product testing for 1&1 products.',
        ],
      },
    ],
  },
];

export type CaseStudy = {
  title: string;
  context: string;
  problem: string;
  builtLabel: string;
  built: string[];
  result: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    title: 'Observability governance for 1,500+ hosts',
    context: 'Nu Skin · Site Reliability Engineer',
    problem:
      'More than 1,500 Windows, Linux and macOS hosts, plus applications and orchestration tools, needed consistent visibility so issues are caught early and incidents can be explained afterwards.',
    builtLabel: 'What I built',
    built: [
      'Observability governance across all systems, owned end to end.',
      'RUM, APM and metrics instrumentation for applications, orchestration tools and other platforms.',
      'Alerts and detectors in Splunk Observability and Splunk Core.',
    ],
    result:
      'Teams see from user experience down to infrastructure, and the command center gets the data it needs for postmortems. TODO: add a number if you have one (e.g. detectors in place, MTTR or alert-noise change).',
    tags: ['Splunk Observability', 'RUM', 'APM', 'Metrics'],
  },
  {
    title: 'Microsoft 365 & Entra ID support at global scale',
    context: 'Upwork Concierge (Microsoft partner) · Technical Lead / SME',
    problem:
      'Organizations worldwide run mail, identity, device access and compliance on Microsoft 365, often in hybrid setups. When something breaks, they need one expert who understands the whole stack.',
    builtLabel: 'What I did',
    built: [
      'Led support across Exchange Online and hybrid Exchange 2013/2016, SharePoint Online and OneDrive.',
      'Resolved identity and access issues in Azure AD (Entra ID), Azure B2B and Intune Conditional Access.',
      'Covered DLP, eDiscovery, ATP/AIP and Teams Voice, with PowerShell for tenant-level diagnosis.',
    ],
    result:
      'TODO: Add a concrete outcome (e.g. escalations owned, customer satisfaction, knowledge articles written). The LinkedIn PDF has no figures.',
    tags: ['Microsoft 365', 'Entra ID', 'Intune', 'PowerShell'],
  },
  {
    title: 'Monitoring and redundancy for business-critical systems',
    context: 'eLink Systems & Concepts · Sr. Systems & Network Admin',
    problem:
      'CRM, PBX (Asterisk/FreePBX), mail and file services had to meet RTO and RPO targets, and the team needed early warning when hosts degraded.',
    builtLabel: 'What I built',
    built: [
      'Host monitoring with Nagios and Icinga2.',
      'CRM redundancy with MySQL replication and rsync, plus a FreeNAS central file server.',
      'VMware ESX 6.0 clusters with vSphere HA and DRS, backed by Veritas Backup Exec.',
    ],
    result:
      'Critical services gained monitoring, a replicated CRM database and cluster failover in support of the business continuity targets. TODO: add a measurable result if you have one.',
    tags: ['Nagios', 'Icinga2', 'MySQL', 'VMware HA/DRS'],
  },
];

export const certifications: string[] = [
  'MCSA: Windows Server 2012',
  'MCTS: Windows 7, Configuration',
  'Microsoft Exchange Server 2007, Configuration',
  'Lean Six Sigma Yellow Belt',
];

export const education = [
  {
    school: 'University of San Carlos',
    degree: 'Bachelor of Science, Electronics and Communication Engineering',
    years: '2001 – 2005',
  },
  {
    school: 'Silliman University',
    degree: 'Coursework in Computer Engineering (transferred to University of San Carlos)',
    years: '1999 – 2000',
  },
];

export const license = 'PRC-Licensed Electronics and Communications Engineer (ECE)';

/** Shown as a short list under the case studies */
export const projects: string[] = [
  'Centralized infrastructure monitoring with Zabbix and Icinga2',
  'Exchange 2016 DAG setup and recovery planning',
  'Automated software deployment with Empirum and Matrix42 Workplace Management',
  'FreeRADIUS with daloRADIUS integration, and a captive portal with load balancing and policy routing',
];

export const languages: string[] = [
  'English (Professional)',
  'Tagalog (Full professional)',
  'Cebuano (Native)',
  'Chavacano (Native)',
  'Ilongo (Professional)',
];

export const contact = {
  heading: "Let's talk",
  blurb:
    "I'm open to remote Site Reliability and Observability Engineer roles. Email is the fastest way to reach me.",
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Case studies' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

export const isTodo = (s: string) => s.startsWith('TODO:');
