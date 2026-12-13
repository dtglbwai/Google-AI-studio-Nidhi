
import React from 'react';
import { RobotIcon, BuildIcon, DelegationIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const SOLA_AI_MODULES: LearningModule[] = [
  {
    id: 'sola-ai-intro',
    title: 'Introduction to Sola.ai',
    description: 'Discover the Sola.ai platform for visually building, deploying, and managing sophisticated AI agents.',
    icon: RobotIcon,
    content: `
# Module 1: Introduction to Sola.ai

Sola.ai is a comprehensive platform designed to abstract away the complexity of building agentic AI systems. It provides a visual, no-code/low-code environment for creating powerful agents that can reason, use tools, and accomplish complex tasks.

## Key Features
- **Visual Agent Builder:** Design agent workflows using a drag-and-drop canvas. Define triggers, logic, tool usage, and agent-to-agent communication visually.
- **Tool Marketplace:** A pre-built library of integrations with popular APIs and services. Easily give your agents access to search, databases, CRMs, and more.
- **Multi-Agent Orchestration:** Design systems where multiple specialized agents collaborate to solve problems, managed through a central orchestrator.
- **One-Click Deployment:** Deploy your agents as scalable, secure API endpoints with a single click.
- **Monitoring & Analytics:** Get detailed logs of your agents' thought processes and actions. Monitor performance, token usage, and costs from a central dashboard.
`
  },
  {
    id: 'sola-ai-first-agent',
    title: 'Building Your First Agent',
    description: 'A step-by-step guide to creating a simple "researcher" agent on the Sola.ai platform.',
    icon: BuildIcon,
    content: `
# Module 2: Building Your First Agent in Sola.ai

This tutorial will guide you through creating a simple but powerful "Researcher Agent" that can take a topic, search the web, and provide a summarized report.

## Goal
To build an agent that accepts a research topic and returns a summary of the top 3 search results.

## Steps in the Sola.ai Builder

### 1. Create a New Agent
*   From your dashboard, click "New Agent".
*   Give it a name: "Researcher Agent".

### 2. Set the Trigger
*   The default trigger is an "API Call". This is perfect, as it means we can start our agent by sending it a request with the research topic.
*   Define the input schema: Add an input field named \`topic\` of type \`string\`.

### 3. Add a Tool Node
*   Drag a "Tool" node onto the canvas and connect it to the trigger.
*   Open the Tool Marketplace and select the "Web Search" tool.
*   Configure the tool's "Query" parameter to use the input from our trigger. You can reference it like this: \`{{ trigger.topic }}\`.

### 4. Add a Language Model Node
*   Drag an "LLM" node onto the canvas and connect it to the search tool node.
*   This node will process the search results. In the prompt section, write:
    \`\`\`
    You are an expert research analyst. You have been given the following search results for the topic "{{ trigger.topic }}":

    {{ search_tool.results }}

    Please read through the results and provide a concise, bullet-point summary of the key findings.
    \`\`\`

### 5. Define the Output
*   Connect an "Output" node to the LLM node.
*   Configure the output to return the response from the LLM node.

### 6. Test and Deploy
*   Use the built-in testing panel to send a test topic (e.g., "The future of AI").
*   Once you're happy with the results, click "Deploy". Sola.ai will provide you with an API endpoint to call your new agent.
`
  },
  {
    id: 'sola-ai-multi-agent',
    title: 'Multi-Agent Collaboration',
    description: 'Learn to orchestrate a team of specialized agents to handle complex, multi-step tasks.',
    icon: DelegationIcon,
    content: `
# Module 3: Multi-Agent Collaboration in Sola.ai

Sola.ai excels at creating workflows where multiple agents collaborate. This is powerful because you can create specialized agents that are experts at one thing and have them work together.

## Goal
To build a system that writes a blog post. It will use a "Planner Agent", a "Researcher Agent", and a "Writer Agent".

## The Workflow

### 1. The Planner Agent (The Manager)
*   **Trigger:** Receives the high-level goal (e.g., "Write a blog post about the benefits of remote work").
*   **Action:** Its prompt instructs it to break the goal down into a series of steps (e.g., 1. Research benefits, 2. Research challenges, 3. Write an outline, 4. Draft the post, 5. Write a conclusion).
*   **Output:** A JSON array of tasks.

### 2. The Orchestrator
*   The output of the Planner is fed into Sola.ai's orchestrator. The orchestrator will loop through the tasks and delegate them to the appropriate agent.

### 3. The Researcher Agent (The Specialist)
*   **Input:** Receives tasks like "Research benefits of remote work".
*   **Tool:** Uses the Web Search tool.
*   **Output:** Returns the raw research findings.

### 4. The Writer Agent (The Specialist)
*   **Input:** Receives the research findings from the previous step and a task like "Draft the post".
*   **Action:** Its prompt instructs it to synthesize the research into a well-structured blog post.
*   **Output:** The final article.

This pattern, which Sola.ai makes easy to build visually, allows you to create far more robust and reliable AI systems than a single, monolithic agent.
`
  },
];
