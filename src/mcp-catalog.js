// Names and descriptions shared by the MCP server and the explorer on the page.
export const tools = [
  { name: "match_job_description", title: "Match a job", description: "Compare a job description with Guna's listed skills and show where he used each one.", input: { key: "description", label: "Job description", max: 6000, long: true, sample: "Salesforce Developer with Apex, LWC and Flows. Salesforce CPQ and Copado experience preferred. Agentforce is a plus." } },
  { name: "find_evidence", title: "Find proof of a skill", description: "Where Guna has used one skill, with the matching projects.", input: { key: "skill", label: "Skill", max: 60, sample: "LWC" } },
  { name: "search_projects", title: "Search projects", description: "List Guna's projects, or only those matching a word such as Apex, CPQ or Docker.", input: { key: "query", label: "Technology or topic", max: 80, optional: true, sample: "Apex" } },
  { name: "get_project", title: "Project details", description: "Full details of one project, by name.", input: { key: "name", label: "Project name", max: 100, sample: "Prime Portal" } },
  { name: "explain_quote_demo", title: "Explain the quote demo", description: "The pricing, product and approval rules behind the CPQ quote demo on this site." },
  { name: "get_experience", title: "Work experience", description: "Guna's roles and education, newest first." },
  { name: "get_certifications", title: "Certifications", description: "Guna's Salesforce, Copado and Oracle certifications." },
  { name: "get_skills", title: "Skills", description: "Guna's technical skills, grouped by area." },
  { name: "get_profile", title: "Profile", description: "Who Guna Sai Sampath Yelleti is and what he does now." },
  { name: "get_contact", title: "Contact details", description: "How to reach Guna, with his LinkedIn and resume." },
];

export const resources = [
  ["portfolio://profile", "Profile"],
  ["portfolio://experience", "Work experience"],
  ["portfolio://projects", "Projects"],
  ["portfolio://skills", "Skills"],
  ["portfolio://certifications", "Certifications"],
];

export const prompts = [
  { name: "screen_for_role", title: "Screen for a role", description: "Assess Guna fairly against a role you describe.", arg: "role" },
  { name: "interview_questions", title: "Write interview questions", description: "Questions based on what Guna has worked on.", arg: "focus" },
  { name: "recruiter_summary", title: "Recruiter summary", description: "A short, factual summary to share with a hiring team." },
];
