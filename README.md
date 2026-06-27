# MongoDB CRUD API

A simple REST API built using Node.js, Express.js, and MongoDB. This project performs basic CRUD (Create, Read, Update, Delete) operations on user data.

## Features

- Create a new user
- Get all users
- Get user by ID
- Update user details
- Delete user

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

```bash
npm install
```

## Run the Project

```bash
npm start
```

or

```bash
npm run dev
```

## API Endpoints

### Get all users

```
GET /api/users
```

### Get user by ID

```
GET /api/users/:id
```

### Create user

```
POST /api/users
```

### Update user

```
PATCH /api/users/:id
```

### Delete user

```
DELETE /api/users/:id
```

## Project Structure

```
.
├── model/
│   └── user.js
├── index.js
├── package.json
└── package-lock.json
```

## Author

Deep Sachdeva
