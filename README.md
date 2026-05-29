# Novora - Full-Stack Blogging Application

Novora is a full-stack blogging application that enables users to publish posts, browse and search content, and participate in discussions. It uses React with Vite and Tailwind CSS on the frontend, and a Node.js/Express API with MongoDB on the backend. Core features include JWT authentication, protected CRUD operations for posts, tag-based filtering, comments, and image uploads.

## Features

- User registration, login, and session persistence with JWT
- Create, edit, delete, and view blog posts (author-only permissions)
- Tag filtering and keyword search for posts
- Comment threads with author/post-owner moderation
- Image upload support for post covers

## Tech Stack

- Frontend: React, Vite, React Router, Tailwind CSS, Axios
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs, multer
- Database: MongoDB

## Installation

Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend` with:

```
MONGODB_URI=mongodb://127.0.0.1:27017/novora-blog
JWT_SECRET=your_jwt_secret
PORT=5000
```

Start the backend:

```bash
npm run dev
```

Frontend

```bash
cd frontend
npm install
npm run dev
```

API Endpoints

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/posts
- GET /api/posts/:id
- POST /api/posts
- PUT /api/posts/:id
- DELETE /api/posts/:id
- GET /api/posts/:postId/comments
- POST /api/posts/:postId/comments
- DELETE /api/comments/:id
- POST /api/uploads

Project Workflow

- Users register or sign in to access protected actions.
- Authenticated users create posts with optional image uploads.
- Visitors browse, search, and filter posts by tag.
- Readers open a post to view content and comments.
- Authenticated users add comments; authors can moderate their post threads.

## Folder Structure

```
novora/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── seed.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## What I Learned

- Structuring a beginner-friendly REST API with Express and Mongoose
- Using JWT for authentication and protecting routes in a real app
- Building reusable React components and managing state with hooks
- Wiring a frontend to a backend API with Axios and clear request flows
