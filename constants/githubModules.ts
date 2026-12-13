
import React from 'react';
import { GitHubIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

export const GITHUB_MODULES: LearningModule[] = [
  {
    id: 'git-github-essentials',
    title: 'Git & GitHub Essentials',
    description: 'Master the fundamental concepts of Git version control and GitHub collaboration for developers.',
    icon: GitHubIcon,
    relatedApiCategories: ['Development'],
    content: `
# Git & GitHub Essentials

This module covers the foundational knowledge required for version control with Git and collaboration on GitHub.

## What is Git?
Git is a distributed version control system, which means it's a tool that tracks changes in computer files and is used to help coordinate work among several people on a project. It's primarily used for source code management in software development, but it can be used to track changes in any set of files.

---

## Core Git Commands

### 1. \`git init\`
Initializes a new Git repository in the current directory. This creates a hidden \`.git\` folder where Git stores all the history and metadata for your project.

\`\`\`bash
# Navigate to your project folder
cd my-project

# Initialize a new Git repository
git init
\`\`\`

### 2. \`git add\`
Adds changes in the working directory to the staging area. This tells Git you want to include updates to a particular file in the next commit.

\`\`\`bash
# Add a specific file to the staging area
git add README.md

# Add all new and modified files to the staging area
git add .
\`\`\`

### 3. \`git commit\`
Saves your staged changes to the repository's history. Each commit is a snapshot of your project at a specific point in time and has a unique ID and a descriptive message.

\`\`\`bash
# Commit the staged changes with a message
git commit -m "feat: Add initial project setup"
\`\`\`

### 4. \`git push\`
Uploads your local repository content to a remote repository (like GitHub). This is how you share your changes with others.

\`\`\`bash
# Push your commits to the 'main' branch on the 'origin' remote
git push origin main
\`\`\`

### 5. \`git pull\`
Fetches changes from a remote repository and merges them into your current local branch. This is how you get the latest changes made by others.

\`\`\`bash
# Pull the latest changes from the 'main' branch on 'origin'
git pull origin main
\`\`\`

---

## What is GitHub?
GitHub is a web-based platform that provides hosting for software development and version control using Git. It provides the distributed version control of Git plus access control, bug tracking, software feature requests, task management, continuous integration, and wikis for every project.

### Key GitHub Concepts:
*   **Repository (Repo):** A project's folder. A repo contains all of the project files (including documentation), and stores each file's revision history.
*   **Branch:** A parallel version of a repository. It allows you to work on different parts of a project without impacting the main version. The default branch is usually called \`main\`.
*   **Pull Request (PR):** A way to propose changes to a repository. You make changes on a branch and then submit a pull request to have your changes reviewed and merged into the main branch.
*   **Fork:** A personal copy of another user's repository that lives on your account. Forks allow you to freely experiment with changes without affecting the original project.
`
  },
];
