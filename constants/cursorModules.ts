
import React from 'react';
import { CursorIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

export const CURSOR_MODULES: LearningModule[] = [
  {
    id: 'cursor-ai-editor-intro',
    title: 'Introduction to Cursor',
    description: 'Discover Cursor, the AI-first code editor designed for pair-programming with AI.',
    icon: CursorIcon,
    content: `
# Introduction to Cursor: The AI-First Code Editor

This module provides an overview of Cursor, a code editor built from the ground up to integrate artificial intelligence seamlessly into your development workflow.

## What is Cursor?
Cursor is a fork of Visual Studio Code (VS Code) that is specifically designed for "AI pair programming." It takes the familiar interface and powerful features of VS Code and enhances them with deeply integrated AI capabilities. The goal is to help developers write, understand, and refactor code faster and more efficiently.

---

## Core Features of Cursor

### 1. **AI Chat with Full Codebase Context**
Unlike other AI assistants that have limited context, Cursor's chat can read and understand your entire project. You can ask complex questions, get help with debugging, and generate code based on the existing structure of your application.
*   **Ask about your code:** "What does the \`useConversation\` hook do?"
*   **Debug errors:** Paste an error message and ask "Why am I getting this error and how do I fix it?"
*   **Plan features:** "What files do I need to modify to add a user profile page?"

### 2. **Inline AI Edits ("Ctrl+K")**
This is one of Cursor's most powerful features. You can select any block of code and use a simple command (\`Ctrl+K\` or \`Cmd+K\`) to give the AI instructions. The AI will then generate a diff of the proposed changes, which you can accept, reject, or ask for modifications.
*   **Generate code:** Select a function signature and ask it to "implement this function."
*   **Refactor code:** Highlight a complex block and instruct it to "refactor this to be more readable."
*   **Add comments:** Select a function and ask it to "add documentation for this code."

### 3. **AI-Powered Linting and Auto-Fixes**
Cursor can automatically identify bugs, style issues, and potential improvements in your code as you type. It will highlight the relevant lines and often suggest a one-click fix.

### 4. **"Chat with Docs" Feature**
You can point Cursor to specific documentation (like React, Stripe, etc.), and the AI will use that information to provide more accurate and context-aware answers. This saves you from constantly switching between your editor and a web browser.

---

## Getting Started with Cursor

1.  **Download:** Visit the official [Cursor website](https://cursor.com/) and download the application for your operating system.
2.  **Open a Project:** Open an existing project folder just as you would with VS Code.
3.  **Use the Chat:** Open the AI chat panel and start asking questions about your code.
4.  **Try an Inline Edit:** Select a piece of code, press \`Cmd+K\` (Mac) or \`Ctrl+K\` (Windows/Linux), and type a prompt.

Cursor aims to make AI an indispensable part of the coding process, transforming it from a separate tool into a true programming partner.
`
  },
];