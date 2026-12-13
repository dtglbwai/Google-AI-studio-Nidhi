
import React from 'react';
import { BrainCircuitIcon, WrenchScrewdriverIcon, DelegationIcon, StrategyPyramidIcon, BuildIcon, RobotIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

export const AGENTIC_AI_MODULES: LearningModule[] = [
  {
    id: 'agentic-ai-intro',
    title: 'Introduction to Agentic AI and LLMs',
    description: 'Foundation of Agentic AI, LLM principles, and prompt engineering.',
    icon: BrainCircuitIcon,
    content: `
# Module 1: Introduction to Agentic AI and Large Language Models (LLMs)

This module establishes the foundational knowledge required to understand and build agentic systems.

## Key Learning Objectives
- Define Agentic AI and differentiate it from traditional AI.
- Understand the architecture and core principles of Large Language Models (LLMs).
- Master advanced prompt engineering techniques to effectively control LLM behavior.
- Explore the concept of agents as autonomous entities that can reason, plan, and act.

---

## What is Agentic AI?
Agentic AI refers to artificial intelligence systems, or agents, that can proactively and autonomously achieve goals. Unlike passive models that simply respond to queries, agents can perform a sequence of operations, use tools, and adapt their strategy based on the environment.

### Core Concepts:
*   **Agency:** The capacity of an AI to act independently and make choices.
*   **LLM as a Reasoning Engine:** Using the language and reasoning capabilities of LLMs as the "brain" of an agent.
*   **Tool Use:** Enabling agents to interact with external systems, APIs, and data sources.
`
  },
  {
    id: 'agentic-ai-design',
    title: 'Agentic AI Design and Development',
    description: 'Learn to design, develop, and evaluate Agentic AI workflows and pipelines.',
    icon: WrenchScrewdriverIcon,
    content: `
# Module 2: Agentic AI Design and Development

This module covers the practical lifecycle of creating robust agentic AI systems, from conception to evaluation.

## Key Learning Objectives
- Learn methodologies for designing agentic workflows and pipelines.
- Gain hands-on experience in developing agents using popular frameworks.
- Understand how to implement tool-use capabilities for agents.
- Establish metrics and frameworks for evaluating agent performance and reliability.

---

## The Agent Development Lifecycle

1.  **Goal Definition:** Clearly defining what the agent is supposed to achieve.
2.  **Tool Selection:** Identifying and integrating the necessary APIs, functions, or data sources the agent will need.
3.  **Prompt Engineering:** Crafting the system prompt and instructions that guide the agent's reasoning process.
4.  **Testing & Evaluation:** Rigorously testing the agent's ability to handle various scenarios and measuring its success rate.
5.  **Deployment & Monitoring:** Deploying the agent and monitoring its performance in a live environment.
`
  },
  {
    id: 'autonomous-agents',
    title: 'Autonomous Agents',
    description: 'Explore autonomous agents, decision-making, and memory management.',
    icon: RobotIcon,
    content: `
# Module 3: Autonomous Agents

This module dives deep into the architecture of single autonomous agents, focusing on their ability to make decisions and maintain context.

## Key Learning Objectives
- Explore popular agent architectures like ReAct (Reason and Act).
- Understand how agents decide which tools to use and when.
- Learn techniques for managing agent memory, including short-term and long-term storage.
- Implement reflection and self-correction mechanisms for agents to learn from their mistakes.

---

## The ReAct Framework
The ReAct framework is a powerful paradigm that combines reasoning and acting. An agent operating under ReAct follows a **Thought -> Action -> Observation** loop:

*   **Thought:** The agent reasons about the current situation and decides what to do next.
*   **Action:** The agent executes an action, such as calling a tool or API.
*   **Observation:** The agent receives the result of its action and uses this new information for its next thought.

This iterative process allows agents to tackle complex, multi-step problems that require dynamic planning.
`
  },
    {
    id: 'multi-agent-systems',
    title: 'Multi-Agent Systems',
    description: 'Understand the collaboration and communication between multiple AI agents.',
    icon: DelegationIcon,
    content: `
# Module 4: Multi-Agent Systems

This module expands from single agents to systems where multiple agents collaborate to solve even more complex problems.

## Key Learning Objectives
- Understand the principles and benefits of multi-agent collaboration.
- Explore different architectures for multi-agent systems (e.g., hierarchical, collaborative).
- Design communication protocols for agents to share information and delegate tasks.
- Analyze the challenges of coordinating multiple autonomous agents.

---

## Why Use Multi-Agent Systems?
Just as in human teams, specialized agents can collaborate to achieve more than a single generalist agent could.

*   **Specialization:** Each agent can be an expert in a specific domain (e.g., a "researcher" agent and a "writer" agent).
*   **Parallelization:** Tasks can be divided and conquered by multiple agents working simultaneously.
*   **Resilience:** The system can be more robust if one agent fails, as others can potentially take over.

Examples include systems where one agent plans the work, another executes it, and a third reviews the output for quality.
`
  },
  {
    id: 'agentic-ai-in-practice',
    title: 'Agentic AI in Practice',
    description: 'Discover real-world applications and case studies across various industries.',
    icon: BuildIcon,
    content: `
# Module 5: Agentic AI in Practice: Applications and Case Studies

This module showcases how Agentic AI is being applied to solve real-world problems today.

## Key Learning Objectives
- Analyze successful implementations of Agentic AI in fields like finance, healthcare, and customer service.
- Understand the challenges and ethical considerations of deploying agentic systems.
- Explore the future trends and potential impact of Agentic AI on society and industry.
- Gain insights into building a career in the field of Agentic AI.

---

### Example Case Study: Automated Customer Support
An agentic system can handle complex customer queries by:
1.  **Understanding Intent:** Using an LLM to grasp the customer's issue.
2.  **Using Tools:** Accessing a knowledge base or CRM via an API to look up order details.
3.  **Taking Action:** Initiating a refund or creating a support ticket.
4.  **Communicating:** Responding to the customer with a clear summary of the action taken.
`
  },
  {
    id: 'agentic-ai-capstone',
    title: 'Capstone Project',
    description: 'Apply your skills to build a real-world Agentic AI application.',
    icon: StrategyPyramidIcon,
    content: `
# Module 6: Capstone Project

This final module is a hands-on project where you will apply all the concepts learned throughout the program to build a functional Agentic AI system.

## Project Goal
To design, develop, and demonstrate a multi-step agentic application that solves a real-world problem.

### Project Phases:
1.  **Proposal:** Define the problem your agent will solve, the tools it will use, and its expected workflow.
2.  **Development:** Build the agent using an appropriate framework, implementing its reasoning, tool use, and memory.
3.  **Evaluation:** Test your agent against a set of predefined benchmarks to measure its performance and reliability.
4.  **Presentation:** Prepare a demonstration and report detailing your agent's architecture, capabilities, and results.

This project will serve as a key portfolio piece, showcasing your expertise in building sophisticated AI applications.
`
  },
];