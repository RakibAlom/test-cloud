// Check if already logged in
if (localStorage.getItem('isLoggedIn') === 'true') {
    window.location.href = 'dashboard.html';
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Get stored credentials or use defaults
    const storedUsername = localStorage.getItem('username') || 'admin';
    const storedPassword = localStorage.getItem('password') || '1234';
    
    if (username === storedUsername && password === storedPassword) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', username);
        window.location.href = 'dashboard.html';
    } else {
        showError('Invalid username or password');
    }
});

function showError(message) {
    const errorDiv = document.getElementById('errorMsg');
    const errorText = document.getElementById('errorText');
    errorText.textContent = message;
    errorDiv.classList.remove('hidden');
    
    setTimeout(() => {
        errorDiv.classList.add('hidden');
    }, 3000);
}