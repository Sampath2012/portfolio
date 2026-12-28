// The answer behind each MCP tool. It reads content.js, the same file the website uses.
import { name as fullName, intro, links, job, projects, earlierProjects, skills, evidence, certifications, path } from "./content.js";
import { ruleBook } from "./quote.js";

const allProjects = [...projects.map(({ short, ...p }) => p), ...earlierProjects];
const allSkills = skills.flatMap(([, list]) => list);

// Whole words only, so that "Java" does not match "JavaScript".
const words = (s) => s.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean);
const hasPhrase = (text, phrase) => ` ${words(text).join(" ")} `.includes(` ${words(phrase).join(" ")} `);
const ALIASES = {
  LWC: ["lightning web component", "lightning web components"], Flows: ["flow", "flow builder", "salesforce flow"],
  "Apex Triggers": ["trigger", "triggers", "apex trigger"], "Salesforce CPQ": ["cpq", "configure price quote"],
  "Revenue Cloud": ["revenue lifecycle management", "rlm", "rca"], "Product Bundles": ["bundles", "bundle"],
  "Pricing Rules": ["price rules", "pricing rule", "price rule"], "Quote Templates": ["quote template"],
  "Approval Processes": ["approval process", "approvals"], "Validation Rules": ["validation rule"], Bots: ["chatbot", "chatbots", "einstein bots"],
  "Experience Cloud": ["community cloud", "communities"], "Data Cloud": ["data 360"], "Change Sets": ["change set"],
  "Salesforce CLI": ["sfdx"], AWS: ["amazon web services"], "Hyper-care": ["hypercare"], Git: ["github"],
};
const mentions = (text, skill) => [skill, ...(ALIASES[skill] ?? [])].some((p) => hasPhrase(text, p));
const projectText = (p) => [p.name, p.text, ...(p.did ?? []), ...p.stack].join(" ");
const proof = (skill) => ({ skill, usedIn: evidence[skill] ?? ["Listed on his resume. Ask Guna for an example."] });

export const data = {
  profile: () => ({ name: fullName, summary: intro, role: job.title, company: job.company, since: job.dates }),
  experience: () => ({ roles: path.map(([dates, title, where, about]) => ({ title, where, dates, ...(about && { about }) })) }),
  projects: () => ({ count: allProjects.length, projects: allProjects }),
  skills: () => Object.fromEntries(skills),
  certifications: () => {
    const by = {};
    for (const [, title, who] of certifications) (by[who] ??= []).push(title);
    return by;
  },
};

export const makeAnswers = (siteUrl) => ({
  get_profile: data.profile,
  get_experience: data.experience,
  get_skills: data.skills,
  get_certifications: data.certifications,
  get_contact: () => ({ email: links.email, linkedin: links.linkedin, resume: siteUrl + links.resume, ...(links.github && { github: links.github }) }),
  explain_quote_demo: () => ({
    about: "A browser demo of how CPQ rules work, with made-up products and prices. It is not a client system.",
    rules: ruleBook.map(([rule, does]) => ({ rule, does })),
  }),
  search_projects: ({ query }) => {
    const found = query ? allProjects.filter((p) => mentions(projectText(p), allSkills.find((s) => s.toLowerCase() === query.toLowerCase()) ?? query)) : allProjects;
    return found.length
      ? { count: found.length, projects: found }
      : { count: 0, message: `No project matches "${query}".`, available: allProjects.map((p) => p.name) };
  },
  get_project: ({ name }) =>
    allProjects.find((p) => p.name.toLowerCase() === name.toLowerCase()) ??
    allProjects.find((p) => hasPhrase(p.name, name)) ??
    { message: `No project is called "${name}".`, available: allProjects.map((p) => p.name) },
  find_evidence: ({ skill }) => {
    const hit = allSkills.find((s) => words(s).join(" ") === words(skill).join(" ")) ?? allSkills.find((s) => mentions(skill, s));
    return hit ? proof(hit) : { message: `"${skill}" isn't listed on this portfolio.`, listedSkills: allSkills };
  },
  match_job_description: ({ description }) => {
    const hits = allSkills.filter((s) => mentions(description, s));
    return {
      matched: hits.map(proof),
      note: `Found ${hits.length} of Guna's listed skills in this description. This is a keyword match, not a score: any other requirement isn't covered by this portfolio, so ask him about it.`,
    };
  },
});
