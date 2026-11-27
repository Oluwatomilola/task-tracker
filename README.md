# Task Tracker

A full-stack task management starter app built for the She Code Africa AI Software Engineering track. It demonstrates how a React frontend communicates with an Express API backed by SQLite-style persistence.

## Features

- Add tasks with a title, priority, and due date
- Mark tasks as active or complete
- Edit existing task titles
- Delete tasks
- Filter tasks by All, Active, or Done
- View the number of remaining active tasks
- Prioritize tasks as Low, Medium, or High

## Tech Used

- **Frontend:** React 18, Vite
- **Backend:** Node.js, Express
- **Database:** SQL.js
- **Development tools:** npm workspaces, Concurrently
- **Runtime requirements:** Node.js 18 or newer; Node.js 20 recommended

## Setup

1. Sign in to GitHub.
2. Click **Use this template** and create a public repository in your account.
3. Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/task-tracker.git
cd task-tracker
```

4. Check that Node.js is installed:

```bash
node -v
npm -v
```

5. Install the project dependencies:

```bash
npm install
```

## How to Run

Start both the frontend and backend:

```bash
npm run dev
```

Open the application:

- **Frontend:** http://localhost:5173
- **API:** http://localhost:4000
- **Tasks endpoint:** http://localhost:4000/api/tasks

Vite automatically proxies `/api` requests to the Express server.

## Project Structure

```text
task-tracker/
├── client/
│   ├── src/
│   │   ├── App.jsx       # Task interface and frontend logic
│   │   └── main.jsx      # React application entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js    # Vite server and API proxy configuration
├── server/
│   ├── db.js             # Database setup and helper functions
│   ├── server.js         # Express API and task routes
│   └── package.json
├── ASSESSMENT.md         # Week 1 assessment instructions
├── package.json          # Root scripts and npm workspaces
└── README.md
```

## Week 1 Assessment

Explore the app, document at least three improvements you would make, and record the AI prompts and tools used. See [ASSESSMENT.md](ASSESSMENT.md) for the complete brief.
