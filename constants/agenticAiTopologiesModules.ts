
import React from 'react';
import { DelegationIcon, StrategyPyramidIcon, UsersIcon, RefreshCwIcon, BuildIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const AGENTIC_AI_TOPOLOGIES_MODULES: LearningModule[] = [
  {
    id: 'topology-star',
    title: 'Star (Centralized) Topology',
    description: 'A "hub-and-spoke" model where a central agent coordinates a team of specialized worker agents.',
    icon: DelegationIcon,
    content: `
# 1. Star (Centralized) Topology

This is the most common and intuitive multi-agent topology, mirroring a typical manager-and-team structure. It is also known as a Hub-and-Spoke model.

## Key Concept
A single **Orchestrator (or Manager) Agent** acts as the central hub. It communicates directly with several **Worker Agents**. Crucially, the worker agents do not communicate with each other; all information flows through the central orchestrator.

## Communication Flow
1.  A task is given to the Orchestrator Agent.
2.  The Orchestrator breaks down the task and delegates specific sub-tasks to the appropriate Worker Agents.
3.  Worker Agents perform their tasks and report the results back to the Orchestrator.
4.  The Orchestrator synthesizes the results from all workers to produce the final output.

This is the underlying structure of the **Hierarchical Workflow** pattern.

## Use Cases
*   Software development (e.g., a manager agent delegating coding, testing, and documentation to different worker agents).
*   Automated business processes where a central decision-point is required.

## Strengths
*   **Simple Control Flow:** Easy to understand and manage, as all logic and state is centralized.
*   **Clear Roles:** Responsibilities are well-defined.
*   **Easy to Debug:** You can trace the entire process by looking at the orchestrator's logs.

## Weaknesses
*   **Single Point of Failure:** If the orchestrator agent fails, the entire system stops.
*   **Bottleneck:** The orchestrator can become a bottleneck if it has to manage too many workers or if the synthesis task is very complex.
`
  },
  {
    id: 'topology-pipeline',
    title: 'Pipeline (Linear) Topology',
    description: 'A sequential structure where agents are arranged in a line, each passing its output to the next.',
    icon: StrategyPyramidIcon,
    content: `
# 2. Pipeline (Linear) Topology

This topology arranges agents in a sequence, creating a processing pipeline. It's the structural equivalent of the **Sequential Workflow** pattern.

## Key Concept
Agents are connected in a straight line: **Agent A → Agent B → Agent C**. The output of the agent at each step becomes the direct input for the very next agent in the sequence. There are no branches or loops back.

## Communication Flow
1.  Agent A receives the initial input and performs its specialized task.
2.  Agent A's output is passed directly and exclusively to Agent B.
3.  Agent B performs its task on the data it received from A.
4.  Agent B's output is passed to Agent C, and so on, until the final agent produces the result.

## Use Cases
*   **Content Generation:** A researcher agent feeds information to a writer agent, who feeds a draft to an editor agent.
*   **Data Transformation (ETL):** An agent extracts data, a second agent transforms/cleans it, and a third agent loads it into a database.

## Strengths
*   **Simplicity:** Very easy to design and implement.
*   **High Specialization:** Allows for the creation of highly optimized agents for each specific step in the process.
*   **Predictable:** The flow is linear and deterministic.

## Weaknesses
*   **Inflexible:** The sequence is fixed. It cannot adapt to changing conditions or decide to skip a step.
*   **Error Propagation:** A mistake made by an early agent in the pipeline will corrupt the input for all subsequent agents, potentially leading to a completely incorrect final output.
`
  },
  {
    id: 'topology-p2p',
    title: 'Peer-to-Peer (Decentralized) Topology',
    description: 'A collaborative network where all agents are equal and can communicate directly with any other agent.',
    icon: UsersIcon,
    content: `
# 3. Peer-to-Peer (Decentralized) Topology

In this topology, there is no central leader or predefined sequence. Every agent is an equal peer and can communicate directly with any other agent in the network.

## Key Concept
Agents form a collaborative network. Communication is dynamic and based on the needs of the task. An agent can choose to "talk" to another agent if it believes that agent has the information or skill it needs.

## Communication Flow
*   An agent might broadcast a request to all other agents (e.g., "Does anyone have information about topic X?").
*   An agent might directly message another agent it knows has a specific skill (e.g., Agent A messages Agent D: "Please run this code for me and give me the result.").
*   Agents might form temporary sub-groups to work on a specific part of a problem.

## Use Cases
*   **Complex Problem Solving:** Where the path to a solution is not known in advance and requires dynamic collaboration (e.g., brainstorming, scientific discovery).
*   **Decentralized Systems:** Applications running on blockchain or other P2P networks.
*   **Robust Systems:** The system can continue to function even if some agents fail, as there is no single point of failure.

## Strengths
*   **Highly Flexible and Adaptive:** The system can create novel solutions by allowing for emergent collaboration.
*   **Resilient:** No single point of failure.
*   **Scalable:** New agents can be easily added to the network.

## Weaknesses
*   **High Complexity:** Very difficult to design, manage, and debug. The "emergent behavior" can be unpredictable.
*   **Coordination Challenges:** Achieving consensus or avoiding conflicting actions can be very difficult without a central coordinator.
*   **Communication Overhead:** Can lead to a lot of messages being passed between agents, which can be inefficient.
`
  },
  {
    id: 'topology-tree',
    title: 'Tree (Hierarchical) Topology',
    description: 'A multi-level management structure, like a corporate org chart, for complex task delegation.',
    icon: StrategyPyramidIcon,
    content: `
# 4. Tree (Hierarchical) Topology

This is an extension of the Star Topology. Instead of a single manager, it creates a multi-level hierarchy of agents, similar to a traditional corporate organization chart.

## Key Concept
A top-level **"CEO" Agent** delegates tasks to several **"Manager" Agents**. Each Manager Agent might then break its task down further and delegate sub-tasks to a team of **"Worker" Agents**.

## Communication Flow
*   The CEO Agent receives a very high-level, complex goal.
*   It delegates large components of the goal to its direct reports (the Manager Agents). For example, "Marketing Manager, create a launch campaign. Engineering Manager, build the feature."
*   Each Manager Agent then creates its own plan and delegates smaller, more granular tasks to its team of Worker Agents.
*   Results flow back up the chain of command.

## Use Cases
*   **Large-Scale Project Automation:** Automating an entire software project, from design to deployment.
*   **Complex System Simulation:** Modeling complex organizations or ecosystems where different levels of control exist.

## Strengths
*   **Handles Extreme Complexity:** Excellent for breaking down massive, multifaceted problems into manageable parts.
*   **Clear Chain of Command:** The flow of information and responsibility is well-defined.
*   **Scalable:** You can add new branches or levels to the tree to handle more complexity.

## Weaknesses
*   **Rigid Structure:** The hierarchy is fixed, which can stifle creative, cross-functional collaboration.
*   **Communication Delays:** Information has to travel up and down the tree, which can be slower than direct communication.
*   **Multiple Points of Failure:** While more resilient than a Star topology, the failure of a key Manager Agent can disable an entire branch of the system.
`
  },
  {
    id: 'topology-ring',
    title: 'Ring Topology',
    description: 'A circular communication pattern where each agent passes information to its immediate neighbor.',
    icon: RefreshCwIcon,
    content: `
# 5. Ring Topology

In a ring topology, agents are arranged in a circle. Each agent communicates directly and only with its two immediate neighbors: the one before it and the one after it.

## Key Concept
Information is passed sequentially around the ring, often being modified or added to by each agent in turn. This is useful for iterative refinement processes.

## Communication Flow
1.  Agent A starts with a piece of data.
2.  It processes the data and passes its output to Agent B.
3.  Agent B processes the data it received from A and passes its output to Agent C.
4.  ...this continues around the ring until the data returns to Agent A, often in a more refined state. The loop can continue for a set number of iterations or until a certain condition is met.

## Use Cases
*   **Iterative Refinement:** An agent writes a draft, passes it to a critic agent, who passes suggestions to an editor agent, who passes a revised draft back to the original writer for another pass.
*   **Consensus Algorithms:** Used in some distributed systems for agents to agree on a state.
*   **The "Reflective Workflow" pattern can be implemented as a two-agent ring.**

## Strengths
*   **Simple and Orderly:** The communication path is well-defined and predictable.
*   **Good for Iterative Processes:** Naturally supports workflows that require multiple rounds of improvement.

## Weaknesses
*   **Single Point of Failure:** If one agent in the ring fails, the entire communication cycle is broken.
*   **Slow Communication:** A message from Agent A to Agent D might have to pass through B and C first, causing delays.
`
  },
  {
    id: 'topology-hybrid',
    title: 'Hybrid Topologies',
    description: 'Combine different topologies to create powerful and flexible custom agentic architectures.',
    icon: BuildIcon,
    content: `
# 6. Hybrid Topologies

In practice, the most effective and sophisticated agentic systems rarely use a single, pure topology. Instead, they combine elements from different patterns to create a hybrid architecture that fits the specific problem they are trying to solve.

## Key Concept
A hybrid topology is any combination of the basic topologies (Star, Pipeline, P2P, Tree, Ring).

## Example Hybrid Architectures

### 1. Hierarchical with P2P Teams
*   A **Tree or Star** topology is used for high-level management and delegation.
*   However, the worker agents within a specific team (e.g., the "development team") are allowed to communicate with each other in a **Peer-to-Peer** fashion to collaborate on their specific sub-tasks without having to go through their manager for every small interaction.
*   **Benefit:** This combines the clear direction of a hierarchy with the collaborative flexibility of a P2P network.

### 2. Star of Pipelines
*   A central **Orchestrator Agent** (Star topology) is in charge.
*   Instead of delegating to single worker agents, it delegates tasks to entire **Pipelines** of agents.
*   **Example:** The Orchestrator tells the "Content Pipeline" (Researcher → Writer → Editor) to create a blog post, and simultaneously tells the "Social Media Pipeline" (Image Creator → Copywriter → Scheduler) to create a promotional campaign for it.
*   **Benefit:** Allows for the management of multiple complex, sequential sub-processes in parallel.

## Why Use Hybrid Topologies?
*   **Real-World Problems are Messy:** Real-world challenges often don't fit neatly into one simple structure.
*   **Balance Strengths and Weaknesses:** You can use one topology to mitigate the weaknesses of another. For example, adding P2P communication to a hierarchy makes it less rigid.
*   **Increased Sophistication:** Hybrid models allow for the creation of much more complex and capable agentic systems.

Designing an effective hybrid topology requires a deep understanding of the problem domain and the trade-offs of each basic architectural pattern.
`
  },
];
