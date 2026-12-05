let students = JSON.parse(localStorage.getItem("students")) || [];
let records = JSON.parse(localStorage.getItem("records")) || [];

function displayStudents() {
    let list = document.getElementById("studentList");
    let select = document.getElementById("studentSelect");

    list.innerHTML = "";
    select.innerHTML = '<option value="">Choose student</option>';

    students.forEach((student, index) => {
        list.innerHTML += `<li>${student.name} - ${student.studentClass}</li>`;
        select.innerHTML += `<option value="${index}">${student.name}</option>`;
    });
}

function displayRecords() {
    let table = document.getElementById("records");
    table.innerHTML = "";

    records.forEach(record => {
        let row = table.insertRow();
        row.insertCell(0).textContent = record.date;
        row.insertCell(1).textContent = record.name;
        row.insertCell(2).textContent = record.studentClass;
        row.insertCell(3).textContent = record.status;
    });
}

document.getElementById("studentForm").onsubmit = function(e) {
    e.preventDefault();

    let name = document.getElementById("studentName").value;
    let studentClass = document.getElementById("studentClass").value;

    students.push({name, studentClass});

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
    this.reset();
};

document.getElementById("attendanceForm").onsubmit = function(e) {
    e.preventDefault();

    let index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student");
        return;
    }

    let student = students[index];
    let status = document.getElementById("attendanceStatus").value;

    records.push({
        date: new Date().toLocaleDateString(),
        name: student.name,
        studentClass: student.studentClass,
        status: status
    });

    localStorage.setItem("records", JSON.stringify(records));

    displayRecords();
    this.reset();
};

displayStudents();
displayRecords();