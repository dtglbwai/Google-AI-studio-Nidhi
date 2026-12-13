
import React from 'react';
import { RobotIcon, StrategyPyramidIcon, DelegationIcon, RefreshCwIcon, UsersIcon, UserCheckIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const AGENTIC_AI_WORKFLOW_SETUP_MODULES: LearningModule[] = [
  {
    id: 'setup-react-loop',
    title: 'The ReAct Loop',
    description: 'The fundamental building block of all agentic systems: a loop of Reason, Action, and Observation.',
    icon: RefreshCwIcon,
    content: `
# 1. The ReAct Loop (Reason + Act)

The ReAct framework is the most fundamental pattern in agentic AI. It's the core engine that allows an agent to think and act iteratively to solve problems.

## Key Concept
The workflow is a simple, powerful loop: **Thought → Action → Observation**.

1.  **Thought:** The agent uses its reasoning ability (the LLM) to analyze the current goal and the information it has. It decides what to do next. It might think, "To answer the user's question about the weather, I need to use my search tool."
2.  **Action:** The agent executes the action it decided on. This usually involves calling a specific tool, like a search engine API, a calculator, or a code interpreter.
3.  **Observation:** The agent receives the result of its action (e.g., the search results, the calculation's answer). This result is then fed back into the loop as new information for its next **Thought**.

This cycle repeats until the agent determines that it has successfully completed the original goal.

## Use Cases
*   Answering complex questions that require external information.
*   Executing simple, multi-step tasks.
*   The foundational logic for almost all more complex agent setups.

## Strengths
*   **Simplicity:** Easy to implement and debug.
*   **Transparency:** By logging the "thoughts," you can understand the agent's reasoning process.

## Weaknesses
*   **Limited Scope:** Can struggle with very complex, long-term plans as it only decides one step at a time.
*   **Can Get Stuck:** May fall into repetitive loops if it can't find a path forward.
`
  },
  {
    id: 'setup-sequential-workflow',
    title: 'Sequential Workflow (Assembly Line)',
    description: 'A pipeline where specialized agents work in sequence, each passing their output to the next.',
    icon: StrategyPyramidIcon,
    content: `
# 2. Sequential Workflow (Assembly Line)

This pattern organizes multiple specialized agents into a pipeline, just like a factory assembly line. The output of one agent becomes the input for the next.

## Key Concept
**Agent A → Agent B → Agent C → Final Output**

Each agent has a distinct role and expertise. This allows for a clear separation of concerns and often leads to higher-quality results than a single, generalist agent.

## Example: The "Blog Post Factory"
1.  **Input:** A simple topic, e.g., "The benefits of AI in marketing."
2.  **Agent A (Researcher):** Takes the topic, uses a search tool to find relevant articles and data, and outputs a list of sources and key points.
3.  **Agent B (Writer):** Takes the research findings from Agent A and writes a first draft of the blog post.
4.  **Agent C (Editor/Critic):** Takes the draft from Agent B, proofreads it for grammar, checks for clarity and tone, and outputs the final, polished article.

## Use Cases
*   Content creation (writing, coding, creating reports).
*   Data processing pipelines (e.g., fetch data, clean it, analyze it, visualize it).
*   Any process that has clear, distinct steps.

## Strengths
*   **Specialization:** Each agent can be fine-tuned with specific instructions, leading to better performance in its domain.
*   **Modularity:** It's easy to swap out or upgrade one agent in the chain without affecting the others.
*   **Predictable Process:** The workflow is linear and easy to follow.

## Weaknesses
*   **Rigid:** The process is fixed. It can't easily adapt or go back a step if new information arises.
*   **Error Propagation:** An error or poor-quality output from an early agent will negatively impact all subsequent agents.
`
  },
  {
    id: 'setup-hierarchical-workflow',
    title: 'Hierarchical Workflow (Manager-Worker)',
    description: 'A manager agent decomposes a task and delegates sub-tasks to a team of specialized worker agents.',
    icon: DelegationIcon,
    content: `
# 3. Hierarchical Workflow (Manager-Worker)

This is one of the most popular and powerful multi-agent patterns. It mimics a human team structure with a manager who delegates tasks to specialized team members.

## Key Concept
A central **Manager (or Orchestrator) Agent** is responsible for planning and coordination. It communicates with a team of **Worker Agents**, each with a specific skill or tool.

## The Process
1.  **Planning:** The Manager Agent receives a complex goal (e.g., "Build a simple website for my new coffee shop"). It breaks this goal down into a high-level plan (e.g., 1. Design the UI, 2. Write the code, 3. Write the marketing copy).
2.  **Delegation:** The Manager Agent assigns each task to the most appropriate Worker Agent.
    *   "Design the UI" → **Designer Agent**
    *   "Write the code" → **Developer Agent**
    *   "Write the copy" → **Copywriter Agent**
3.  **Execution:** The Worker Agents execute their tasks (often using their own ReAct loops and tools) and report their results back to the Manager.
4.  **Synthesis:** The Manager Agent collects the results from the workers and assembles the final output. If necessary, it can delegate further tasks or ask for revisions.

The **Ring Topology Workflow** is a visual representation of this hierarchical pattern.

## Use Cases
*   Software development and code generation.
*   Complex research and report generation.
*   Automating business processes that involve multiple departments or roles.

## Strengths
*   **Dynamic & Adaptive:** The manager can change the plan based on the results from workers.
*   **Scalable:** You can easily add new worker agents with new skills to the team.
*   **Efficient:** Allows for parallel execution of tasks if multiple workers can operate at the same time.

## Weaknesses
*   **Complexity:** More complex to set up and manage the communication between agents.
*   **Potential Bottleneck:** The Manager Agent can become a bottleneck if it's not efficient at planning and delegation.
`
  },
  {
    id: 'setup-reflective-workflow',
    title: 'Reflective Workflow (Self-Correction)',
    description: 'An agent, or a separate "critic" agent, reviews and improves its own work in a loop to enhance quality.',
    icon: RobotIcon,
    content: `
# 4. Reflective Workflow (Self-Correction)

This pattern is designed to improve the quality and reliability of an agent's output by introducing a review-and-refine loop.

## Key Concept
An agent's initial output is not considered final. It is passed through a "reflection" step where it is critically evaluated and improved.

## Two Main Implementations

### 1. Self-Reflection
The same agent that produced the work is given a new prompt to critique its own output.
*   **Step 1 (Generate):** The agent creates the initial output (e.g., writes a piece of code).
*   **Step 2 (Reflect):** The agent is then prompted: "Here is the code you just wrote. Review it for bugs, edge cases, and adherence to best practices. Provide a list of specific improvements."
*   **Step 3 (Refine):** The agent takes its own feedback and generates a new, improved version of the code. This loop can repeat several times.

### 2. Critic Agent
This is a variation of the Sequential Workflow, but implemented as a loop.
*   **Agent A (Creator):** Produces the initial work.
*   **Agent B (Critic):** Receives the work. Its sole purpose is to find flaws, suggest improvements, and check against a set of quality criteria.
*   The feedback from the Critic is passed back to the Creator, which then generates a new version. This continues until the Critic approves the work.

## Use Cases
*   Improving the quality of generated code.
*   Enhancing the coherence and accuracy of written content.
*   Ensuring an output meets a specific set of complex constraints.

## Strengths
*   **Higher Quality:** Leads to more robust and polished final outputs.
*   **Reduced "Hallucinations":** The review step helps catch factual errors or nonsensical statements.

## Weaknesses
*   **Slower:** The iterative process takes more time and uses more tokens.
*   **Requires Careful Prompting:** The reflection/critic prompts must be well-designed to be effective.
`
  },
  {
    id: 'setup-multi-perspective-debate',
    title: 'Multi-Perspective Debate',
    description: 'Multiple agents tackle the same problem from different angles and then synthesize their results.',
    icon: UsersIcon,
    content: `
# 5. Multi-Perspective Debate

This advanced pattern leverages multiple agents to explore a problem from different viewpoints, reducing bias and uncovering more comprehensive solutions.

## Key Concept
Instead of a single line of reasoning, you generate several. Multiple agents are given the same initial prompt but are instructed to adopt different "personas" or approaches.

## The Process
1.  **Generation:** Three (or more) independent agents are given the same task.
    *   **Agent A:** Prompted to be a "cautious and skeptical analyst," focusing on risks and potential downsides.
    *   **Agent B:** Prompted to be an "optimistic innovator," focusing on opportunities and creative solutions.
    *   **Agent C:** Prompted to be a "data-driven pragmatist," focusing only on the available evidence.
2.  **Debate/Synthesis:** The outputs from all agents are collected. They are then presented to a final **"Synthesizer" or "Manager" Agent**.
3.  **Final Output:** The Synthesizer Agent is prompted to: "You have received three different analyses of the same problem. Your task is to review all perspectives, identify the common ground, resolve the contradictions, and produce a single, balanced, and comprehensive final recommendation."

## Use Cases
*   Complex decision-making and business strategy.
*   Mitigating bias in analytical reports.
*   Generating creative ideas by forcing exploration of unconventional angles.

## Strengths
*   **Reduces Bias:** A single LLM can have inherent biases. Using multiple personas helps to surface and counteract them.
*   **More Robust Solutions:** The final output is more likely to be well-rounded and have considered potential risks and opportunities.
*   **Enhanced Creativity:** Forces the exploration of a wider solution space.

## Weaknesses
*   **High Cost:** Runs the same prompt multiple times, leading to higher token consumption and cost.
*   **Complex Synthesis:** The final synthesis step can be challenging and requires a very capable model.
`
  },
  {
    id: 'setup-human-in-the-loop',
    title: 'Human-in-the-Loop (HITL)',
    description: 'Workflows that strategically pause and request human input, approval, or feedback at critical junctures.',
    icon: UserCheckIcon,
    content: `
# 6. Human-in-the-Loop (HITL)

For critical or high-stakes tasks, full autonomy is not always desirable. The Human-in-the-Loop pattern integrates human oversight directly into the agentic workflow.

## Key Concept
The agent is designed to recognize specific points in a process where it needs to stop and wait for input from a human user.

## Implementation Points
An agent can be programmed to pause and ask for confirmation at various stages:

*   **Plan Validation:** After an agent creates a plan but before it starts executing, it presents the plan to a human for approval. "This is my plan to solve your request. Do you approve, or would you like to make changes?"
*   **Tool Use Confirmation:** Before performing a potentially destructive or costly action (e.g., deleting a file, sending an email to a large list, running a large database query), the agent asks for permission. "I am about to delete the file 'old_data.csv'. Please confirm."
*   **Ambiguity Resolution:** When the agent is unsure how to proceed or receives conflicting information, it can ask the user for clarification. "I found two different people named 'John Smith' in the database. Which one are you referring to?"

## Use Cases
*   Systems that interact with production environments (e.g., deploying code, modifying databases).
*   Automating sensitive communications (e.g., customer support, marketing emails).
*   Any application where the cost of an error is high.

## Strengths
*   **Safety & Reliability:** Drastically reduces the risk of unintended consequences.
*   **Trust:** Users are more likely to trust and adopt a system that keeps them in control.
*   **Handles Ambiguity:** Provides an escape hatch for situations the agent wasn't explicitly trained to handle.

## Weaknesses
*   **Breaks Full Automation:** The process is no longer fully autonomous and depends on human availability.
*   **UI/UX Challenges:** Requires a well-designed user interface for the agent to communicate with the human and receive input.
`
  },
];
