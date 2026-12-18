import "dotenv/config";

import readline from "node:readline";
import { randomUUID } from "node:crypto";

import { productionGraph } from "./graph/productionGraph.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n==================================");
console.log("     AI DOCUMENTARY STUDIO");
console.log("==================================");

console.log("Model: Qwen 2.5 3B");
console.log("Enter a documentary topic.");
console.log("Type 'exit' to quit.\n");

for await (const input of rl) {

  const topic = input.trim();

  if (!topic) continue;

  if (topic.toLowerCase() === "exit") {
    rl.close();
    break;
  }

  try {

    console.log("\nStarting production team...\n");

    const result = await productionGraph.invoke(
      {
        topic,
        revisionCount: 0,
        sources: []
      },
      {
        configurable: {
          thread_id: randomUUID()
        }
      }
    );

    console.log("\n==================================");
    console.log("        DOCUMENTARY SCRIPT");
    console.log("==================================\n");

    console.log(result.script);

    console.log("\n==================================");
    console.log("           SEO PACKAGE");
    console.log("==================================\n");

    console.log(result.seoPackage);

    console.log("\n==================================");
    console.log("          RESEARCH SOURCES");
    console.log("==================================\n");

    result.sources.forEach((source, index) => {
      console.log(`${index + 1}. ${source.title}`);
      console.log(source.url);
    });

    console.log("\nRevisions:", result.revisionCount);

    console.log("\nProduction completed!\n");

  } catch (error) {
    console.error("\nProduction failed:", error.message);
  }
}