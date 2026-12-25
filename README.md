# Student Enrollment Management System

A web-based Student Enrollment Management System developed using **HTML, CSS, JavaScript, Node.js, Express.js and JsonPowerDB**.

The project allows users to register new students, search existing student records using Roll Number, and update student information.

## Features

- Student registration
- Search student using Roll Number
- Automatic existing-record detection
- Update student information
- Reset form functionality
- Form validation
- JsonPowerDB database integration
- Node.js and Express backend
- Secure server-side API token configuration

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Frontend logic |
| Node.js | Backend runtime |
| Express.js | Backend API |
| JsonPowerDB | Database |
| Talend API Tester | API testing |

## Database Configuration

**Database:** SCHOOL-DB

**Relation:** STUDENT-TABLE

**Primary Key:** Roll-No

### Student Fields

1. Roll-No
2. Full-Name
3. Class
4. Birth-Date
5. Address
6. Enrollment-Date

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/student-enrollment-system-jsonpowerdb.git
cd student-enrollment-system-jsonpowerdb
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Add your JsonPowerDB connection token.

### 4. Start the backend

```bash
npm start
```

### 5. Run the frontend

Open the project using VS Code Live Server.

## Application Workflow

1. Enter a student's Roll Number.
2. The application searches the JsonPowerDB relation.
3. If the record exists, its details are displayed and Update is enabled.
4. If the record does not exist, the form enables Save.
5. Reset clears the form and restores its initial state.

## Database

The application uses JsonPowerDB with the database `SCHOOL-DB` and relation `STUDENT-TABLE`.

## Author

**Danish Khan**

Computer Science Engineering Student

## License

This project is developed for academic and educational purposes.