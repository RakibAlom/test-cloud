// Auth check
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'index.html';
}

// Display username
document.getElementById('userDisplay').textContent = localStorage.getItem('currentUser') || 'Admin';

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.setItem('isLoggedIn', 'false');
        window.location.href = 'index.html';
    }
}

// Load dashboard stats
function loadDashboard() {
    const tests = JSON.parse(localStorage.getItem('tests') || '[]');
    
    const totalTests = tests.length;
    const passedTests = tests.filter(t => t.result === 'Passed').length;
    const failedTests = tests.filter(t => t.result === 'Failed').length;
    const runningTests = tests.filter(t => t.result === 'Running').length;
    
    document.getElementById('totalTests').textContent = totalTests;
    document.getElementById('passedTests').textContent = passedTests;
    document.getElementById('failedTests').textContent = failedTests;
    document.getElementById('runningTests').textContent = runningTests;
    
    // Load recent tests table
    loadRecentTests(tests);
    
    // Load charts
    loadCharts(tests);
}

function loadRecentTests(tests) {
    const tbody = document.getElementById('recentTestsTable');
    
    if (tests.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-inbox text-4xl mb-3 block"></i>
                    No tests yet. Start your first test!
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = tests.slice(-5).reverse().map(test => `
        <tr class="hover:bg-gray-50">
            <td class="px-6 py-4 text-sm text-gray-900">${truncateUrl(test.url)}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${test.os}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${test.browser}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${formatDate(test.date)}</td>
            <td class="px-6 py-4">
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(test.result)}">
                    ${test.result}
                </span>
            </td>
        </tr>
    `).join('');
}

function loadCharts(tests) {
    // Browser chart
    const browserData = {};
    tests.forEach(test => {
        browserData[test.browser] = (browserData[test.browser] || 0) + 1;
    });
    
    new Chart(document.getElementById('browserChart'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(browserData),
            datasets: [{
                data: Object.values(browserData),
                backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
    
    // Pass/Fail chart
    const passedCount = tests.filter(t => t.result === 'Passed').length;
    const failedCount = tests.filter(t => t.result === 'Failed').length;
    
    new Chart(document.getElementById('passFailChart'), {
        type: 'pie',
        data: {
            labels: ['Passed', 'Failed', 'Running'],
            datasets: [{
                data: [passedCount, failedCount, tests.filter(t => t.result === 'Running').length],
                backgroundColor: ['#10b981', '#ef4444', '#f59e0b']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('themeIcon').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// Load theme on init
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('themeIcon').className = 'fas fa-sun';
}

function truncateUrl(url) {
    return url.length > 40 ? url.substring(0, 40) + '...' : url;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
}

function getStatusColor(status) {
    switch(status) {
        case 'Passed': return 'bg-green-100 text-green-800';
        case 'Failed': return 'bg-red-100 text-red-800';
        case 'Running': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

// Load theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('themeIcon').className = 'fas fa-sun';
}

// Initialize
loadDashboard();