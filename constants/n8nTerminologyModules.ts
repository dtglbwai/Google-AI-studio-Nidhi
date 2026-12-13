
import React from 'react';
import { AutomationFlowIcon, WrenchScrewdriverIcon, BuildIcon, PlayIcon, KeyIcon, ClipboardListIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const N8N_TERMINOLOGY_MODULES: LearningModule[] = [
  {
    id: 'n8n-what-is',
    title: 'What is n8n?',
    description: 'Understand the fundamentals of n8n and its role as a powerful workflow automation tool.',
    icon: AutomationFlowIcon,
    content: `
# What is n8n?

n8n (pronounced "n-eight-n") is a free, open, and "fair-code" licensed workflow automation tool. It allows you to connect different applications and services to automate repetitive tasks without extensive coding. Think of it as a visual way to build complex back-end processes.

## Key Concepts
- **Visual Workflow Editor:** You build automations on a canvas by connecting nodes, creating a clear, visual representation of your process.
- **Node-Based:** Every action or service is a "node." You can connect hundreds of different services or write your own custom nodes.
- **Self-Hostable:** You have complete control over your data by hosting n8n on your own infrastructure. A cloud version is also available.
- **Extendable:** If a service you need isn't available, you can easily create a new node for it using JavaScript or TypeScript.

n8n empowers both technical and non-technical users to build powerful automations, from simple notifications to complex data pipelines.
`
  },
  {
    id: 'n8n-workflows',
    title: 'Workflows',
    description: 'Learn about the core concept of a workflow: the canvas where you connect nodes to build automations.',
    icon: WrenchScrewdriverIcon,
    content: `
# Workflows

A **workflow** is the central concept in n8n. It's the digital canvas where you design and build your automation process.

## What is a Workflow?
A workflow is a series of connected nodes that represents a process. Data flows from one node to the next, with each node performing a specific operation on the data.

### Key Characteristics:
*   **Visual Representation:** The workflow provides a clear, easy-to-understand diagram of your automation logic.
*   **Data Flow:** Data is passed between nodes in a structured JSON format. Each node can access the output of the nodes that came before it.
*   **Execution Path:** The lines connecting the nodes define the order of operations. You can also create conditional paths (branches) so the workflow behaves differently based on the data.
*   **Activation:** Workflows can be inactive (in draft mode) or active. An active workflow will run automatically when its trigger condition is met.

A workflow always starts with one or more **Trigger nodes** and is followed by a series of action nodes.
`
  },
  {
    id: 'n8n-nodes',
    title: 'Nodes',
    description: 'Discover nodes, the fundamental building blocks of any n8n workflow that perform specific actions.',
    icon: BuildIcon,
    content: `
# Nodes

**Nodes** are the fundamental building blocks of an n8n workflow. Each node represents a specific action or operation.

## What is a Node?
A node is a pre-built block of functionality that connects to a specific service or performs a generic task.

### Types of Nodes:
1.  **Trigger Nodes:** These special nodes always start a workflow. They listen for an event and kick off the automation when that event occurs.
2.  **Regular (Action) Nodes:** These nodes perform an action. This could be:
    *   **Service Integration:** Connecting to an app like Slack, Google Sheets, or a database.
    *   **Core Logic:** Performing operations like setting data, checking conditions (IF node), merging data, or running code.

### Node Anatomy:
*   **Input:** A node receives data from the node(s) connected to it.
*   **Parameters:** You configure a node by setting its parameters in the settings panel. For example, in a "Send Email" node, the parameters would be the recipient, subject, and body.
*   **Output:** After a node executes its action, it produces output data that is then passed to the next node(s) in the workflow.
`
  },
  {
    id: 'n8n-triggers',
    title: 'Triggers',
    description: 'Understand Trigger nodes, the special nodes that automatically start a workflow based on an event.',
    icon: PlayIcon,
    content: `
# Triggers

A **Trigger node** is what starts a workflow automatically. Every workflow that runs on its own must begin with at least one trigger.

## How Triggers Work
Trigger nodes listen for specific events. When the event they are configured to listen for happens, they receive data and execute the workflow.

### Types of Triggers:
*   **Polling Triggers:** These triggers check a service at a regular interval (e.g., every 5 minutes) to see if there is new data.
    *   *Example:* The "Google Sheets" trigger can check every minute for a new row in a specific sheet.
*   **Webhook Triggers:** These triggers provide a unique URL. An external service can send data to this URL in real-time to start the workflow instantly. This is generally more efficient than polling.
    *   *Example:* The "Webhook" node can receive data from a form submission on your website.

A single workflow can have multiple triggers. If any of the triggers are activated, the workflow will start. You cannot pass data *into* a trigger node from another node. It is always the starting point.
`
  },
  {
    id: 'n8n-credentials',
    title: 'Credentials',
    description: 'Learn how n8n securely stores and manages the authentication data needed to connect to third-party services.',
    icon: KeyIcon,
    content: `
# Credentials

**Credentials** are how n8n securely connects to third-party applications and services on your behalf.

## Why are Credentials Needed?
Most services require authentication to ensure that you have permission to access and modify data. For example, to add a row to a Google Sheet, you must prove to Google that you own that sheet. Credentials are the mechanism for proving this.

### How it Works:
1.  **Creating Credentials:** In n8n, you create a new set of credentials for a service (e.g., "My Google Account"). n8n guides you through the authentication process, which might involve providing an API key or logging in via OAuth2.
2.  **Secure Storage:** n8n encrypts and stores this authentication information. You do not need to paste your secret keys directly into your workflow nodes.
3.  **Using Credentials:** When you configure a node (e.g., a Google Sheets node), you simply select the credentials you created from a dropdown list. n8n handles the rest, using the stored information to authenticate its requests to the service.

This approach is secure because it keeps your sensitive API keys and tokens separate from your workflow logic, and they are stored in an encrypted format.
`
  },
  {
    id: 'n8n-executions',
    title: 'Executions',
    description: 'Explore Executions: the detailed logs of each time a workflow has run, essential for debugging and monitoring.',
    icon: ClipboardListIcon,
    content: `
# Executions

An **Execution** is a record of a single run of a workflow. Every time a workflow is triggered and runs, it generates an execution log.

## Understanding Executions
The Executions list is one of the most important parts of n8n for debugging and monitoring your automations.

### What an Execution Shows You:
*   **Status:** Whether the workflow run was successful or failed.
*   **Start Time:** When the workflow was triggered.
*   **Duration:** How long the workflow took to complete.
*   **Detailed View:** When you open a specific execution, you can see the exact path the workflow took. You can click on each node to inspect:
    *   The **input data** it received.
    *   The **output data** it produced.
    *   Any **errors** that occurred.

This detailed, step-by-step view of the data flow is invaluable for troubleshooting. If a workflow fails, you can pinpoint exactly which node failed and why by examining its input data and the error message in the execution log.
`
  },
];
