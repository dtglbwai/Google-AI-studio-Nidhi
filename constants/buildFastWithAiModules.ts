
import React from 'react';
import { LightbulbIcon, WrenchScrewdriverIcon, CodeIcon, ClipboardListIcon, MegaphoneIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const BUILD_FAST_WITH_AI_MODULES: LearningModule[] = [
  {
    id: 'bfwai-ideation',
    title: 'AI-Powered Ideation & Validation',
    description: 'Use AI to brainstorm innovative ideas, define user personas, and validate market fit before writing a single line of code.',
    icon: LightbulbIcon,
    content: `
# Module 1: AI-Powered Ideation & Validation

The first step to building fast is to ensure you're building the *right* thing. AI can be an incredibly powerful partner in the earliest, most critical stages of product development.

## Key Learning Objectives
- Use LLMs for structured brainstorming sessions.
- Generate detailed user personas and user journey maps.
- Conduct AI-driven market research and competitive analysis.
- Validate your product idea by simulating user feedback.

---

## Brainstorming with AI
Don't just ask "give me some ideas." Instead, use structured prompting techniques to get high-quality output.

**Example Prompt:**
\`\`\`
Act as a seasoned product manager. I want to brainstorm ideas for a mobile app targeting busy parents of young children (ages 2-5). The goal is to reduce their daily stress. 

Generate 5 distinct app ideas using the SCAMPER framework (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse). For each idea, provide a brief description, the core problem it solves, and a potential monetization strategy.
\`\`\`

## Generating User Personas
AI can create rich, detailed user personas that help your team empathize with your target audience.

**Example Prompt:**
\`\`\`
Create a detailed user persona for our app idea: "A meal-planning app for parents that suggests recipes based on ingredients they already have."

The persona should include:
- Name, Age, Occupation, Family situation
- A short bio and typical day
- Goals and motivations related to family and mealtime
- Pains and frustrations (e.g., picky eaters, limited time)
- Tech savviness level
\`\`\`

## AI for Market Research & Validation
Use AI to quickly analyze the competitive landscape and test your assumptions.

**Example Prompt:**
\`\`\`
I'm building a productivity app based on the Pomodoro Technique. 

1.  Identify the top 5 competing apps.
2.  For each competitor, summarize their key features, pricing, and main user complaints based on app store reviews.
3.  Based on this analysis, suggest 3 unique features or a niche positioning that could make my app stand out.
\`\`\`
`
  },
  {
    id: 'bfwai-prototyping',
    title: 'Rapid Prototyping with AI',
    description: 'Go from idea to interactive mockup in record time. Learn to generate user flows, wireframes, and even functional UI components with AI.',
    icon: WrenchScrewdriverIcon,
    content: `
# Module 2: Rapid Prototyping with AI

Once you have a validated idea, the next step is to visualize it. AI tools can dramatically accelerate the design and prototyping phase.

## Key Learning Objectives
- Generate user flow diagrams from a simple description.
- Use text-to-image AI to create mood boards and design inspiration.
- Leverage AI-powered design tools to turn wireframes into high-fidelity mockups.
- Generate functional UI components using generative AI code models.

---

## Generating User Flows
Before designing screens, map out the user's journey.

**Example Prompt:**
\`\`\`
Create a user flow diagram in Mermaid.js syntax for a user signing up for a subscription service. The flow should include:
1. Landing page with a "Sign Up" button.
2. Sign-up form (email, password).
3. Plan selection page (Basic, Pro).
4. Payment entry (credit card).
5. Confirmation/Welcome screen.
Include a path for if the payment fails.
\`\`\`

## AI-Powered Design Tools
Several tools are emerging that integrate AI directly into the design process:
*   **Galileo AI:** Generates UI designs from a simple text description.
*   **Uizard:** Can turn hand-drawn sketches into digital wireframes and mockups.
*   **Figma Plugins:** Many Figma plugins leverage AI for tasks like generating copy, finding stock images, and creating design systems.

## From Image to Code
The latest multimodal AI models can take an image of a UI and generate the code for it.

**Example Process:**
1.  Draw a simple sketch of your web page layout on a piece of paper.
2.  Take a picture of the sketch.
3.  Upload the image to a multimodal AI model (like Gemini).
4.  **Prompt:** "Generate the HTML and CSS code for this webpage layout. Use semantic HTML and make it responsive."
`
  },
  {
    id: 'bfwai-development',
    title: 'AI-Accelerated Development',
    description: 'Supercharge your coding process. Write, debug, and test code faster than ever with AI pair programmers like GitHub Copilot and Cursor.',
    icon: CodeIcon,
    content: `
# Module 3: AI-Accelerated Development

AI coding assistants are transforming how software is written. By integrating them into your workflow, you can significantly boost your productivity and code quality.

## Key Learning Objectives
- Master effective prompting for code generation.
- Use AI for complex debugging and root cause analysis.
- Generate unit tests and documentation automatically.
- Learn best practices for reviewing and refactoring AI-generated code.

---

## Writing Code with AI
The key is to be specific and provide context.

**Bad Prompt:** "Write a login function."

**Good Prompt:**
\`\`\`
Write a JavaScript function for a Node.js Express server that handles a user login.
- It should be an async function that accepts 'email' and 'password' from the request body.
- It needs to find the user in a MongoDB database using a 'User' model.
- Use the 'bcrypt' library to compare the provided password with the stored hashed password.
- If the password is correct, generate a JWT token containing the user's ID.
- Return the token to the user.
- Handle errors gracefully (user not found, incorrect password).
\`\`\`

## AI for Debugging
AI can be a powerful debugger. Don't just paste the error; provide the context.

**Example Prompt:**
\`\`\`
I'm getting the following error in my React component: "Cannot read properties of undefined (reading 'map')".

Here is the error message:
<paste full error stack trace>

Here is the relevant component code:
<paste component code>

I think the error is happening because the 'products' prop is not available on the first render. How can I fix this?
\`\`\`

## Generating Unit Tests
AI is excellent at writing repetitive but important code like unit tests.

**Example Prompt:**
\`\`\`
I have the following TypeScript function that calculates the factorial of a number.

<paste function code>

Write a comprehensive set of unit tests for this function using the Jest testing framework. Include test cases for:
- A positive number.
- The number 0.
- A negative number (it should throw an error).
- A non-integer number.
\`\`\`
`
  },
  {
    id: 'bfwai-pm',
    title: 'AI for Project Management',
    description: 'Streamline your project planning. Use AI to create detailed roadmaps, break down features into user stories, and manage your backlog.',
    icon: ClipboardListIcon,
    content: `
# Module 4: AI for Project Management

AI can act as a junior project manager, helping you organize your work and communicate plans clearly.

## Key Learning Objectives
- Generate a product roadmap from high-level goals.
- Decompose epics into detailed user stories with acceptance criteria.
- Use AI to estimate effort and prioritize tasks.
- Draft project update communications for stakeholders.

---

## Creating a Product Roadmap
Start with your vision and let AI help you structure it.

**Example Prompt:**
\`\`\`
Act as a product manager for a new mobile app that helps users learn a new language. Our goal for the next 6 months is to launch an MVP and get our first 1,000 users.

Create a high-level product roadmap for the next two quarters (Q3 and Q4). The roadmap should be theme-based. For each theme, list 2-3 key features or epics.
\`\`\`

## Generating User Stories
AI is great at breaking down large features into agile user stories.

**Example Prompt:**
\`\`\`
I'm working on a feature called "User Profile Page" for a social media app.

Break this feature down into smaller user stories in the format "As a [user type], I want to [action], so that [benefit]."

For each user story, also write 3-5 acceptance criteria.
\`\`\`

## Prioritizing Your Backlog
Use AI to apply prioritization frameworks.

**Example Prompt:**
\`\`\`
Here is a list of features for my app backlog:
- Password reset functionality
- User profile pictures
- Dark mode
- In-app chat
- Gamification with badges

Prioritize this list using the RICE framework (Reach, Impact, Confidence, Effort). Provide a brief justification and a score for each category, then give me the final prioritized list.
\`\`\`
`
  },
  {
    id: 'bfwai-launch',
    title: 'AI-Driven Marketing & Launch',
    description: 'Plan and execute a successful product launch. Generate marketing copy, social media campaigns, and a complete go-to-market strategy with AI.',
    icon: MegaphoneIcon,
    content: `
# Module 5: AI-Driven Marketing & Launch

Building the product is only half the battle. AI can be your co-pilot for creating a launch strategy that drives adoption.

## Key Learning Objectives
- Develop a comprehensive go-to-market strategy with AI.
- Generate compelling copy for landing pages, ads, and emails.
- Create a multi-channel social media content calendar for your launch.
- Analyze post-launch feedback using AI-powered sentiment analysis.

---

## Go-to-Market Strategy
Use AI to structure your thinking about how to launch your product.

**Example Prompt:**
\`\`\`
I am about to launch a new SaaS product: a project management tool for small freelance teams. Our target audience is freelance developers, designers, and writers.

Generate a go-to-market strategy. The strategy should cover:
- Pre-launch activities (e.g., building a waitlist).
- Launch day activities.
- Post-launch activities (first 30 days).
- Key marketing channels to focus on.
- Key metrics for success (KPIs).
\`\`\`

## Generating Marketing Copy
AI can quickly generate variants of copy for A/B testing.

**Example Prompt:**
\`\`\`
Write 5 different headlines for a landing page for my language-learning app. The main value proposition is "learn a language by chatting with an AI tutor."

The headlines should target different emotional angles:
1.  Focus on speed/efficiency.
2.  Focus on fun/engagement.
3.  Focus on overcoming the fear of speaking.
4.  Focus on personalization.
5.  A direct, question-based headline.
\`\`\`

## Creating a Social Media Calendar
Plan your launch communication across different platforms.

**Example Prompt:**
\`\`\`
Create a 7-day social media content calendar for the launch week of my new productivity app. The launch is on Wednesday.

The calendar should include daily posts for Twitter and LinkedIn.
- For each post, provide the copy and suggest a visual (e.g., "screenshot of the main dashboard," "short video demo").
- The tone should be exciting and build anticipation towards launch day, then shift to driving downloads post-launch.
\`\`\`
`
  },
];
