const authForm = document.getElementById('auth-form');
const toggleLink = document.getElementById('toggle-link');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const nameGroup = document.getElementById('name-group');

let isLoginMode = false;

// 1. Toggle between Login and Register UI
toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;

    if (isLoginMode) {
        formTitle.innerText = "Student Login";
        submitBtn.innerText = "Login";
        nameGroup.style.display = "none";
        toggleLink.innerText = "Register here";
    } else {
        formTitle.innerText = "Student Registration";
        submitBtn.innerText = "Register Now";
        nameGroup.style.display = "block";
        toggleLink.innerText = "Login here";
    }
});

// 2. Handle Form Submission
authForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple Validation
    if (!isLoginMode && name.length < 2) {
        alert("Please enter a valid name");
        return;
    }

    const endpoint = isLoginMode ? '/api/auth/login' : '/api/auth/register';
    const payload = isLoginMode ? { email, password } : { name, email, password };

    try {
        const response = await fetch(`http://localhost:5000${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message || "Success!");
            
            if (isLoginMode) {
                // IMPORTANT: Save the studentId so dashboard.js can use it for enrollment
                localStorage.setItem('studentId', data.studentId);
                localStorage.setItem('studentName', data.name);
                
                // If you are using JWT tokens later:
                if(data.token) localStorage.setItem('token', data.token);

                window.location.href = 'dashboard.html'; 
            } else {
                // If they just registered, toggle to login mode automatically
                toggleLink.click();
            }
        } else {
            alert(data.message || "Something went wrong");
        }
    } catch (error) {
        console.error("Fetch error:", error);
        alert("Could not connect to the server.");
    }
});