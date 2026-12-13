
import React from 'react';
import { ServerIcon, WrenchScrewdriverIcon, CodeIcon, DatabaseIcon, ShieldIcon, GlobeIcon } from '../components/icons';
import type { LearningModule } from '../types';

export const BACKEND_CODING_MODULES: LearningModule[] = [
  {
    id: 'backend-fundamentals',
    title: 'Backend Fundamentals',
    description: 'Understand the core concepts of backend development, including the client-server model and APIs.',
    icon: ServerIcon,
    relatedApiCategories: ['Development'],
    content: `
# Module 1: Backend Fundamentals

Welcome to the world of backend development! The backend is the engine of any application, handling logic, data, and security that the user never sees.

## Key Learning Objectives
- Understand the Client-Server Model.
- Define what an API is and its role.
- Learn about common HTTP methods and status codes.

---

## The Client-Server Model
At its core, web technology runs on the client-server model.

*   **Client:** The user-facing part of the application. This is typically a web browser (like Chrome) or a mobile app. The client is responsible for the User Interface (UI).
*   **Server (Backend):** A powerful computer that stores data and runs the application's logic. It waits for requests from clients.
*   **Request-Response Cycle:**
    1.  The **client** sends a **request** over the internet to the server (e.g., "get me the user's profile information").
    2.  The **server** processes the request, performs some logic (like finding the user in a database), and sends back a **response**.
    3.  The **client** receives the response and displays it to the user.

## What is an API?
API stands for **Application Programming Interface**. It's a set of rules and definitions that allows different software applications to communicate with each other. In web development, the backend API is the specific "language" that the client uses to talk to the server.

### REST APIs
A popular style for building APIs is called REST (Representational State Transfer). RESTful APIs use standard HTTP methods to perform actions on resources.

*   **Resource:** An object or piece of data in your application (e.g., a user, a product, a blog post).

### Common HTTP Methods
*   **GET:** Retrieve data from the server (e.g., get a user's details).
*   **POST:** Create new data on the server (e.g., create a new user account).
*   **PUT / PATCH:** Update existing data on the server (e.g., change a user's email address).
*   **DELETE:** Remove data from the server (e.g., delete a user's account).

### Common HTTP Status Codes
The server includes a status code in its response to tell the client what happened.
*   **200 OK:** The request was successful.
*   **201 Created:** A new resource was successfully created.
*   **400 Bad Request:** The server couldn't understand the request (e.g., missing data).
*   **401 Unauthorized:** You aren't logged in.
*   **403 Forbidden:** You are logged in, but you don't have permission to do that.
*   **404 Not Found:** The requested resource doesn't exist.
*   **500 Internal Server Error:** Something went wrong on the server's end.
`
  },
  {
    id: 'backend-tech-stack',
    title: 'Choosing Your Tech Stack',
    description: 'Explore popular backend languages and frameworks like Node.js, Python, and Go.',
    icon: WrenchScrewdriverIcon,
    relatedApiCategories: ['Development', 'Tools'],
    content: `
# Module 2: Choosing Your Tech Stack

A "tech stack" is the combination of technologies a company uses to build and run an application. For the backend, this primarily means the programming language and framework.

## Key Learning Objectives
- Compare popular backend languages.
- Understand the role of a framework.
- Decide on a stack for our learning journey.

---

## Popular Backend Languages & Frameworks

### 1. JavaScript (Node.js)
*   **Language:** JavaScript. The same language used in the browser.
*   **Runtime:** Node.js lets you run JavaScript on the server.
*   **Popular Framework:** **Express.js** is a minimal and flexible framework that is great for beginners.
*   **Pros:** Fast for I/O operations, huge ecosystem (npm), allows you to use one language for both frontend and backend.
*   **Cons:** Can be challenging to handle CPU-intensive tasks due to its single-threaded nature.

### 2. Python
*   **Language:** Python. Known for its clean syntax and readability.
*   **Popular Frameworks:** **Django** (a full-featured "batteries-included" framework) and **Flask** (a lightweight "micro-framework").
*   **Pros:** Excellent for data science, machine learning, and scientific computing. Very beginner-friendly.
*   **Cons:** Can be slower than other languages for some tasks.

### 3. Go (Golang)
*   **Language:** Go. Developed by Google for performance and concurrency.
*   **Popular Framework:** **Gin** is a popular, high-performance framework. Many developers use Go's powerful standard library without a large framework.
*   **Pros:** Extremely fast, great at handling many concurrent connections, statically typed (fewer runtime errors).
*   **Cons:** Steeper learning curve, smaller ecosystem than Node.js or Python.

### 4. Ruby
*   **Language:** Ruby. Known for its elegant syntax and focus on developer happiness.
*   **Popular Framework:** **Ruby on Rails** is a famous "convention over configuration" framework that allows for very rapid development.
*   **Pros:** Very productive for building web applications quickly.
*   **Cons:** Slower performance compared to others, popularity has waned slightly in recent years.

---

## Our Choice for This Guide: Node.js & Express
For this learning path, we will use **Node.js** and **Express.js**. This is a great choice because:
*   It uses JavaScript, which you may already know from frontend development.
*   It has a massive community and countless learning resources.
*   It is extremely popular in the industry for building fast and scalable APIs.
`
  },
  {
    id: 'backend-first-api',
    title: 'Building Your First API',
    description: 'A practical, step-by-step guide to creating a simple REST API with Node.js and Express.',
    icon: CodeIcon,
    relatedApiCategories: ['Development'],
    content: `
# Module 3: Building Your First API with Node.js & Express

Let's get our hands dirty and build a real, working API.

## Key Learning Objectives
- Set up a new Node.js project.
- Install and configure Express.js.
- Create API endpoints (routes) for GET and POST requests.
- Test your API using a tool like Postman or Insomnia.

---

## Step 1: Project Setup
First, make sure you have [Node.js](https://nodejs.org/) installed. Then, create a new project folder and initialize it.

\`\`\`bash
mkdir my-first-api
cd my-first-api
npm init -y
\`\`\`
This creates a \`package.json\` file, which manages your project's dependencies.

## Step 2: Install Express
Now, let's install the Express framework.

\`\`\`bash
npm install express
\`\`\`

## Step 3: Create the Server File
Create a new file named \`index.js\` and add the following code:

\`\`\`javascript
const express = require('express');
const app = express();
const port = 3000;

// This line allows our app to parse JSON in the request body
app.use(express.json());

// A simple in-memory "database"
let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// Define a simple GET route for the root URL
app.get('/', (req, res) => {
  res.send('Hello, World! Your API is running.');
});

// GET route to fetch all users
app.get('/users', (req, res) => {
  res.json(users);
});

// POST route to create a new user
app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(newUser);
  // Send a 201 status code for successful creation
  res.status(201).json(newUser);
});

// Start the server and listen for requests
app.listen(port, () => {
  console.log(\`Server listening at http://localhost:\${port}\`);
});
\`\`\`

## Step 4: Run Your Server
Go back to your terminal and run the server:

\`\`\`bash
node index.js
\`\`\`
You should see the message: \`Server listening at http://localhost:3000\`.

## Step 5: Test Your API
You can now test your API endpoints.
*   **GET /**: Open \`http://localhost:3000\` in your browser. You should see "Hello, World!".
*   **GET /users**: Open \`http://localhost:3000/users\`. You should see the JSON for Alice and Bob.
*   **POST /users**: This one is harder to do in a browser. Use a tool like [Postman](https://www.postman.com/) or Insomnia.
    *   Set the request type to **POST**.
    *   Set the URL to \`http://localhost:3000/users\`.
    *   Go to the "Body" tab, select "raw", and choose "JSON".
    *   Enter: \`{ "name": "Charlie" }\`
    *   Send the request. You should get a 201 response with Charlie's data. If you then visit \`/users\` again, you'll see all three users.

Congratulations, you've built your first backend API!
`
  },
  {
    id: 'backend-databases',
    title: 'Databases & Data Modeling',
    description: 'Learn about SQL vs. NoSQL databases and how to connect your API to manage data.',
    icon: DatabaseIcon,
    relatedApiCategories: ['Databases'],
    content: `
# Module 4: Databases & Data Modeling

Our first API stored data in a simple array. This is lost every time the server restarts. To persist data, we need a database.

## Key Learning Objectives
- Compare SQL and NoSQL databases.
- Understand basic data modeling.
- Implement CRUD operations in our API.

---

## SQL vs. NoSQL

### SQL (Relational Databases)
*   **Examples:** PostgreSQL, MySQL, SQLite.
*   **Structure:** Data is stored in tables with rows and columns, like a spreadsheet. The structure (schema) is strict and defined upfront.
*   **Use Cases:** Good for complex queries, applications requiring high consistency (like banking), and when data relationships are well-defined.

### NoSQL (Non-Relational Databases)
*   **Examples:** MongoDB, Redis, Cassandra.
*   **Structure:** Data is stored in a more flexible format, often as JSON-like documents. The schema can be dynamic.
*   **Use Cases:** Good for big data, applications that need high scalability and flexibility, and when data structure might change often.

---

## Data Modeling
Data modeling is the process of designing how your data will be stored. Let's design a simple "Todo" item.

A Todo item might have:
*   An \`id\` (a unique identifier).
*   A \`title\` (the text of the todo).
*   A \`completed\` status (true or false).

## Implementing Full CRUD Operations
CRUD stands for **Create, Read, Update, Delete**. These are the four basic functions of persistent storage. Let's add the remaining operations to our user API from the last module.

Modify your \`index.js\`:

\`\`\`javascript
// ... (keep the top part of the file the same)

// GET a single user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    // If user not found, send a 404 status
    return res.status(404).send('User not found.');
  }
  res.json(user);
});

// PUT to update a user by ID
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).send('User not found.');
  }
  user.name = req.body.name;
  res.json(user);
});

// DELETE a user by ID
app.delete('/users/:id', (req, res) => {
  const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
  if (userIndex === -1) {
    return res.status(404).send('User not found.');
  }
  // Remove the user from the array
  users.splice(userIndex, 1);
  // Send a 204 status for successful deletion with no content
  res.status(204).send();
});


// ... (keep the app.listen part the same)
\`\`\`

Now restart your server. You can test these new endpoints with Postman:
*   **GET /users/1**: Should return Alice's data.
*   **PUT /users/1**: With body \`{ "name": "Alice Smith" }\` should update her name.
*   **DELETE /users/2**: Should remove Bob from the list.
`
  },
  {
    id: 'backend-auth-security',
    title: 'Authentication & Security',
    description: 'Learn to secure your API with user registration, password hashing, and token-based authentication.',
    icon: ShieldIcon,
    relatedApiCategories: ['Authentication', 'Security'],
    content: `
# Module 5: Authentication & Security

An open API is useful, but most real-world applications need to know *who* is making a request. This is authentication, and it's a critical part of security.

## Key Learning Objectives
- Understand why you should never store plain-text passwords.
- Learn how to hash passwords with \`bcrypt\`.
- Implement authentication using JSON Web Tokens (JWT).
- Create protected routes that only logged-in users can access.

---

## 1. Password Hashing with \`bcrypt\`
You must **never** store user passwords directly in your database. If your database is ever compromised, all user passwords will be stolen. Instead, we store a "hash" of the password. A hash is a one-way function: it's easy to turn a password into a hash, but impossible to turn the hash back into the password.

Let's install some new packages:
\`\`\`bash
npm install bcrypt jsonwebtoken
\`\`\`

## 2. Implementing Register and Login
Let's create endpoints for user registration and login. We'll store users with hashed passwords.

\`\`\`javascript
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Replace our simple users array with this
let users = [];
const JWT_SECRET = 'your-super-secret-key-that-should-be-in-an-env-file';

// POST /register
app.post('/register', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = { 
      id: users.length + 1,
      email: req.body.email, 
      password: hashedPassword 
    };
    users.push(user);
    res.status(201).send('User created');
  } catch {
    res.status(500).send();
  }
});

// POST /login
app.post('/login', async (req, res) => {
  const user = users.find(u => u.email === req.body.email);
  if (user == null) {
    return res.status(400).send('Cannot find user');
  }
  try {
    if (await bcrypt.compare(req.body.password, user.password)) {
      // Passwords match. Create a JWT.
      const accessToken = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
      res.json({ accessToken: accessToken });
    } else {
      res.send('Not Allowed');
    }
  } catch {
    res.status(500).send();
  }
});
\`\`\`

## 3. Protecting Routes with Middleware
How do we protect a route, like getting a user's profile? We use **middleware**. Middleware is a function that runs before our main route handler. It can check for a valid token and either allow the request to continue or block it.

\`\`\`javascript
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (token == null) return res.sendStatus(401); // No token

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403); // Invalid token
    req.user = user;
    next(); // Proceed to the next function
  });
}

// Example of a protected route
app.get('/profile', authenticateToken, (req, res) => {
  // req.user is available here from the middleware
  res.send(\`Welcome, user \${req.user.id}!\`);
});
\`\`\`

Now, to access the \`/profile\` route, a client must first \`/login\` to get a token, then include that token in the "Authorization" header of their request, like this: \`Authorization: Bearer <the_token_here>\`.
`
  },
  {
    id: 'backend-deployment',
    title: 'Deployment & Scaling',
    description: 'Learn how to take your backend application from your local machine to the internet.',
    icon: GlobeIcon,
    relatedApiCategories: ['Development', 'Tools'],
    content: `
# Module 6: Deployment & Scaling

You've built a working API on your machine. The final step is **deployment**: making it accessible to the world on the internet.

## Key Learning Objectives
- Understand the concept of deployment.
- Learn about environment variables for managing secrets.
- Get an overview of popular deployment platforms.
- Touch on basic scaling concepts.

---

## Environment Variables
In our security module, we put a \`JWT_SECRET\` directly in the code. This is very bad practice. If you commit this code to GitHub, your secret key is exposed.

We use **environment variables** for secrets like API keys, database URLs, and secret keys. These are variables that live on the server, outside of your code.

In Node.js, you can access them with \`process.env\`. A popular library called \`dotenv\` lets you mimic this locally using a \`.env\` file.

1.  Install it: \`npm install dotenv\`
2.  Create a file named \`.env\` (and add it to your \`.gitignore\`!)
3.  Add your secret to \`.env\`: \`JWT_SECRET=your-super-secret-key\`
4.  Load it in your \`index.js\` at the very top: \`require('dotenv').config()\`
5.  Use it in your code: \`const JWT_SECRET = process.env.JWT_SECRET\`

---

## Deployment Platforms
These services make it easy to deploy your backend code without managing servers yourself.

### Platform as a Service (PaaS)
*   **Examples:** [Heroku](https://www.heroku.com/), [Render](https://render.com/)
*   **How it works:** You connect your Git repository, and the platform automatically builds and deploys your application whenever you push new code. They handle the underlying servers, networking, and scaling for you. This is often the easiest way to get started.

### Serverless Functions
*   **Examples:** [Vercel Functions](https://vercel.com/docs/functions), [Netlify Functions](https://www.netlify.com/products/functions/), AWS Lambda
*   **How it works:** You write your API routes as individual functions. The platform only runs the function when it's requested and automatically scales it up or down based on traffic (even to zero, which can be very cost-effective). This is great for APIs that don't need to be running 24/7.

### Infrastructure as a Service (IaaS)
*   **Examples:** Amazon Web Services (AWS), Google Cloud Platform (GCP), Microsoft Azure
*   **How it works:** You get access to the raw building blocks of the cloud (virtual machines, databases, load balancers). This offers the most power and flexibility but requires much more knowledge to manage.

## Basic Scaling Concepts
What happens when your app gets very popular and one server isn't enough?

*   **Vertical Scaling:** Make your single server more powerful (more CPU, more RAM). This is easy but has limits and can get expensive.
*   **Horizontal Scaling:** Add more servers. A **load balancer** sits in front of your servers and distributes incoming requests among them. This is how massive applications like Google and Facebook handle traffic.

Congratulations on completing the backend coding roadmap! You now have a solid foundation to build upon.
`
  },
];
