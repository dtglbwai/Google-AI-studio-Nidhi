
import React from 'react';
import { MegaphoneIcon, UsersIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const N8N_WORKFLOW_MODULES: LearningModule[] = [
  {
    id: 'n8n-workflow-social-media',
    title: 'Automated Social Media Posting',
    description: 'Learn to build an n8n workflow that automatically fetches content from a source and posts it to your social media channels.',
    icon: MegaphoneIcon,
    content: `
# Practical Workflow: Automated Social Media Posting

This guide walks you through creating an n8n workflow to automate your social media content pipeline, saving you hours of manual work.

## Goal
To automatically post new blog articles from an RSS feed to a Twitter account.

## Nodes You'll Need
1.  **RSS Feed Read:** A trigger node to check an RSS feed for new items.
2.  **IF:** A logic node to check if there are actually new items to post.
3.  **Set:** A data manipulation node to format the content for Twitter.
4.  **Twitter:** An action node to post the tweet.

---

## Step-by-Step Guide

### 1. Configure the RSS Feed Trigger
*   Add the "RSS Feed Read" node to your canvas.
*   In the parameters, enter the URL of the blog's RSS feed.
*   Set the trigger to run on a schedule, for example, every 1 hour.

### 2. Check for New Items
*   Connect an "IF" node to the RSS trigger.
*   Set the condition to check if the number of items from the RSS feed is greater than 0. This prevents the workflow from continuing if there's no new content.

### 3. Format the Tweet
*   Connect a "Set" node to the "true" output of the IF node.
*   Use this node to create the text for your tweet. You can combine static text with dynamic data from the RSS node.
*   **Example Expression:** \`New Post: {{ $json.title }} - Read more here: {{ $json.link }}\`

### 4. Post to Twitter
*   Connect a "Twitter" node to the Set node.
*   Select your Twitter credentials.
*   For the "Text" parameter, drag the output from the "Set" node.
*   Activate your workflow.

Now, every hour, n8n will check for new blog posts and automatically tweet them out for you! This same pattern can be adapted for LinkedIn, Facebook, and other platforms.
`
  },
  {
    id: 'n8n-workflow-lead-enrichment',
    title: 'CRM Lead Enrichment',
    description: 'Create a workflow to take new leads, enrich their data using an API, and add them to your CRM.',
    icon: UsersIcon,
    content: `
# Practical Workflow: CRM Lead Enrichment

This workflow automates the process of enriching new sales leads with valuable data before they enter your CRM, helping your sales team be more effective.

## Goal
When a new lead submits a form, enrich their email with company data using an enrichment API (like Clearbit) and then create a new contact in HubSpot.

## Nodes You'll Need
1.  **Webhook:** A trigger node to receive data from your website's contact form.
2.  **HTTP Request:** An action node to call the data enrichment API.
3.  **HubSpot:** An action node to create or update a contact in your CRM.

---

## Step-by-Step Guide

### 1. Set up the Webhook Trigger
*   Add a "Webhook" node. It will generate a unique URL.
*   Configure your website form (e.g., on Webflow or WordPress) to send its submission data to this webhook URL.
*   Run a test submission to capture the data structure in n8n.

### 2. Enrich the Data
*   Connect an "HTTP Request" node to the Webhook.
*   Configure it to call your chosen enrichment API (e.g., Clearbit's Enrichment API).
*   In the URL or body of the request, pass the email address received from the webhook.
*   **Example URL:** \`https://person.clearbit.com/v2/combined/find?email={{ $json.body.email }}\`
*   Add your API key to the authentication section.

### 3. Add to CRM
*   Connect a "HubSpot" node to the HTTP Request node.
*   Select your HubSpot credentials.
*   Choose the "Contact" resource and the "Create/Update" operation.
*   Map the data from **both** the Webhook node (for the original email) and the HTTP Request node (for the enriched data like company name, size, location) to the corresponding fields in HubSpot.

Now, every new lead is automatically enriched and added to your CRM with a complete profile, ready for your sales team.
`
  },
];
