import { model } from "../config/model.js";
import { getText } from "../utils/modelOutput.js";

export async function editorAgent(state) {
  console.log("\n[EDITOR] Reviewing documentary script...");

  const response = await model.invoke(`
You are a professional documentary editor.

Review this script:

${state.script}

Evaluate:

1. Opening hook.
2. Storytelling flow.
3. Clarity.
4. Engagement.
5. Factual consistency with the research notes.

Return exactly one of these formats:

APPROVED

OR

REVISE: followed by specific improvements.

Only request revisions for meaningful problems.
`);

  const feedback = getText(response).trim();

  if (feedback.toUpperCase().startsWith("APPROVED")) {
    console.log("[EDITOR] Script approved.");

    return {
      approved: true,
      editorFeedback: feedback
    };
  }

  console.log("[EDITOR] Script needs improvement.");

  return {
    approved: false,
    editorFeedback: feedback,
    revisionCount: state.revisionCount + 1
  };
}