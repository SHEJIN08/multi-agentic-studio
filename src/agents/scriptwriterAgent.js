import { model } from "../config/model.js";
import { getText } from "../utils/modelOutput.js";

export async function scriptwriterAgent(state) {
  console.log("\n[SCRIPTWRITER] Writing documentary script...");

  const research = state.sources
    .map((source) => `
${source.title}
${source.extract}
Source: ${source.url}
`)
    .join("\n");

  const response = await model.invoke(`
You are a professional cinematic documentary scriptwriter.

TOPIC:
${state.topic}

PRODUCTION BRIEF:
${state.brief}

RESEARCH:
${research}

FACT CHECKER NOTES:
${state.factCheck}

EDITOR FEEDBACK:
${state.editorFeedback || "No previous feedback."}

Create an engaging YouTube documentary script.

Requirements:

1. Start with a powerful hook.
2. Build curiosity and suspense.
3. Use natural narration.
4. Maintain chronological order when appropriate.
5. Explain complex ideas simply.
6. Use only supported facts.
7. Acknowledge uncertainty.
8. Finish with a memorable conclusion.

Target length: approximately 350 words.

Include suitable section headings.
`);

  return {
    script: getText(response)
  };
}