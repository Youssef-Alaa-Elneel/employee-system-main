#  Employee Management System (EMS) API

A professional backend system for managing employees, departments, salaries, and attendance tracking, built with real-time update support.

------------------------------------------------------------------------

##  Overview

This project is a RESTful API for an HR management system that allows for:
- Managing departments
- Managing employee data
- Tracking attendance (Check-in/Check-out)
- Managing monthly salaries
- Handling HR leave requests
- Authentication & Authorization

**Built with:**
- Node.js & Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens) for Authentication
- Bcryptjs for Password Hashing
- Socket.io for Real-Time Communication
- Helmet & CORS for security

------------------------------------------------------------------------

#  Architecture

The project adheres to the following standards:
- **MVC (Model-View-Controller) Pattern**: Separation of data models, application logic, and routes.
- **Separation of Concerns**: Code is divided into independent, modular units.
- **Centralized Error Handling**: A single middleware to manage all application errors, ensuring stability.
- **Modular Folder Structure**: Organized files for scalability and ease of maintenance.

------------------------------------------------------------------------

#  Core Modules

## 1️ Departments Module
- **Fields:** `name`, `description`.
- **Endpoints:**
  - `POST /api/departments` (Add a new department)
  - `GET /api/departments` (Get all departments)

## 2️ Employees Module
- **Fields:** `firstName`, `lastName`, `email`, `position`, `department` (ObjectId → Dept).
- **Endpoints:**
  - `POST /api/employees` (Add a new employee)
  - `GET /api/employees` (Get all employees with their department info)

## 3️ Attendance Module
- **Fields:** `employee` (Ref), `date`, `checkIn`, `checkOut`.
- **Endpoints:**
  - `POST /api/attendance/checkin` (Clock in an employee)
  - `PUT /api/attendance/checkout` (Clock out an employee)

## 4️ Salaries & HR Module
- **Fields (Salary):** `employee`, `baseSalary`, `bonus`, `deductions`, `month`.
- **Fields (Leaves):** `employee`, `reason`, `startDate`, `endDate`, `status`.
- **Endpoints:**
  - `POST /api/salaries` (Add a salary record)
  - `POST /api/hr/leaves` (Request a leave)
  - `PUT /api/hr/leaves/:id/status` (Approve/Reject a leave request)

------------------------------------------------------------------------

#  Authentication Module
- **Endpoints:**
  - `POST /api/auth/register` (Register a new user account)
  - `POST /api/auth/login` (Log in to get an auth token)
- **Features:**
  - Password hashing using **bcrypt**.
  - **JWT** token generation for secure access.
  - Middleware for protecting sensitive routes.

------------------------------------------------------------------------

#  Real-Time Updates
Using **Socket.io**:
- A `new_employee` event is emitted whenever a new employee is added, allowing for real-time notifications to connected clients.

------------------------------------------------------------------------

#  Project Structure

```text
/
├── config/         # Database connection settings
├── controllers/    # Handles request logic
├── middlewares/    # Auth, error handling, etc.
├── models/         # Mongoose data schemas
├── routes/         # API endpoint definitions
├── utils/          # Helper tools (e.g., AppError)
└── server.js       # The main application entry point
```

------------------------------------------------------------------------

#  How to Test (Testing Guide)

Use an API client like **Postman** and follow these steps in order:

1.  **Step 1 (Auth):** Create a new admin account via `auth/register`, then `login` to receive an authentication token.
2.  **Step 2 (Department):** Add a new department and copy its `_id`.
3.  **Step 3 (Employee):** Add a new employee and use the copied department `_id` in the `department` field.
4.  **Step 4 (Attendance):** Test the `checkin` endpoint using the new employee's `_id`.
5.  **Step 5 (Error Handling):** Try to register an employee with a duplicate email. Observe how the server responds with a structured JSON error message, thanks to the global error handler.

------------------------------------------------------------------------

#  HTTP Status Codes Policy
- **200** → `OK` (Success)
- **201** → `Created`
- **400** → `Bad Request` (e.g., missing data)
- **401** → `Unauthorized` (e.g., missing or invalid token)
- **404** → `Not Found`
- **500** → `Internal Server Error`

------------------------------------------------------------------------

#  Installation & Setup

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Setup `.env` File:** Create a `.env` file in the root directory and add the following:
    ```env
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/employee_management
    ```
3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

------------------------------------------------------------------------

###  Project Developers
-   **Ali Mohamed**
-   **Youssef Alaa**