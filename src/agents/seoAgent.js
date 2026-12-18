import { model } from "../config/model.js";
import { getText } from "../utils/modelOutput.js";

export async function seoAgent(state) {
  console.log("\n[SEO AGENT] Preparing YouTube metadata...");

  const response = await model.invoke(`
You are a YouTube SEO specialist.

Documentary topic:
${state.topic}

Final script:
${state.script}

Generate:

1. Five interesting YouTube titles.
2. One SEO-friendly video description.
3. Five relevant hashtags.
4. Five relevant search keywords.

Keep everything relevant to the actual script.
Avoid misleading clickbait.
`);

  return {
    seoPackage: getText(response)
  };
}