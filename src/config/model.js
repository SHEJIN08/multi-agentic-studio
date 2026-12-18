import "dotenv/config";
import { ChatOllama } from "@langchain/ollama";

export const model = new ChatOllama({
  model: process.env.OLLAMA_MODEL || "qwen2.5:3b",
  baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
  temperature: 0.4,
  maxRetries: 2
});