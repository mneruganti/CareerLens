## 📦 Project Structure

CareerLens/  
├── client/ # React frontend  
├── server/ # Node.js + Express backend  
├── package.json # Root package (runs client + server together)  
└── .env.example # Environment variable template  


---

## 🧰 Requirements

Before running the project, make sure you have installed:

- [Node.js (v18+)](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/try/download/community) (or use MongoDB Atlas for cloud hosting)
- [Git](https://git-scm.com/)

---

## 🧑‍💻 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/mneruganti/CareerLens.git
cd CareerLens
npm install
cd server
npm install
cd ../client
npm install
cd ../server
cp .env.example .env

Then open .env and fill in your local MongoDB connection string and port:

MONGO_URI=your_mongodb_connection_string
PORT=5000

cd ..
npm run dev
```
### 1. Running the React App

```bash

Make sure you are in your root folder.

When you run:
ls

You should see folders like client, server, README, etc

Make sure your dependencies are installed (only the first time)

Run:

npm run dev

And the react app should open on your browser!
