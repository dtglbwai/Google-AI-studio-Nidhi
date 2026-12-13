
import React from 'react';
import { BrainCircuitIcon, WrenchScrewdriverIcon, DelegationIcon, StrategyPyramidIcon, BuildIcon, RobotIcon, StatusIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

export const AGENTIC_AI_WORKFLOW_MODULES: LearningModule[] = [
  {
    id: 'agentic-workflow-foundations',
    title: 'Foundations of Agentic AI',
    description: 'Explore the core concepts that define agentic systems and their reasoning engines.',
    icon: BrainCircuitIcon,
    content: `
# Module 1: Foundations of Agentic AI

This module introduces the fundamental concepts of Agentic AI, differentiating it from traditional AI and establishing the role of LLMs as their core.

## Key Learning Objectives
- Define what constitutes an "agent" in AI.
- Understand the role of Large Language Models (LLMs) as the reasoning engine for agents.
- Differentiate between passive, tool-using models and proactive, goal-driven agents.
- Explore the philosophical and practical implications of AI agency.

---

## What is an Agent?
An AI agent is a system that can perceive its environment, process that information, and act autonomously to achieve specific goals. Unlike a simple chatbot that only responds to direct input, an agent can initiate actions, make plans, and adapt its behavior over time.

### Key Characteristics:
*   **Autonomy:** Agents can operate without direct human intervention.
*   **Goal-Oriented:** Their actions are driven by a set of predefined objectives.
*   **Reactivity:** They can respond to changes in their environment.
*   **Proactiveness:** They can take initiative to achieve their goals.
`
  },
  {
    id: 'agentic-workflow-react',
    title: 'The Core Workflow: ReAct',
    description: 'Master the "Reason and Act" (ReAct) loop that powers modern agentic workflows.',
    icon: WrenchScrewdriverIcon,
    content: `
# Module 2: The Core Workflow: ReAct (Reason and Act)

This module dives deep into the fundamental operational loop that enables agents to perform complex tasks.

## Key Learning Objectives
- Understand the components of the Thought -> Action -> Observation loop.
- Analyze how this iterative process allows for dynamic problem-solving.
- Learn how to structure prompts to guide an agent through the ReAct framework.
- Implement a basic agent that follows the ReAct cycle.

---

## The Thought -> Action -> Observation Loop
The ReAct framework is the cornerstone of many agentic systems. It allows the agent to "think out loud" and dynamically plan its next steps.

1.  **Thought:** The agent analyzes its current state, its goal, and the information it has. It then newgates a hypothesis or a plan for its next step. This is the reasoning part.
2.  **Action:** Based on its thought process, the agent chooses and executes an action. This could be calling an external tool (like a search engine), running a piece of code, or asking a clarifying question.
3.  **Observation:** The agent receives the output or result from its action. This new information feeds back into the system, informing the next "Thought" and allowing the agent to assess its progress, correct its course, or plan the subsequent action.
`
  },
  {
    id: 'agentic-workflow-tools',
    title: 'Tool Integration & Function Calling',
    description: 'Learn how agents interact with the real world through APIs and custom functions.',
    icon: BuildIcon,
    content: `
# Module 3: Tool Integration & Function Calling

An agent's power comes from its ability to do things. This module covers how to equip agents with tools to interact with external systems.

## Key Learning Objectives
- Understand the concept of "tool use" in agentic AI.
- Learn how to define tools (functions) that an LLM can understand and call.
- Explore the mechanism of function calling in modern LLMs like Gemini.
- Implement agents that can use tools to access live data, interact with databases, or control other software.

---

## Giving Agents Capabilities
By themselves, LLMs are just text processors. To make them effective agents, we must give them tools. A "tool" is essentially a function or an API that the agent can decide to call.

### How it Works:
1.  **Tool Definition:** You provide the agent with a list of available tools, including their names, descriptions of what they do, and the parameters they accept.
2.  **Reasoning:** When faced with a task, the LLM reasons that it needs information or functionality that one of its tools can provide.
3.  **Function Call:** The model outputs a special, structured message indicating which tool it wants to call and with what arguments.
4.  **Execution:** Your code receives this message, executes the actual function/API call, and gets a result.
5.  **Observation:** You pass the result back to the model, which then uses this new information to continue its task.
`
  },
    {
    id: 'agentic-workflow-planning',
    title: 'Planning and Task Decomposition',
    description: 'Discover how agents break down large, complex goals into manageable steps.',
    icon: StrategyPyramidIcon,
    content: `
# Module 4: Planning and Task Decomposition

This module focuses on the agent's ability to strategize. For any non-trivial goal, an agent must be able to create a plan.

## Key Learning Objectives
- Understand different planning strategies for AI agents (e.g., step-by-step, tree-of-thought).
- Learn how to prompt an agent to decompose a high-level goal into a sequence of smaller, executable tasks.
- Explore techniques for agents to maintain and update their plans as they receive new information.
- Analyze the trade-offs between different planning complexities.

---

## From Goal to Action Plan
Task decomposition is the process of breaking a complex goal into a series of smaller, more manageable sub-tasks. An effective agent doesn't try to solve a big problem all at once. Instead, it creates a checklist or a plan.

**Example Goal:** "Plan a weekend trip to Paris for me."

**Decomposed Plan:**
1.  Find flight options for the specified dates.
2.  Research hotels in the Le Marais district within the budget.
3.  Identify three top-rated restaurants near the hotel.
4.  Create a daily itinerary with one museum and one landmark per day.
5.  Summarize the plan and total estimated cost.
`
  },
  {
    id: 'agentic-workflow-memory',
    title: 'Memory and State Management',
    description: 'Enable agents to learn and maintain context across long interactions.',
    icon: RobotIcon,
    content: `
# Module 5: Memory and State Management

For an agent to be effective, it must remember what it has done and learned. This module covers the critical concept of agent memory.

## Key Learning Objectives
- Differentiate between short-term (context window) and long-term memory for agents.
- Explore techniques for implementing long-term memory using vector databases and retrieval-augmented generation (RAG).
- Understand how agents can use memory to learn from past interactions and improve their performance.
- Implement a "scratchpad" for agents to keep track of their immediate state and thought process.

---

## Types of Agent Memory

*   **Short-Term Memory:** This is the conversation history or context window of the LLM. It's powerful but limited in size and is lost once the interaction ends.
*   **Long-Term Memory:** This is a persistent storage mechanism that allows an agent to recall information across multiple sessions. A common approach is to use a vector database, where the agent can store its observations and retrieve relevant memories when faced with a new task.
`
  },
  {
    id: 'agentic-workflow-multi-agent',
    title: 'Multi-Agent Collaboration',
    description: 'Build sophisticated workflows where multiple specialized agents work together.',
    icon: DelegationIcon,
    content: `
# Module 6: Multi-Agent Collaboration

This module explores how to create powerful systems by having multiple specialized agents collaborate, mimicking a team of human experts.

## Key Learning Objectives
- Understand the "society of agents" paradigm.
- Learn different patterns for multi-agent communication (e.g., hierarchical, broadcast).
- Design and implement workflows where agents have specific roles (e.g., Planner, Researcher, Coder, Critic).
- Manage the state and flow of information in a multi-agent system.

---

## Building a Team of AI Agents
Instead of one agent trying to do everything, a multi-agent system assigns specific roles to different agents. This allows for greater specialization and can lead to higher-quality results.

**Example Workflow: "Write a blog post about AI"**
1.  **Manager Agent:** Decomposes the task and coordinates the other agents.
2.  **Researcher Agent:** Uses a search tool to gather the latest information on the topic.
3.  **Writer Agent:** Takes the research and drafts the blog post.
4.  **Critic Agent:** Reviews the draft for accuracy, clarity, and tone, providing feedback.
5.  **Writer Agent:** Revises the draft based on the critic's feedback.
6.  **Manager Agent:** Approves the final version.
`
  },
  {
    id: 'agentic-workflow-evaluation',
    title: 'Deployment, Monitoring, and Evaluation',
    description: 'Deploy, monitor, and evaluate agentic workflows in real-world applications.',
    icon: StatusIcon,
    content: `
# Module 7: Deployment, Monitoring, and Evaluation

This module covers the critical final steps of the agentic workflow: taking your agent from a prototype to a reliable, production-ready system.

## Key Learning Objectives
- Understand different strategies for deploying agentic systems.
- Learn how to implement robust logging and monitoring to track agent behavior.
- Define and implement key metrics for evaluating agent performance (e.g., success rate, tool usage accuracy, cost).
- Explore techniques for debugging and improving underperforming agents.

---

## Deploying Agentic Systems
Moving an agent to production requires more than just running the code on a server. You need to consider scalability, reliability, and security.

### Deployment Patterns:
*   **API Endpoint:** Exposing the agent's capabilities through a REST or GraphQL API.
*   **Serverless Functions:** Deploying the agent as a serverless function (e.g., AWS Lambda, Google Cloud Functions) for scalability.
*   **Containerization:** Packaging the agent and its dependencies into a Docker container for portability.

## Monitoring and Logging
Once deployed, you need visibility into what your agent is doing.

*   **Structured Logging:** Log each step of the agent's ReAct loop (Thought, Action, Observation) in a structured format (like JSON). This makes it easy to query and analyze agent traces.
*   **Performance Monitoring:** Track latency, error rates, and token consumption to manage costs and ensure a good user experience.
*   **Alerting:** Set up alerts for critical failures, such as repeated tool failures or unexpected agent behavior.

## Evaluation Frameworks
How do you know if your agent is any good? You need a systematic way to evaluate its performance.

*   **Golden Datasets:** Create a "golden dataset" of test cases with known correct outcomes. Run your agent against this dataset to calculate its accuracy and success rate.
*   **Human-in-the-loop:** For complex, open-ended tasks, have human evaluators review the agent's output and provide a qualitative score.
*   **A/B Testing:** Deploy two different versions of your agent (e.g., with different prompts or models) and compare their performance on live traffic.
`
  },
];