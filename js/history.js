// Auth check
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'index.html';
}

function loadHistory() {
    const tests = JSON.parse(localStorage.getItem('tests') || '[]');
    const tbody = document.getElementById('historyTable');
    
    if (tests.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-8 text-center text-gray-500">
                    <i class="fas fa-inbox text-4xl mb-3 block"></i>
                    No test history found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = tests.reverse().map((test, index) => `
        <tr class="hover:bg-gray-50">
            <td class="px-6 py-4 text-sm text-gray-600">${formatDate(test.date)}</td>
            <td class="px-6 py-4 text-sm text-gray-900">${truncateUrl(test.url)}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${test.os}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${test.browser}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${test.device || 'N/A'}</td>
            <td class="px-6 py-4">
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(test.result)}">
                    ${test.result}
                </span>
            </td>
            <td class="px-6 py-4">
                <button onclick="deleteTest(${index})" class="text-red-600 hover:text-red-800">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function loadScreenshots() {
    const screenshots = JSON.parse(localStorage.getItem('screenshots') || '[]');
    const gallery = document.getElementById('screenshotsGallery');
    
    if (screenshots.length === 0) {
        gallery.innerHTML = `
            <div class="col-span-full text-center text-gray-500 py-8">
                <i class="fas fa-images text-4xl mb-3 block"></i>
                No screenshots captured yet
            </div>
        `;
        return;
    }
    
    gallery.innerHTML = screenshots.reverse().map((screenshot, index) => `
        <div class="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <img 
                src="${screenshot.data}" 
                class="screenshot-img w-full h-48 object-cover" 
                onclick="openModal('${screenshot.data}')"
            >
            <div class="p-4 bg-white">
                <p class="text-sm font-semibold text-gray-800 truncate">${screenshot.url}</p>
                <p class="text-xs text-gray-600 mt-1">${screenshot.device} • ${formatDate(screenshot.date)}</p>
                <button onclick="deleteScreenshot(${index})" class="mt-2 text-red-600 text-sm hover:text-red-800">
                    <i class="fas fa-trash mr-1"></i>Delete
                </button>
            </div>
        </div>
    `).join('');
}

function filterTests() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const statusFilter = document.getElementById('filterStatus').value;
    const rows = document.querySelectorAll('#historyTable tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const matchesSearch = text.includes(searchTerm);
        const status = row.querySelector('span')?.textContent.trim();
        const matchesStatus = !statusFilter || status === statusFilter;
        
        row.style.display = matchesSearch && matchesStatus ? '' : 'none';
    });
}

function deleteTest(index) {
    if (confirm('Delete this test?')) {
        const tests = JSON.parse(localStorage.getItem('tests') || '[]');
        tests.splice(tests.length - 1 - index, 1);
        localStorage.setItem('tests', JSON.stringify(tests));
        loadHistory();
    }
}

function deleteScreenshot(index) {
    if (confirm('Delete this screenshot?')) {
        const screenshots = JSON.parse(localStorage.getItem('screenshots') || '[]');
        screenshots.splice(screenshots.length - 1 - index, 1);
        localStorage.setItem('screenshots', JSON.stringify(screenshots));
        loadScreenshots();
    }
}

function openModal(imageSrc) {
    document.getElementById('modalImage').src = imageSrc;
    document.getElementById('screenshotModal').classList.add('active');
}

function closeModal() {
    document.getElementById('screenshotModal').classList.remove('active');
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
}

function truncateUrl(url) {
    return url.length > 50 ? url.substring(0, 50) + '...' : url;
}

function getStatusColor(status) {
    switch(status) {
        case 'Passed': return 'bg-green-100 text-green-800';
        case 'Failed': return 'bg-red-100 text-red-800';
        case 'Running': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

// Initialize
loadHistory();
loadScreenshots();

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});