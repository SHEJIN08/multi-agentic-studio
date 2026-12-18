# 🎬 AI Documentary Production Studio

An AI-powered multi-agent system that automates the research and production of YouTube documentary scripts using **LangGraph.js, Ollama and JavaScript**.

Instead of relying on a single AI model for the entire task, this project uses multiple specialized agents that collaborate through a structured workflow.

## 🚀 Features

- **Supervisor Agent:** Analyzes the topic and creates a production brief.
- **Researcher Agent:** Searches Wikipedia and collects relevant information.
- **Fact Checker Agent:** Reviews script-related claims against retrieved research.
- **Scriptwriter Agent:** Creates an engaging, cinematic documentary script.
- **Editor Agent:** Reviews the script and requests revisions when necessary.
- **SEO Agent:** Generates YouTube titles, descriptions, hashtags and keywords.
- **Revision Loop:** Allows the script to return to the writing stage when improvements are required.
- **Local LLM:** Runs locally using Ollama without requiring an OpenAI API key.

## 🏗️ Architecture

```text
                 START
                   |
                   v
             Supervisor Agent
                   |
                   v
             Researcher Agent
                   |
                   v
             Fact Checker Agent
                   |
                   v
             Scriptwriter Agent
                   |
                   v
               Editor Agent
                   |
            +------+------+
            |             |
         Rejected      Approved
            |             |
            v             |
       Scriptwriter       |
            |             |
            +-------------+
                   |
                   v
               SEO Agent
                   |
                   v
                  END
```

The workflow is orchestrated using LangGraph's state graph, conditional edges and checkpointing.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES Modules) | Main programming language |
| Node.js | Runtime environment |
| LangGraph.js | Multi-agent workflow orchestration |
| LangChain.js | LLM integration |
| Ollama | Local LLM execution |
| Qwen 2.5 3B | Language model |
| Wikipedia API | Research data source |

## 📁 Project Structure

```text
ai-documentary-studio/
├── src/
│   ├── config/
│   │   └── model.js
│   ├── agents/
│   │   ├── supervisorAgent.js
│   │   ├── researcherAgent.js
│   │   ├── factCheckerAgent.js
│   │   ├── scriptwriterAgent.js
│   │   ├── editorAgent.js
│   │   └── seoAgent.js
│   ├── services/
│   │   └── wikipediaService.js
│   ├── graph/
│   │   └── productionGraph.js
│   ├── utils/
│   │   └── modelOutput.js
│   └── index.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 🧠 What I Learned

Building this project helped me understand:

- Multi-agent system architecture.
- Agent specialization and collaboration.
- LangGraph state management.
- Nodes, edges and conditional routing.
- Agent revision loops.
- Local LLM integration using Ollama.
- Research-based AI workflows.
- Workflow checkpointing.

## ⚠️ Limitations

- Research currently uses Wikipedia as its primary source.
- Fact-checking is limited to the retrieved research and does not guarantee factual accuracy.
- Output quality depends on the local language model.
- MemorySaver stores checkpoints in memory and does not provide permanent storage.
- Human review is recommended before publishing generated content.