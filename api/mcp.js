// Guna's portfolio as a read-only MCP server, served at /mcp.
import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { data, makeAnswers } from "../src/answers.js";
import { tools, resources, prompts } from "../src/mcp-catalog.js";

// Vercel fills this in with the site's own address.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const run = makeAnswers(host ? `https://${host}` : "http://localhost:5173");

const promptText = {
  screen_for_role: ({ role }) => `Use this portfolio's tools to assess Guna Sai Sampath Yelleti for this role:\n\n${role}\n\nStart with match_job_description, then check get_experience and find_evidence. List the strong matches with proof, the requirements the portfolio does not show, and what to ask him. Be fair and don't guess.`,
  interview_questions: ({ focus }) => `Use this portfolio's tools to write 8 interview questions for Guna Sai Sampath Yelleti${focus ? ` about ${focus}` : ""}. Base each one on something he worked on, and say what a strong answer would cover.`,
  recruiter_summary: () => "Call get_profile, get_experience, get_certifications and get_contact, then write a factual summary of Guna Sai Sampath Yelleti in under 120 words for a hiring team. Use only what the tools return.",
};

const handler = createMcpHandler(
  (server) => {
    for (const { name, title, description, input } of tools) {
      let shape = {};
      if (input) {
        let field = z.string().trim().max(input.max);
        field = input.optional ? field.optional() : field.min(1);
        shape = { [input.key]: field.describe(input.label) };
      }
      server.registerTool(
        name,
        { title, description, inputSchema: z.object(shape), annotations: { readOnlyHint: true, openWorldHint: false } },
        async (args) => ({ content: [{ type: "text", text: JSON.stringify(run[name](args ?? {}), null, 2) }] }),
      );
    }
    for (const [uri, title] of resources) {
      const key = uri.replace("portfolio://", "");
      server.registerResource(key, uri, { title, mimeType: "application/json" }, async () => ({
        contents: [{ uri, mimeType: "application/json", text: JSON.stringify(data[key](), null, 2) }],
      }));
    }
    for (const { name, title, description, arg } of prompts) {
      const field = z.string().trim().max(6000);
      const shape = arg ? { [arg]: arg === "focus" ? field.optional() : field.min(1) } : {};
      server.registerPrompt(name, { title, description, argsSchema: z.object(shape) }, async (args) => ({
        messages: [{ role: "user", content: { type: "text", text: promptText[name](args ?? {}) } }],
      }));
    }
  },
  { serverInfo: { name: "guna-sai-sampath-portfolio", version: "1.0.0" } },
);

export { handler as GET, handler as POST, handler as DELETE };
