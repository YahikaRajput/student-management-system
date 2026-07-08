const API = "http://localhost:5000/api/students";

// =======================
// Load Students
// =======================

async function loadStudents() {

    try {

        const response = await fetch(API);

        const result = await response.json();

        const studentList = document.getElementById("studentList");

        studentList.innerHTML = "";

        result.data.forEach(student => {

            studentList.innerHTML += `

            <div class="student-card">

                <h4>${student.name}</h4>

                <p><strong>Age:</strong> ${student.age}</p>

                <p><strong>Course:</strong> ${student.course}</p>

                <p><strong>Email:</strong> ${student.email}</p>

                <p><strong>Phone:</strong> ${student.phone}</p>

                <button
                    class="delete-btn"
                    onclick="deleteStudent('${student._id}')">

                    Delete

                </button>

            </div>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// =======================
// Add Student
// =======================

async function addStudent() {

    const student = {

        name: document.getElementById("name").value,

        age: document.getElementById("age").value,

        course: document.getElementById("course").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value

    };

    try {

        const response = await fetch(API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(student)

        });

        const result = await response.json();

        alert(result.message);

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
        document.getElementById("course").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";

        loadStudents();

    }

    catch (error) {

        console.log(error);

    }

}

// =======================
// Delete Student
// =======================

async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {

        return;

    }

    try {

        await fetch(`${API}/${id}`, {

            method: "DELETE"

        });

        loadStudents();

    }

    catch (error) {

        console.log(error);

    }

}

// =======================
// Load Data on Start
// =======================

window.onload = () => {

    loadStudents();

};