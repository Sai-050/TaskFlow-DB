# TaskFlow DB

TaskFlow DB is a production-ready, modular REST API server designed to manage users and tasks. It is built using **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**, following the clean **Model-View-Controller (MVC)** architectural design.

---

## Features

- **MVC Architecture**: Code is logically organized into models, views (JSON responses), controllers, routes, and config directories.
- **Robust Database Schema**: Structured mongoose validation, trim options, default settings, and enum constraints for status and priority.
- **Global Error Handler**: Graceful intercept of validation, duplicate key (11000), cast formatting errors, and generic server errors.
- **RESTful Endpoints**: Full CRUD operations for Tasks and registration/index endpoints for Users.
- **Production Settings**: Environment variables support, health checks, and unhandled promise rejection monitoring.

---

## Directory Structure

```text
taskflow-db/
├── config/
│   └── db.js            # MongoDB database connection helper
├── controllers/
│   ├── taskController.js # Handles Task CRUD business logic
│   └── userController.js # Handles User registration/retrieval
├── middleware/
│   └── errorHandler.js   # Global express error-handling middleware
├── models/
│   ├── Task.js          # Mongoose Task Schema and validators
│   └── User.js          # Mongoose User Schema and validators
├── routes/
│   ├── taskRoutes.js    # Routes mapping for Tasks (/api/tasks)
│   └── userRoutes.js    # Routes mapping for Users (/api/users)
├── .env                 # Active environment variables (git-ignored)
├── .env.example         # Template environment variables
├── package.json         # Project manifests and scripts
├── server.js            # Node/Express application entry point
└── README.md            # Project documentation & Postman examples
```

---

## Prerequisites

- **Node.js** (v16.x or higher recommended)
- **MongoDB** (Local instance running on port 27017 or a MongoDB Atlas cloud connection URI)

---

## Getting Started

### 1. Clone or Extract the Project
Ensure all files are placed in your working folder.

### 2. Configure Environment Variables
Copy `.env.example` into a new file called `.env`:
```bash
cp .env.example .env
```
Inside the `.env` file, adjust variables if needed:
```ini
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/taskflow_db
```

### 3. Install Dependencies
Run the package installation:
```bash
npm install
```

### 4. Run the Server
- **For Development (with Auto-Reload)**:
  ```bash
  npm run dev
  ```
- **For Production**:
  ```bash
  npm start
  ```

---

## API Endpoints Reference

### Tasks (`/api/tasks`)

| Method | Endpoint | Description | Request Body Parameters |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/tasks` | Create a new task | `title` (req), `description`, `status`, `priority` |
| **GET** | `/api/tasks` | Get all tasks | Optional query params: `status`, `priority` |
| **GET** | `/api/tasks/:id` | Get a specific task by ID | None |
| **PUT** | `/api/tasks/:id` | Update a task by ID | `title`, `description`, `status`, `priority` |
| **DELETE** | `/api/tasks/:id`| Delete a task by ID | None |

### Users (`/api/users`)

| Method | Endpoint | Description | Request Body Parameters |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/users` | Register a new user | `name` (req), `email` (req), `password` (req) |
| **GET** | `/api/users` | Get all users | None (Passwords are automatically excluded) |

---

## API Validation & Error Examples

The server checks all incoming requests. If validation fails, it outputs structured errors:

### Validation Failure (400 Bad Request)
**Response (`POST /api/tasks` with invalid status/empty title):**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    "Task title is required",
    "invalid-status is not a valid status"
  ]
}
```

### Duplicate User Failure (400 Bad Request)
**Response (`POST /api/users` with an email already in database):**
```json
{
  "success": false,
  "error": "A user with this email already exists"
}
```

---

## Postman Testing Examples

You can copy the raw JSON below, save it as `TaskFlow_DB.postman_collection.json`, and import it directly into **Postman** to test the API.

```json
{
	"info": {
		"_postman_id": "87c4a1b0-9988-46d2-baeb-3c224b17f8a1",
		"name": "TaskFlow DB API",
		"description": "Collection to test the TaskFlow DB endpoints including Tasks CRUD operations and User registration.",
		"schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
	},
	"item": [
		{
			"name": "Tasks",
			"item": [
				{
					"name": "Create Task",
					"request": {
						"method": "POST",
						"header": [
							{
								"key": "Content-Type",
								"value": "application/json"
							}
						],
						"body": {
							"mode": "raw",
							"raw": "{\n  \"title\": \"Implement MVC Architecture\",\n  \"description\": \"Set up controllers, routes, models, and config folders in Express\",\n  \"status\": \"in-progress\",\n  \"priority\": \"high\"\n}"
						},
						"url": {
							"raw": "http://localhost:5000/api/tasks",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"tasks"
							]
						}
					},
					"response": []
				},
				{
					"name": "Get All Tasks",
					"request": {
						"method": "GET",
						"header": [],
						"url": {
							"raw": "http://localhost:5000/api/tasks",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"tasks"
							],
							"query": [
								{
									"key": "status",
									"value": "in-progress",
									"disabled": true
								},
								{
									"key": "priority",
									"value": "high",
									"disabled": true
								}
							]
						}
					},
					"response": []
				},
				{
					"name": "Get Task By ID",
					"request": {
						"method": "GET",
						"header": [],
						"url": {
							"raw": "http://localhost:5000/api/tasks/REPLACE_WITH_TASK_ID",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"tasks",
								"REPLACE_WITH_TASK_ID"
							]
						}
					},
					"response": []
				},
				{
					"name": "Update Task",
					"request": {
						"method": "PUT",
						"header": [
							{
								"key": "Content-Type",
								"value": "application/json"
							}
						],
						"body": {
							"mode": "raw",
							"raw": "{\n  \"status\": \"completed\",\n  \"priority\": \"medium\"\n}"
						},
						"url": {
							"raw": "http://localhost:5000/api/tasks/REPLACE_WITH_TASK_ID",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"tasks",
								"REPLACE_WITH_TASK_ID"
							]
						}
					},
					"response": []
				},
				{
					"name": "Delete Task",
					"request": {
						"method": "DELETE",
						"header": [],
						"url": {
							"raw": "http://localhost:5000/api/tasks/REPLACE_WITH_TASK_ID",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"tasks",
								"REPLACE_WITH_TASK_ID"
							]
						}
					},
					"response": []
				}
			]
		},
		{
			"name": "Users",
			"item": [
				{
					"name": "Register User",
					"request": {
						"method": "POST",
						"header": [
							{
								"key": "Content-Type",
								"value": "application/json"
							}
						],
						"body": {
							"mode": "raw",
							"raw": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john.doe@example.com\",\n  \"password\": \"securePassword123\"\n}"
						},
						"url": {
							"raw": "http://localhost:5000/api/users",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"users"
							]
						}
					},
					"response": []
				},
				{
					"name": "Get All Users",
					"request": {
						"method": "GET",
						"header": [],
						"url": {
							"raw": "http://localhost:5000/api/users",
							"protocol": "http",
							"host": [
								"localhost"
							],
							"port": "5000",
							"path": [
								"api",
								"users"
							]
						}
					},
					"response": []
				}
			]
		}
	]
}
```
