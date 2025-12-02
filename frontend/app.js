const API_URL = 'http://localhost:5000/api/auth';

// Tab switching functionality
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    if (tabName === 'login') {
        document.getElementById('loginTab').classList.add('active');
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
    } else {
        document.getElementById('signupTab').classList.add('active');
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
    }
    
    // Clear messages
    document.getElementById('loginMessage').className = 'message';
    document.getElementById('signupMessage').className = 'message';
}

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const messageDiv = document.getElementById('loginMessage');

    // Clear previous messages
    messageDiv.className = 'message';
    messageDiv.textContent = '';

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('loginMessage', 'Login successful! Welcome back.', 'success');
            // Store user data in localStorage
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Redirect after 1 second
            setTimeout(() => {
                alert(`Welcome ${data.user.username}!`);
                // Reset form
                document.getElementById('loginForm').reset();
            }, 1000);
        } else {
            showMessage('loginMessage', 'Invalid email or password. Please try again.', 'error');
        }
    } catch (error) {
        showMessage('loginMessage', 'Network error. Please check your connection and try again.', 'error');
        console.error('Error:', error);
    }
});

// Signup Form Handler
document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageDiv = document.getElementById('signupMessage');

    // Clear previous messages
    messageDiv.className = 'message';
    messageDiv.textContent = '';

    // Validate passwords match
    if (password !== confirmPassword) {
        showMessage('signupMessage', 'Passwords do not match', 'error');
        return;
    }

    // Validate password length
    if (password.length < 6) {
        showMessage('signupMessage', 'Password must be at least 6 characters long', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('signupMessage', 'Account created successfully! Switching to login...', 'success');
            document.getElementById('signupForm').reset();
            setTimeout(() => {
                showTab('login');
                document.getElementById('loginEmail').value = email;
            }, 2000);
        } else {
            showMessage('signupMessage', data.message || 'Signup failed. Please try again.', 'error');
        }
    } catch (error) {
        showMessage('signupMessage', 'Network error. Please check your connection and try again.', 'error');
        console.error('Error:', error);
    }
});

function showMessage(elementId, text, type) {
    const messageDiv = document.getElementById(elementId);
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
}
