# Secure Task Management API

A secure multi-user Task Management REST API built with Node.js, Express.js, MongoDB, JWT Authentication, and bcrypt.

## Features

### Authentication
- User Registration
- User Login
- Logout
- Password hashing using bcrypt
- JWT authentication
- Protected routes
- Token expiration handling

### User Management
- View profile
- Update profile
- Change password

### Task Management
- Create tasks
- View tasks
- View single task
- Update tasks
- Delete tasks

Task fields:
- Title
- Description
- Priority
- Status
- Due Date
- Created Date

### Advanced Features
- Search tasks
- Filter by status
- Filter by priority
- Pagination
- Dashboard statistics
- Task completion percentage

## Security

- bcrypt password encryption
- JWT protected routes
- Environment variables (.env)
- Request validation
- Centralized error handling

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## API Endpoints

### Authentication

POST
/api/auth/register

POST
/api/auth/login

POST
/api/auth/logout


### Users

GET
/api/users/profile

PUT
/api/users/profile

PUT
/api/users/change-password


### Tasks

POST
/api/tasks

GET
/api/tasks

GET
/api/tasks/:id

PUT
/api/tasks/:id

DELETE
/api/tasks/:id


### Dashboard

GET
/api/dashboard


## Installation

Clone repository:

git clone your-repository-url


Install dependencies:

npm install


Create .env file:

MONGO_URI=your_mongodb_url

JWT_SECRET=your_secret_key

PORT=5000


Run server:

node server.js


## Author

Arifa Muhammad