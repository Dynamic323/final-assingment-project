/**
 * Student Management System - Simplified Single Page Logic
 */

// Dummy in-memory data (Resets on page reload)
let studentList = [
    { id: 1, name: "Emmanuel Adebayo", matric: "MAT/2026/001", dept: "Computer Science", level: "400 Level", email: "emma@example.com", phone: "08012345678" }
];

document.addEventListener('DOMContentLoaded', () => {

    // Auth Logic (Simulated)
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            alert('Signup Successful! Redirecting to login...');
            window.location.href = 'login.html';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    const addStudentForm = document.getElementById('addStudentDashboardForm');
    const studentTableBody = document.getElementById('studentTableBody');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    // --- Hamburger Menu Logic ---
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Initial render
    if (studentTableBody) {
        renderTable();
    }

    // Add Student
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Create new student object from form inputs
            const newStudent = {
                id: Date.now(),
                name: document.getElementById('studentName').value,
                matric: document.getElementById('matricNumber').value,
                dept: document.getElementById('department').value,
                level: document.getElementById('level').value,
                email: document.getElementById('studentEmail').value,
                phone: document.getElementById('phoneNumber').value
            };

            // Add to array
            studentList.push(newStudent);

            // Notification and UI update
            alert('Student added successfully!');
            addStudentForm.reset();
            renderTable();
        });
    }
});

// Function to render the table rows dynamically
function renderTable() {
    const tableBody = document.getElementById('studentTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = ''; // Clear existing table

    if (studentList.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 2rem; color: var(--text-muted);">No student records found. Add one above!</td></tr>';
        return;
    }

    // Loop through the data array
    studentList.forEach((student) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.matric}</td>
            <td>${student.dept}</td>
            <td>${student.level}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td class="action-btns">
                <button class="btn btn-outline btn-sm" onclick="editStudent(${student.id})">Edit</button>
                <button class="btn btn-outline btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Global functions for actions
window.deleteStudent = (id) => {
    if (confirm('Delete this record?')) {
        studentList = studentList.filter(s => s.id !== id);
        renderTable();
    }
};

window.editStudent = (id) => {
    const student = studentList.find(s => s.id === id);
    if (!student) return;

    const newName = prompt("Edit Student Name:", student.name);
    if (newName) {
        student.name = newName;
        renderTable();
    }
};