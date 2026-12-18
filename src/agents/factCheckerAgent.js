import { model } from "../config/model.js";
import { getText } from "../utils/modelOutput.js";

export async function factCheckerAgent(state) {
  console.log("\n[FACT CHECKER] Checking research...");

  const research = state.sources
    .map((source) => `
Title: ${source.title}
Information: ${source.extract}
URL: ${source.url}
`)
    .join("\n");

  const response = await model.invoke(`
You are a documentary fact-checking specialist.

Topic: ${state.topic}

Production brief:
${state.brief}

Available research:
${research}

Analyze the available information.

Identify:
1. Important supported facts.
2. Claims that are not supported by the sources.
3. Important missing information.
4. Any uncertainty that the writer should acknowledge.

Do not invent facts.

Clearly state that this is a source-based review, not independent verification.
`);

  return {
    factCheck: getText(response)
  };
}