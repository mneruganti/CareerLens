# CareerLens - AI Coding Agent Instructions

## 🏗️ Architecture Overview

CareerLens is a **full-stack career development platform** with a clear separation of concerns:

- **Frontend**: React 19 app running on port 3000 (Create React App bootstrap)
- **Backend**: Express 5.1 + Mongoose server on port 5000 (Node.js runtime)
- **Database**: MongoDB (local or MongoDB Atlas)
- **Orchestration**: npm concurrently at root level for parallel dev execution

### Data Flow Pattern
Client → React Components → Express API → MongoDB → Response back to React hooks/state

## 🔄 Development Workflow

### Setup
```bash
# Root level - installs all dependencies
npm install
cd server && npm install && cd ../client && npm install && cd ..
```

### Running the Project
- **Full stack dev mode**: `npm run dev` from root (uses concurrently to run Express + React)
  - Server: `npm run server` (nodemon watching in `/server`)
  - Client: `npm start --prefix client` (CRA hot reload on port 3000)
- **Server only**: `npm run server` in `/server` directory
- **Client only**: `npm start` in `/client` directory

### Production Build
- Client: `npm run build` in `/client` → outputs to `/client/build`
- Server: Direct node execution on `/server/index.js`

## 📁 Key Project Paths

- `/client/src/components/` - React component modules (Sidebar, Content, ProfileAndResume)
- `/server/index.js` - Express app entry point with CORS + JSON middleware
- `/client/src/App.js` - Root React component managing tab state
- `/client/src/styles.css` + `/App.css` - Centralized styling

## 🎨 Frontend Patterns

### Component Structure
- **Props-driven**: Components receive props like `activeTab` and `setActiveTab`
- **State management**: Simple useState hooks (no Redux/Context yet)
- **Tab-based UI**: Sidebar buttons control Content component display via `activeTab` string

### Example (Sidebar.js):
```javascript
const tabs = ["Dashboard", "Profile and Resume", "Job Matches", "Skill Gap"];
// Tab names are hardcoded; add to this array when extending functionality
```

### Content Routing (Content.js):
Uses conditional rendering based on `activeTab` string. Currently, only "Profile and Resume" has real content; others show placeholder.

### Incomplete Feature: Resume Upload (ProfileAndResume.js)
- File input + upload button already scaffolded
- TODO comment indicates backend logic needs implementation
- When extending: ensure backend route accepts multipart file uploads

## 🔌 Backend Integration Points

### Current State
- `/server/index.js` has basic Express setup (CORS, JSON parsing, PORT from env)
- No routes defined yet - scaffolding ready for API endpoints

### Patterns to Follow
- Use `express.json()` middleware for JSON payloads
- Leverage `mongoose` connection (imported but not connected yet)
- Environment variables via `dotenv` (load from `.env` file)
- CORS enabled for client requests

### When Adding Routes
- Implement as modular route files in `/server` (suggested: `/server/routes/`)
- Connect MongoDB via Mongoose schemas before writing endpoints

## ⚙️ Key Dependencies

**Client (React app)**:
- React 19.2.0, React Scripts 5.0.1, Testing libraries pre-configured

**Server**:
- Express 5.1.0, Mongoose 8.19.2 (MongoDB ODM), CORS, dotenv, nodemon (dev)

**Root Coordination**:
- concurrently 9.2.1 - runs server + client parallel processes

## 🚀 Implementation Workflow

1. **Define Backend Endpoints First**: Add routes in `/server` before frontend fetch calls
2. **Connect MongoDB**: Use Mongoose schemas for resume uploads and user profiles
3. **Extend Components**: New tabs follow the Content.js conditional pattern
4. **Test Integration**: Use `npm run dev` to verify client-server communication

## ⚠️ Current Limitations & TODOs

- Resume upload backend not implemented (marked in ProfileAndResume.js)
- MongoDB not yet configured/connected
- No authentication/user management
- "Job Matches" and "Skill Gap" tabs are placeholder-only
- No API error handling patterns established

## 🛠️ Development Notes

- **Hot reload**: Works in dev mode for both client (CRA) and server (nodemon)
- **Port conflicts**: Ensure 3000 (client) and 5000 (server) are available
- **CORS**: Already configured for client-server communication on different ports
- **No test suite**: Tests scaffold exists but no tests written; use `npm test` in client/server dirs to activate
