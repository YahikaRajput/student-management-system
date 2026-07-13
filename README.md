# 🎓 Student Management System API

A Full Stack CRUD (Create, Read, Update, Delete) web application developed using **Node.js**, **Express.js**, **MongoDB Atlas**, **Mongoose**, **HTML**, **CSS**, and **JavaScript** as part of the **DecodeLabs Industrial Training Program (Project 3)**.

This project allows users to manage student records by adding, viewing, updating, and deleting student information through a responsive web interface connected to a MongoDB database.

---

## 🚀 Features

- ✅ MongoDB Atlas Database Integration
- ✅ RESTful API using Express.js
- ✅ Full CRUD Operations
- ✅ Add New Students
- ✅ View All Students
- ✅ Update Student Details
- ✅ Delete Student Records
- ✅ Responsive Frontend
- ✅ Input Validation
- ✅ Error Handling
- ✅ Clean and User-Friendly Interface

---

## 📂 Project Structure

```
student-management-system-api/
│
├── models/
│   └── Student.js
│
├── routes/
│   └── studentRoutes.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- Morgan
- Dotenv

---

## 📡 API Endpoints

### Get All Students

```http
GET /api/students
```

### Get Student by ID

```http
GET /api/students/:id
```

### Add Student

```http
POST /api/students
```

Sample Request

```json
{
  "name": "Abhishek Raut",
  "age": 20,
  "course": "BCA",
  "email": "abhishek@example.com",
  "phone": "9876543210"
}
```

### Update Student

```http
PUT /api/students/:id
```

### Delete Student

```http
DELETE /api/students/:id
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Aaabis00/student-management-system-api.git
```

Go to the project folder

```bash
cd student-management-system-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the server

```bash
npm start
```

Open your browser

```
http://localhost:5000
```

---

## 📷 Application Features

- Student Registration Form
- Student List
- MongoDB Atlas Integration
- REST API Backend
- Responsive Design
- CRUD Operations

---

## 📚 Learning Outcomes

This project helped in understanding:

- MongoDB Atlas
- Mongoose ODM
- REST API Development
- CRUD Operations
- Backend Development with Express.js
- Client-Server Communication
- Environment Variables
- Full Stack Development Basics

---

## 👨‍💻 Author

**Yashika Rajput**

- GitHub: https://github.com/YahikaRajput

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

Feel free to fork this repository and use it for learning and practice.
