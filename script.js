// Array to store all student data 
let studentDataList = [];

const registrationForm = document.getElementById('studentRegistrationForm');
const cardsWrapper = document.getElementById('studentCardsWrapper');

registrationForm.addEventListener('submit', (event) => {
    event.preventDefault(); // [cite: 29]

    // Variables to store form values [cite: 26]
    const name = document.getElementById('stdName').value.trim();
    const age = parseInt(document.getElementById('stdAge').value);
    const email = document.getElementById('stdEmail').value.trim();
    const genderNode = document.querySelector('input[name="gender"]:checked');
    const coursesNodes = document.querySelectorAll('input[name="course"]:checked');

    let isFormComplete = true;

    // MANDATORY CHECKS [cite: 17-21]
    if (!name) { document.getElementById('nameError').innerText = "Name is required"; isFormComplete = false; }
    else { document.getElementById('nameError').innerText = ""; }

    if (isNaN(age) || age < 18 || age > 60) { document.getElementById('ageError').innerText = "Age must be 18-60"; isFormComplete = false; }
    else { document.getElementById('ageError').innerText = ""; }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('emailError').innerText = "Valid email required"; isFormComplete = false; }
    else { document.getElementById('emailError').innerText = ""; }

    if (!genderNode) { document.getElementById('genderError').innerText = "Select gender"; isFormComplete = false; }
    else { document.getElementById('genderError').innerText = ""; }

    if (coursesNodes.length === 0) { document.getElementById('courseError').innerText = "Pick at least one course"; isFormComplete = false; }
    else { document.getElementById('courseError').innerText = ""; }

    // If all blocks of information are complete [cite: 30]
    if (isFormComplete) {
        const newStudent = {
            fullName: name,
            studentAge: age,
            studentEmail: email,
            studentGender: genderNode.value,
            selectedCourses: Array.from(coursesNodes).map(cb => cb.value).join(", ")
        };

        studentDataList.push(newStudent); // Store in array 
        renderStudentList(); // Function to update UI [cite: 27]
        registrationForm.reset(); // Clear form
    }
});

// Function to handle displaying info [cite: 27]
function renderStudentList() {
    cardsWrapper.innerHTML = ""; // Clear existing blocks [cite: 23]

    // Loop through all records 
    studentDataList.forEach((student) => {
        const block = document.createElement('div'); // [cite: 28]
        block.className = 'student-block'; // [cite: 33]
        
        block.innerHTML = `
            <p><strong>Name:</strong> ${student.fullName}</p>
            <p><strong>Age:</strong> ${student.studentAge}</p>
            <p><strong>Email:</strong> ${student.studentEmail}</p>
            <p><strong>Gender:</strong> ${student.studentGender}</p>
            <p><strong>Courses:</strong> ${student.selectedCourses}</p>
        `;
        
        cardsWrapper.appendChild(block); // [cite: 28]
    });
}