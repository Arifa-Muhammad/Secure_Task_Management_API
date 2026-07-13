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

- Password hashing using bcrypt
- JWT authentication and protected routes
- JWT token expiration handling
- Environment variables for sensitive data
- Request validation
- Centralized error handling

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Project Structure

Secure_Task_Management_API

│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md

## API Endpoints

## Authentication Header

For protected routes, include JWT token:

Authorization: Bearer YOUR_JWT_TOKEN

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

### Clone Repository

git clone https://github.com/Arifa-Muhammad/Secure_Task_Management_API.git


### Navigate to Server

cd Secure_Task_Management_API/server


### Install Dependencies

npm install


### Environment Variables

Create a `.env` file:

MONGO_URI=mongodb://127.0.0.1:27017/secure_task_management

JWT_SECRET=your_secret_key

PORT=5000


### Run Application

node server.js

## Testing

API endpoints were tested using Thunder Client.

## Repository

GitHub:
https://github.com/Arifa-Muhammad/Secure_Task_Management_API


## Author

Arifa Muhammad