/* Results Management System */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Results Management System is Ready!");
    
    const studentForm = document.getElementById("studentForm");
    const table = document.getElementById("studentsList");
    const searchInput = document.getElementById("searchInput");
    
    const submitButton = studentForm.querySelector('button[type="submit"]');
    
    // Load Saved Students
    
    let students = [];
    
    try {
        students = JSON.parse(localStorage.getItem("students")) || [];
    
        if (!Array.isArray(students)) {
            students = [];
        }
    } catch (error) {
        students = [];
    }
    
    let editingStudentId = null;
    
    // Save Students
    
    function saveStudents() {
        localStorage.setItem("students", JSON.stringify(students));
    }
    
    // Calculate Grade
    
    function calculateGrade(percentage) {
    
        if (percentage >= 90) {
            return "Excellent";
        } else if (percentage >= 80) {
            return "Very Good";
        } else if (percentage >= 70) {
            return "Good";
        } else if (percentage >= 50) {
            return "Pass";
        } else {
            return "Fail";
        }
    
    }
    
    // Display Students
    
    function displayStudents() {
    
        table.innerHTML = "";

        // Update Statistics

const totalCount = students.length;

const passedCount = students.filter(function(student) {
    return student.percentage >= 50;
}).length;

const failedCount = totalCount - passedCount;

const average = totalCount > 0
    ? students.reduce((sum, student) => sum + student.percentage, 0) / totalCount
    : 0;

document.getElementById("totalStudents").textContent = totalCount;

document.getElementById("passedStudents").textContent = passedCount;

document.getElementById("failedStudents").textContent = failedCount;

document.getElementById("averagePercentage").textContent =
    average.toFixed(2) + "%";
    
        const searchValue = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";
    
        students.forEach(function(student) {
    
            const matchesName = student.name.toLowerCase().includes(searchValue);
            const matchesId = student.studentId.toLowerCase().includes(searchValue);
    
            if (!matchesName && !matchesId) {
                return;
            }
    
            const newRow = document.createElement("tr");
    
            const values = [
                student.name,
                student.studentId,
                student.department,
                student.subject1,
                student.subject2,
                student.subject3,
                student.subject4,
                student.total,
                student.percentage.toFixed(2) + "%",
                student.grade
            ];
    
            values.forEach(function(value) {
    
                const cell = document.createElement("td");
                cell.textContent = value;
                newRow.appendChild(cell);
    
            });
    
            // Action Cell
    
            const actionCell = document.createElement("td");
    
            // Edit Button
    
            const editButton = document.createElement("button");
    
            editButton.textContent = "Edit";
            editButton.type = "button";
            editButton.className = "edit-btn";
    
            editButton.addEventListener("click", function() {
    
                editingStudentId = student.recordId;
    
                document.getElementById("studentName").value = student.name;
                document.getElementById("studentId").value = student.studentId;
                document.getElementById("studentDepartment").value = student.department;
    
                document.getElementById("subject1").value = student.subject1;
                document.getElementById("subject2").value = student.subject2;
                document.getElementById("subject3").value = student.subject3;
                document.getElementById("subject4").value = student.subject4;
    
                submitButton.textContent = "Update Student";
    
                studentForm.scrollIntoView({ behavior: "smooth" });
    
            });
    
            // Delete Button
    
            const deleteButton = document.createElement("button");
    
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
    
            deleteButton.addEventListener("click", function() {
    
                if (confirm("Are you sure you want to delete this student?")) {
    
                    students = students.filter(function(item) {
                        return item.recordId !== student.recordId;
                    });
    
                    if (editingStudentId === student.recordId) {
                        resetForm();
                    }
    
                    saveStudents();
                    displayStudents();
    
                }
    
            });
    
            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);
    
            newRow.appendChild(actionCell);
    
            table.appendChild(newRow);
    
        });
    
    }
    
    // Reset Form
    
    function resetForm() {
    
        studentForm.reset();
    
        editingStudentId = null;
    
        submitButton.textContent = "Add Student";
    
    }
    
    // Search Students

    // Clear Search Button

const clearSearch = document.getElementById("clearSearch");

if (clearSearch) {
    clearSearch.addEventListener("click", function() {
        searchInput.value = "";
        displayStudents();
    });
}
    
    if (searchInput) {
    
        searchInput.addEventListener("input", function() {
            displayStudents();
        });
    
    }
    
    // Add Or Update Student
    
    studentForm.addEventListener("submit", function(event) {
    
        event.preventDefault();
    
        const name = document.getElementById("studentName").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const department = document.getElementById("studentDepartment").value.trim();
    
        const subject1 = Number(document.getElementById("subject1").value);
        const subject2 = Number(document.getElementById("subject2").value);
        const subject3 = Number(document.getElementById("subject3").value);
        const subject4 = Number(document.getElementById("subject4").value);
    
        const grades = [subject1, subject2, subject3, subject4];
    
        // Validate Grades
    
        if (grades.some(grade =>
            !Number.isFinite(grade) || grade < 0 || grade > 100
        )) {
    
            alert("Grades must be between 0 and 100");
            return;
    
        }
    
        // Calculate Results
    
        const total = grades.reduce((sum, grade) => sum + grade, 0);
        const percentage = (total / 400) * 100;
        const grade = calculateGrade(percentage);
    
        // Student Data
    
        const studentData = {
            name,
            studentId,
            department,
            subject1,
            subject2,
            subject3,
            subject4,
            total,
            percentage,
            grade
        };
    
        // Update Existing Student
    
        if (editingStudentId !== null) {
    
            const student = students.find(function(item) {
                return item.recordId === editingStudentId;
            });
    
            if (student) {
                Object.assign(student, studentData);
            }
    
            alert("Student Updated Successfully!");
    
        } else {
    
            // Add New Student
    
            studentData.recordId =
                Date.now().toString() + Math.random().toString(16).slice(2);
    
            students.push(studentData);
    
            alert("Student Added Successfully!");
    
        }
    
        // Save And Display
    
        saveStudents();
    
        resetForm();
    
        displayStudents();
    
        console.log("Student Data Saved Successfully!");
    
    });
    
    // Display Saved Students When Page Opens
    
    displayStudents();
    
    });