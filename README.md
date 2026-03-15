# Student API (MVC Structure)

A simple REST API built with **Node.js** and **Express** following the **MVC (Model–View–Controller) architecture**.
This project demonstrates how to organize backend code using **controllers and routes** while exposing API endpoints to manage student data.

---

## Project Objective

The goal of this project is to:

* Understand **MVC architecture**
* Separate **routes and business logic**
* Create REST API endpoints for student management
* Learn how backend APIs work using **Express.js**

---

## Tech Stack

* Node.js
* Express.js
* JavaScript

---

## Project Structure

```
student-api-mvc
│
├── controllers
│   └── studentController.js
│
├── routes
│   └── studentRoutes.js
│
├── server.js
├── package.json
└── README.md
```

### Explanation

**controllers/**
Contains the business logic for the API.

**routes/**
Defines API endpoints and connects them to controllers.

**server.js**
Main server file that starts the Express server and connects routes.

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to Project Folder

```bash
cd student-api-mvc
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

Server will run on:

```
http://localhost:3000
```

---

## API Endpoints

### Get All Students

```
GET /students
```

Example URL:

```
http://localhost:3000/students
```

---

### Add a Student

```
POST /students
```

Example Request Body:

```json
{
"name": "Navmaan"
}
```

---

### Delete a Student

```
DELETE /students/:id
```

Example:

```
DELETE http://localhost:3000/students/1
```

---

## Testing the API

You can test the API using:

* Thunder Client (VS Code)
* Postman
* cURL

---

## Example Response

```
[
 { "id": 1, "name": "John" },
 { "id": 2, "name": "Alice" }
]
```

---

## Learning Outcomes

* Understanding REST APIs
* Implementing MVC architecture
* Structuring backend projects
* Creating and testing API endpoints

---

## Author

Navmaan
