# TaskMaster Backend API

## Project Description

TaskMaster is a RESTful backend API for a productivity application. Users can register, log in, create projects, and manage tasks inside their projects.

The API uses Node.js, Express, MongoDB, and Mongoose. JWT authentication protects private routes, and ownership checks prevent users from accessing other users' projects and tasks.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Tokens (JWT)
- dotenv

## Features

- User registration and login
- Password hashing using bcrypt
- JWT authentication
- Create, read, update, and delete projects
- Create, read, update, and delete tasks
- Project and task relationships
- Project ownership authorization
- Protected API routes

## Project Structure

```text
taskmaster-backend/
├── config/
│   └── db.js
├── models/
│   ├── User.js
│   ├── Project.js
│   └── Task.js
├── routes/
│   └── api/
│       ├── userRoutes.js
│       ├── projectRoutes.js
│       └── taskRoutes.js
├── utils/
│   └── authMiddleware.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Move into the project folder:

```bash
cd taskmaster-backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own configuration.

5. Start the development server:

```bash
npm run dev
```

The API runs at:

`http://localhost:5000`

## API Endpoints

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register a user |
| POST | `/api/users/login` | Log in a user |

### Project Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | Get the user's projects |
| GET | `/api/projects/:id` | Get a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |

### Task Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks/project/:projectId` | Create a task in a project |
| GET | `/api/tasks/project/:projectId` | Get tasks in a project |
| GET | `/api/tasks/:id` | Get a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Authentication

Protected routes require a JWT token.

In Postman, select **Authorization → Bearer Token** and enter the token received from the login endpoint.

## Task Status Values

Tasks support three status values:

- To Do
- In Progress
- Done

## Security

- Passwords are hashed using bcrypt before saving.
- JWT tokens are used to authenticate users.
- Project routes require authentication.
- Task access is checked through the parent project's owner.
- Users cannot access or modify another user's projects or tasks.
- Environment variables are stored in `.env`, which is excluded from Git.

## Testing

API endpoints can be tested using Postman.

The tests include user registration, login, project CRUD, task CRUD, authentication, and ownership authorization.

## Author

Darshita Vaghela