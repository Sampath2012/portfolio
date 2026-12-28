// Everything the site says lives here. Edit this file to update the portfolio and its MCP server.

export const name = "Guna Sai Sampath Yelleti";

export const intro =
  "Salesforce Developer at Accenture in Hyderabad. Works with Apex, Lightning Web Components, Flows, Revenue Cloud / CPQ and Experience Cloud. Holds five Salesforce certifications.";

export const links = {
  email: "ygssampathn5543@gmail.com",
  linkedin: "https://www.linkedin.com/in/guna-sai-sampath-09b995186",
  resume: "/Guna_Sai_Sampath_Resume.pdf",
  github: "https://github.com/Sampath2012",
};

export const job = {
  title: "Packaged App Development Associate (Salesforce Developer)",
  company: "Accenture, Hyderabad",
  dates: "January 2025 to present",
};

export const projects = [
  {
    name: "Revenue Cloud / CPQ for Cox Communications",
    short: "Cox Communications",
    dates: "January 2026 to present",
    text: "Quoting for one of the largest telecommunications providers in the United States.",
    did: [
      "Configure product catalogs, bundles, pricing rules, price books and quote templates.",
      "Built Lightning Web Components for the quoting interface and order management screens.",
      "Wrote Apex classes and triggers for logic that configuration can't cover.",
      "Automated quoting and order steps with Flows.",
      "Test quotes, amendments, renewals and approval chains, then deploy with Copado and Change Sets.",
    ],
    stack: ["Salesforce CPQ", "Revenue Cloud", "Apex", "LWC", "Flows", "SOQL", "Data Loader", "Copado"],
  },
  {
    name: "Prime Portal",
    short: "Prime Portal",
    dates: "November 2025 to September 2026",
    text: "An Experience Cloud portal for external users.",
    did: [
      "Designed and developed the community login pages.",
      "Set up the login page chatbot: intents, responses and fallback handling.",
      "Wrote the backend Apex and built reusable Lightning Web Components across portal pages.",
      "Contributed to Data Cloud ingestion, and supported testing, release and hyper-care.",
    ],
    stack: ["Experience Cloud", "Marketing Cloud", "Data Cloud", "Apex", "LWC", "Bots", "Data Loader"],
  },
  {
    name: "Sovos CS 2.0",
    short: "Sovos Compliance",
    dates: "February to September 2025",
    text: "Service Cloud and Marketing Cloud enhancements for Sovos Compliance.",
    did: [
      "Developed application features and Flows that reduced manual work.",
      "Configured, integrated and validated bots.",
      "Ran and checked data migration with Data Loader.",
      "Fixed defects and supported go-live, deployment and hyper-care.",
    ],
    stack: ["Service Cloud", "Marketing Cloud", "Experience Cloud", "Apex", "Flows", "Bots", "Data Loader"],
  },
];

export const earlierProjects = [
  {
    name: "AWS CI/CD Pipeline",
    dates: "2023, internship",
    text: "Built Jenkins and Docker pipelines, created EC2 servers with Terraform, deployed to Kubernetes, and monitored it with Grafana and Prometheus.",
    stack: ["AWS", "Jenkins", "Docker", "Kubernetes", "Terraform", "Ansible"],
  },
  {
    name: "Islanding Detection on the IEEE 13 Bus System",
    dates: "2023, final-year project",
    text: "Led the team that detected when part of a power grid is cut off from the main supply, using sequence components.",
    stack: ["Power Systems", "Team Lead"],
  },
  {
    name: "Automatic Gas Detector",
    dates: "2022, academic project",
    text: "Led the design, prototyping and testing of an automatic gas detector.",
    stack: ["Circuit Design", "Team Lead"],
  },
];

export const skills = [
  ["Development", ["Apex", "Apex Triggers", "LWC", "SOQL", "SOSL"]],
  ["Automation", ["Flows", "Approval Processes", "Validation Rules", "Bots"]],
  ["Quoting", ["Salesforce CPQ", "Revenue Cloud", "Product Bundles", "Pricing Rules", "Quote Templates"]],
  ["Clouds", ["Experience Cloud", "Service Cloud", "Marketing Cloud", "Data Cloud", "Agentforce"]],
  ["Release", ["Copado", "Change Sets", "Data Loader", "Salesforce CLI", "Hyper-care"]],
  ["DevOps", ["AWS", "Jenkins", "Docker", "Kubernetes", "Terraform", "Ansible", "Git"]],
  ["Other", ["HTML", "CSS", "JavaScript", "Python", "MySQL"]],
];

// Where each skill was used. The quote and the MCP server both read this.
const COX = "Cox Communications, Revenue Cloud / CPQ", PRIME = "Prime Portal", SOVOS = "Sovos CS 2.0", AWS = "AWS CI/CD Pipeline, 2023 internship";
export const evidence = {
  Apex: [`${COX}: business logic beyond configuration`, `${PRIME}: portal backend`, `${SOVOS}: application features`],
  "Apex Triggers": [`${COX}: custom business logic`],
  LWC: [`${COX}: quoting and order management screens`, `${PRIME}: reusable portal components`],
  SOQL: [COX],
  Flows: [`${COX}: quoting and order steps`, `${SOVOS}: automating manual work`],
  "Approval Processes": [`${COX}: CPQ approval chains`],
  "Validation Rules": [`${COX}: defect fixing and configuration`],
  Bots: [`${PRIME}: login page chatbot`, `${SOVOS}: bot setup and validation`],
  "Salesforce CPQ": [`${COX}: catalogs, bundles, pricing rules and quote templates`, `${COX}: testing quotes, amendments and renewals`],
  "Revenue Cloud": [`${COX}: current project`],
  "Product Bundles": [`${COX}: catalog and bundle setup`],
  "Pricing Rules": [`${COX}: pricing rules and price books`],
  "Quote Templates": [`${COX}: templates customized to requirements`],
  "Experience Cloud": [`${PRIME}: site setup and login pages`, SOVOS],
  "Service Cloud": [SOVOS],
  "Marketing Cloud": [PRIME, SOVOS],
  "Data Cloud": [`${PRIME}: data ingestion`, "Now learning identity resolution and the unified data model"],
  Agentforce: ["Salesforce Certified Agentforce Specialist", "Now building further skills on Trailhead"],
  Copado: [`${COX}: deployments`, "Three Copado certifications listed below"],
  "Change Sets": [`${COX}: deployments and metadata checks`],
  "Data Loader": [`${COX}: data migration`, PRIME, `${SOVOS}: data migration`],
  "Hyper-care": [COX, PRIME, SOVOS],
  AWS: [AWS], Jenkins: [AWS], Docker: [AWS], Kubernetes: [AWS], Terraform: [AWS], Ansible: [AWS], Git: [AWS],
};

export const certifications = [
  ["PD1", "Platform Developer I", "Salesforce"],
  ["APP", "Platform App Builder", "Salesforce"],
  ["ADM", "Administrator", "Salesforce"],
  ["AGT", "Agentforce Specialist", "Salesforce"],
  ["AI", "AI Associate", "Salesforce"],
  ["COP", "Copado AI Certification", "Copado"],
  ["SF1", "Source Format Fundamentals 1", "Copado"],
  ["SF2", "Source Format Fundamentals 2", "Copado"],
  ["OCI", "Cloud Infrastructure 2023 Architect Associate", "Oracle"],
];

export const path = [
  ["January 2025 to present", "Packaged App Development Associate", "Accenture, Hyderabad", "Salesforce development across CPQ, Experience Cloud and Service Cloud client projects."],
  ["September 2024 to February 2025", "Packaged App Development Internship and Salesforce Training", "Accenture", "Structured training in administration, Apex, LWC, CPQ, Experience Cloud, Agentforce and Data Cloud."],
  ["2023 to 2024", "Apprentice", "Avantel Limited", "Worked on real-time railway information and navigation systems: integration, testing and documentation."],
  ["2019 to 2023", "B.Tech, Electrical and Electronics Engineering", "Lakireddy Bali Reddy College of Engineering", ""],
];
