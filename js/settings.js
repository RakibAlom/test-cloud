// Auth check
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'index.html';
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    
    const btn = document.getElementById('themeToggle');
    btn.innerHTML = newTheme === 'dark' 
        ? '<i class="fas fa-sun mr-2"></i>Disable Dark Mode'
        : '<i class="fas fa-moon mr-2"></i>Enable Dark Mode';
    
    showNotification('Theme updated successfully', 'success');
}

function updateCredentials() {
    const username = document.getElementById('usernameInput').value;
    const newPassword = document.getElementById('newPassword').value;
    
    if (username) {
        localStorage.setItem('username', username);
    }
    
    if (newPassword) {
        localStorage.setItem('password', newPassword);
    }
    
    showNotification('Credentials updated successfully', 'success');
    document.getElementById('newPassword').value = '';
}

function exportData() {
    const data = {
        tests: JSON.parse(localStorage.getItem('tests') || '[]'),
        screenshots: JSON.parse(localStorage.getItem('screenshots') || '[]'),
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `testcloud-export-${Date.now()}.json`;
    a.click();
    
    showNotification('Data exported successfully', 'success');
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (confirm('This will replace all existing data. Continue?')) {
                localStorage.setItem('tests', JSON.stringify(data.tests || []));
                localStorage.setItem('screenshots', JSON.stringify(data.screenshots || []));
                showNotification('Data imported successfully', 'success');
            }
        } catch (error) {
            showNotification('Invalid file format', 'error');
        }
    };
    reader.readAsText(file);
}

function clearLogs() {
    if (confirm('Are you sure you want to delete all test logs?')) {
        localStorage.setItem('tests', '[]');
        showNotification('Test logs cleared', 'success');
    }
}

function clearScreenshots() {
    if (confirm('Are you sure you want to delete all screenshots?')) {
        localStorage.setItem('screenshots', '[]');
        showNotification('Screenshots cleared', 'success');
    }
}

function resetAll() {
    if (confirm('⚠️ This will delete ALL data permanently. Are you absolutely sure?')) {
        if (confirm('Last chance - this cannot be undone!')) {
            localStorage.clear();
            showNotification('All data reset. Redirecting to login...', 'success');
            setTimeout(() => window.location.href = 'index.html', 2000);
        }
    }
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.className = `fixed bottom-4 right-4 p-4 rounded-lg shadow-lg ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
    } text-white`;
    notification.textContent = message;
    notification.classList.remove('hidden');
    
    setTimeout(() => notification.classList.add('hidden'), 3000);
}

// Initialize theme toggle state
const currentTheme = localStorage.getItem('theme') || 'light';
const btn = document.getElementById('themeToggle');
btn.innerHTML = currentTheme === 'dark' 
    ? '<i class="fas fa-sun mr-2"></i>Disable Dark Mode'
    : '<i class="fas fa-moon mr-2"></i>Enable Dark Mode';

// Load current username
document.getElementById('usernameInput').value = localStorage.getItem('username') || 'admin';