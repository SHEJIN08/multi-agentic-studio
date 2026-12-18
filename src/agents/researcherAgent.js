import { model } from "../config/model.js";
import { getText } from "../utils/modelOutput.js";
import { searchWikipedia } from "../services/wikipediaService.js";

export async function researcherAgent(state) {
  console.log("\n[RESEARCHER] Collecting information...");

  const response = await model.invoke(`
You are a historical research specialist.

Research brief:
${state.brief}

Generate exactly 3 different Wikipedia search queries.

Return only one query per line.
No numbering or explanations.
`);

  const queries = getText(response)
    .split("\n")
    .map((line) => line.replace(/^\d+[\).\s-]*/, "").trim())
    .filter(Boolean)
    .slice(0, 3);

  const searchQueries = queries.length ? queries : [state.topic];

  const results = await Promise.all(
    searchQueries.map(searchWikipedia)
  );

  const sources = results.flat();

  const uniqueSources = [
    ...new Map(
      sources.map((source) => [source.url, source])
    ).values()
  ];

  console.log(`[RESEARCHER] Collected ${uniqueSources.length} sources`);

  return {
    queries: searchQueries,
    sources: uniqueSources
  };
}