import {
  Annotation,
  StateGraph,
  START,
  END,
  MemorySaver
} from "@langchain/langgraph";

import { supervisorAgent } from "../agents/supervisorAgent.js";
import { researcherAgent } from "../agents/researcherAgent.js";
import { factCheckerAgent } from "../agents/factCheckerAgent.js";
import { scriptwriterAgent } from "../agents/scriptwriterAgent.js";
import { editorAgent } from "../agents/editorAgent.js";
import { seoAgent } from "../agents/seoAgent.js";

const ProductionState = Annotation.Root({

  topic: Annotation(),

  brief: Annotation({
    default: () => ""
  }),

  queries: Annotation({
    default: () => []
  }),

  sources: Annotation({
    reducer: (current, update) => [
      ...current,
      ...update
    ],
    default: () => []
  }),

  factCheck: Annotation({
    default: () => ""
  }),

  script: Annotation({
    default: () => ""
  }),

  editorFeedback: Annotation({
    default: () => ""
  }),

  approved: Annotation({
    default: () => false
  }),

  revisionCount: Annotation({
    default: () => 0
  }),

  seoPackage: Annotation({
    default: () => ""
  })

});

const MAX_REVISIONS = Number(
  process.env.MAX_REVISIONS || 1
);

// Supervisor-controlled routing.
function routeAfterEditor(state) {

  if (
    !state.approved &&
    state.revisionCount <= MAX_REVISIONS
  ) {
    return "scriptwriter";
  }

  return "seo";
}

const workflow = new StateGraph(ProductionState)

  .addNode("supervisor", supervisorAgent)
  .addNode("researcher", researcherAgent)
  .addNode("fact_checker", factCheckerAgent)
  .addNode("scriptwriter", scriptwriterAgent)
  .addNode("editor", editorAgent)
  .addNode("seo", seoAgent)

  .addEdge(START, "supervisor")

  .addEdge("supervisor", "researcher")

  .addEdge("researcher", "fact_checker")

  .addEdge("fact_checker", "scriptwriter")

  .addEdge("scriptwriter", "editor")

  .addConditionalEdges(
    "editor",
    routeAfterEditor,
    {
      scriptwriter: "scriptwriter",
      seo: "seo"
    }
  )

  .addEdge("seo", END);

const checkpointer = new MemorySaver();

export const productionGraph = workflow.compile({
  checkpointer
});