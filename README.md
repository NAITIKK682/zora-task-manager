# Zora Task Manager

## Project Overview

Zora Task Manager is a full-stack task management application built with React, Vite, Node.js, and Express. Users can create, view, and delete tasks with a clean, responsive interface. The application demonstrates modern web development practices with client-server architecture, state management, and deployment strategies.

**Key Features:**
- Create tasks with title and optional description
- View all tasks in a responsive grid
- Delete tasks with confirmation
- Real-time UI updates
- Error handling and loading states
- Environment-based API configuration

**Tech Stack:**
- Frontend: React 18, Vite, CSS (no frameworks)
- Backend: Node.js, Express, CORS
- Storage: In-memory JavaScript array
- Deployment: Vercel (frontend), Render (backend)

## Local Setup

### Prerequisites
- Node.js 16+ installed
- npm installed
- Git installed

### Step-by-Step Installation

**1. Clone or navigate to the project**
```powershell
cd zora-task-manager
```

**2. Install root dependencies**
```powershell
npm install
```

**3. Install client dependencies**
```powershell
cd client
npm install
cd ..
```

**4. Install server dependencies**
```powershell
cd server
npm install
cd ..
```

**5. Start both servers**
```powershell
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

### Individual Server Commands

**Start frontend only:**
```powershell
npm run dev:client
```

**Start backend only:**
```powershell
npm run dev:server
```

**Build frontend for production:**
```powershell
npm run build
```

## Folder Structure Explanation

```
zora-task-manager/
├── client/                          (React Vite frontend)
│   ├── index.html                   (HTML entry point)
│   ├── package.json                 (Frontend dependencies)
│   ├── vite.config.js               (Vite dev server proxy configuration)
│   ├── .env                         (Dev environment - localhost API)
│   ├── .env.production              (Prod environment - Render API URL)
│   └── src/
│       ├── main.jsx                 (React entry point)
│       ├── App.jsx                  (Main app component with state management)
│       ├── api.js                   (Fetch API functions)
│       ├── index.css                (Global styles)
│       └── components/
│           ├── TaskForm.jsx         (Create task form component)
│           ├── TaskList.jsx         (Task list container)
│           └── TaskItem.jsx         (Individual task component)
│
├── server/                          (Node.js Express backend)
│   ├── package.json                 (Backend dependencies)
│   └── index.js                     (Express server with 3 API endpoints)
│
├── package.json                     (Root package.json with dev scripts)
├── .gitignore                       (Git ignore patterns)
└── README.md                        (This file)
```

### Component Hierarchy
```
App
├── TaskForm (controlled component for input)
└── TaskList
    └── TaskItem (map over tasks array)
```

### API Endpoints

**GET /tasks**
- Returns array of all tasks
- Status: 200

**POST /tasks**
- Creates new task
- Body: `{ title: string, description?: string }`
- Status: 201 (success), 400 (validation error)

**DELETE /tasks/:id**
- Deletes task by ID
- Status: 200 (success), 404 (not found)

### Task Object Structure
```json
{
  "id": "1703089234567",
  "title": "Sample Task",
  "description": "Optional description",
  "completed": false,
  "createdAt": "2024-12-20T10:47:14.567Z"
}
```

## Assumptions & Decisions Made

**1. In-Memory Storage**
- Tasks stored in JavaScript array that resets on server restart
- Suitable for demo/development
- No database complexity for learning project

**2. ID Generation**
- Uses `Date.now().toString()` for unique IDs
- Provides sufficient uniqueness for in-memory storage
- Can be replaced with UUID library for production

**3. CORS Configuration**
- All origins allowed (`cors()` without options)
- Suitable for development
- Production deployment should restrict to specific frontend domain

**4. Error Handling**
- Validation on title (required, non-empty string)
- JSON error responses with descriptive messages
- UI displays error banner to user

**5. API URL Configuration**
- Development: `http://localhost:5000` (via `.env`)
- Production: Render backend URL (via `.env.production`)
- Falls back to localhost if env var not set

**6. Loading States**
- Form shows "Adding..." during POST
- Delete button shows "Deleting..." during DELETE
- Prevents duplicate submissions
- Better UX feedback

**7. Immutable State Updates**
- React state uses callback pattern: `setTasks(prevTasks => ...)`
- Prevents race conditions
- Server response is source of truth for all operations

**8. Styling Approach**
- Pure CSS with flexbox/grid layouts
- No CSS frameworks (Tailwind, Bootstrap)
- Responsive design with media queries
- Purple gradient theme consistent across app

**9. Component Structure**
- Controlled components (inputs managed by React state)
- State lifted to App component
- Presentational components receive props
- Clear separation of concerns

## Deployment Instructions

### Backend Deployment (Render)

**Prerequisites:**
- Render account (render.com)
- GitHub repository with project

**Steps:**

1. Create Render Web Service
   - Sign in to render.com
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. Configuration
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node
   - Plan: Free tier available

3. Environment Variables
   - Add any required env vars in Render dashboard
   - PORT will be set automatically by Render

4. Deploy
   - Render auto-deploys on GitHub push
   - Note your Render service URL (e.g., `https://zora-task-manager-api.onrender.com`)

5. Update Frontend
   - Update `client/.env.production` with your Render URL:
     ```
     VITE_API_URL=https://your-render-service-url
     ```

**Key Requirements:**
- `server/index.js` must export app: `export default app`
- `server/package.json` must include `"start": "node index.js"`
- Server listens on `process.env.PORT` (Render sets this automatically)

### Frontend Deployment (Vercel)

**Prerequisites:**
- Vercel account (vercel.com)
- GitHub repository with project

**Steps:**

1. Connect Repository
   - Log in to vercel.com
   - Click "Add New..." → "Project"
   - Select your GitHub repository

2. Configuration
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: `client`

3. Environment Variables
   - Add `VITE_API_URL`: Your Render backend URL
   - Example: `https://zora-task-manager-api.onrender.com`

4. Deploy
   - Vercel auto-deploys on GitHub push to main branch
   - Note your Vercel deployment URL

**Key Requirements:**
- Frontend must be built with `npm run build`
- Build output (dist folder) served as static files
- Environment variables prefixed with `VITE_` accessible at build time

### Production Checklist

- [ ] Backend deployed to Render with PORT configuration
- [ ] Frontend built and deployed to Vercel
- [ ] Frontend `.env.production` points to backend Render URL
- [ ] CORS on backend allows Vercel frontend domain
- [ ] Both services connected to GitHub for auto-deployment
- [ ] Tested full flow: create, view, delete tasks
- [ ] Error handling tested (invalid input, API down)
- [ ] Performance verified (loading states, no duplicate submissions)

### Local to Production Flow

1. Make code changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub
4. Render backend auto-deploys on push
5. Vercel frontend auto-deploys on push
6. Verify both deployments successful
7. Test live application URLs


