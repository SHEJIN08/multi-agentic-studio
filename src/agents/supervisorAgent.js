import { model } from "../config/model.js";
import { getText } from "../utils/modelOutput.js";

export async function supervisorAgent(state) {
  console.log("\n[SUPERVISOR] Creating production brief...");

  const response = await model.invoke(`
You are a documentary production manager.

Topic: ${state.topic}

Create a short production brief containing:

1. Main subject
2. Historical or educational angle
3. Target audience
4. Important points to investigate
5. Suggested storytelling approach

Make it interesting and suitable for a YouTube documentary.

Do not write the complete script.
`);

  return {
    brief: getText(response)
  };
}