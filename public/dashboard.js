const courseList = document.getElementById('course-list');
let allCourses = []; // Store data globally for filtering

// 1. Fetch courses from Backend
async function loadCourses() {
    try {
        const res = await fetch('http://localhost:5000/api/courses/all');
        if (!res.ok) throw new Error('Failed to fetch courses');

        allCourses = await res.json();
        console.log("Courses received:", allCourses);

        renderTable(allCourses);
    } catch (error) {
        console.error("Error loading courses:", error);
        courseList.innerHTML = '<tr><td colspan="5">Error loading courses. Is the server running?</td></tr>';
    }
}

// 2. Render data into the HTML Table
function renderTable(courses) {
    const courseList = document.getElementById('course-list');
    courseList.innerHTML = ''; 

    // Get the list of IDs the student is already in
    const enrolledIds = JSON.parse(localStorage.getItem('enrolledCourses')) || [];

    courses.forEach(course => {
        const isEnrolled = enrolledIds.includes(course._id);
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${course.courseName}</td>
            <td>${course.courseCode}</td>
            <td>${course.instructor}</td>
            <td>${course.credits}</td>
            <td>
                <button 
                    onclick="${isEnrolled ? '' : `enroll('${course._id}')`}" 
                    style="background-color: ${isEnrolled ? '#ccc' : '#4a90e2'}; cursor: ${isEnrolled ? 'default' : 'pointer'}"
                >
                    ${isEnrolled ? 'Enrolled' : 'Enroll'}
                </button>
            </td>
        `;
        courseList.appendChild(row);
    });
}

// 3. Handle Enrollment
async function enroll(courseId) {
    const studentId = localStorage.getItem('studentId');
    
    const res = await fetch('http://localhost:5000/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, courseId })
    });

    if (res.ok) {
        // Update local list
        let enrolledIds = JSON.parse(localStorage.getItem('enrolledCourses')) || [];
        enrolledIds.push(courseId);
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolledIds));
        
        alert("Enrolled successfully!");
        renderTable(allCourses); // Re-render to show the new "Enrolled" state
    }
}

// 4. Search Filter Logic
const searchInput = document.getElementById('course-search');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = allCourses.filter(course => 
            course.courseName.toLowerCase().includes(searchTerm) || 
            course.courseCode.toLowerCase().includes(searchTerm)
        );
        renderTable(filtered);
    });
}

// Initial Load
loadCourses();

