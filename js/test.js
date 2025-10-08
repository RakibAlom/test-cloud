// Auth check
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'index.html';
}

// Configuration Data
const CONFIG = {
    Windows: {
        browsers: {
            Chrome: ['120.0', '119.0', '118.0', '117.0'],
            Firefox: ['121.0', '120.0', '119.0', '115.0 ESR'],
            Edge: ['120.0', '119.0', '118.0'],
            Opera: ['105.0', '104.0', '103.0'],
            Brave: ['1.61', '1.60', '1.59']
        },
        resolutions: [
            { name: '4K UHD', width: 3840, height: 2160, type: 'desktop' },
            { name: '2K QHD', width: 2560, height: 1440, type: 'desktop' },
            { name: 'Full HD', width: 1920, height: 1080, type: 'desktop' },
            { name: 'WUXGA', width: 1920, height: 1200, type: 'desktop' },
            { name: 'HD+', width: 1600, height: 900, type: 'laptop' },
            { name: 'WXGA+', width: 1440, height: 900, type: 'laptop' },
            { name: 'HD', width: 1366, height: 768, type: 'laptop' },
            { name: 'SXGA', width: 1280, height: 1024, type: 'desktop' },
            { name: 'WXGA', width: 1280, height: 800, type: 'laptop' },
            { name: 'HD Ready', width: 1280, height: 720, type: 'laptop' },
            { name: 'XGA', width: 1024, height: 768, type: 'desktop' },
            { name: '3440x1440 UW', width: 3440, height: 1440, type: 'desktop' },
            { name: '2560x1080 UW', width: 2560, height: 1080, type: 'desktop' },
            { name: '1680x1050', width: 1680, height: 1050, type: 'desktop' },
            { name: '1536x864', width: 1536, height: 864, type: 'laptop' },
            { name: '1400x1050', width: 1400, height: 1050, type: 'desktop' },
            { name: '1360x768', width: 1360, height: 768, type: 'laptop' },
            { name: '1152x864', width: 1152, height: 864, type: 'desktop' },
            { name: '1024x600', width: 1024, height: 600, type: 'laptop' },
            { name: '800x600', width: 800, height: 600, type: 'desktop' }
        ]
    },
    macOS: {
        browsers: {
            Safari: ['17.2', '17.1', '17.0', '16.6'],
            Chrome: ['120.0', '119.0', '118.0', '117.0'],
            Firefox: ['121.0', '120.0', '119.0'],
            Edge: ['120.0', '119.0', '118.0'],
            Opera: ['105.0', '104.0', '103.0']
        },
        resolutions: [
            { name: 'MacBook Pro 16" (Retina)', width: 3072, height: 1920, type: 'laptop' },
            { name: 'MacBook Pro 14" (Retina)', width: 3024, height: 1964, type: 'laptop' },
            { name: 'MacBook Air 15" (Retina)', width: 2880, height: 1864, type: 'laptop' },
            { name: 'MacBook Air 13" (Retina)', width: 2560, height: 1600, type: 'laptop' },
            { name: 'iMac 27" 5K', width: 5120, height: 2880, type: 'desktop' },
            { name: 'iMac 24" 4.5K', width: 4480, height: 2520, type: 'desktop' },
            { name: 'Studio Display', width: 5120, height: 2880, type: 'desktop' },
            { name: 'Pro Display XDR', width: 6016, height: 3384, type: 'desktop' },
            { name: 'MacBook Pro 13" (Retina)', width: 2560, height: 1600, type: 'laptop' },
            { name: 'MacBook 12" (Retina)', width: 2304, height: 1440, type: 'laptop' },
            { name: 'Mac mini 4K', width: 3840, height: 2160, type: 'desktop' },
            { name: 'Mac mini 1080p', width: 1920, height: 1080, type: 'desktop' },
            { name: '1920x1200', width: 1920, height: 1200, type: 'desktop' },
            { name: '1680x1050', width: 1680, height: 1050, type: 'desktop' },
            { name: '1440x900', width: 1440, height: 900, type: 'laptop' },
            { name: '1366x768', width: 1366, height: 768, type: 'laptop' },
            { name: '1280x800', width: 1280, height: 800, type: 'laptop' },
            { name: '2560x1440', width: 2560, height: 1440, type: 'desktop' },
            { name: '3440x1440 UW', width: 3440, height: 1440, type: 'desktop' },
            { name: '1920x1080', width: 1920, height: 1080, type: 'desktop' }
        ]
    },
    Android: {
        browsers: {
            Chrome: ['120.0', '119.0', '118.0'],
            Firefox: ['121.0', '120.0', '119.0'],
            'Samsung Internet': ['23.0', '22.0', '21.0'],
            Opera: ['77.0', '76.0', '75.0'],
            Edge: ['120.0', '119.0']
        },
        devices: [
            { name: 'Samsung Galaxy S23 Ultra', width: 1440, height: 3088, type: 'mobile' },
            { name: 'Samsung Galaxy S23+', width: 1080, height: 2340, type: 'mobile' },
            { name: 'Samsung Galaxy S23', width: 1080, height: 2340, type: 'mobile' },
            { name: 'Samsung Galaxy S22 Ultra', width: 1440, height: 3088, type: 'mobile' },
            { name: 'Samsung Galaxy S21', width: 1080, height: 2400, type: 'mobile' },
            { name: 'Samsung Galaxy Z Fold 5', width: 1812, height: 2176, type: 'tablet' },
            { name: 'Samsung Galaxy Z Flip 5', width: 1080, height: 2640, type: 'mobile' },
            { name: 'Samsung Galaxy A54', width: 1080, height: 2340, type: 'mobile' },
            { name: 'Google Pixel 8 Pro', width: 1344, height: 2992, type: 'mobile' },
            { name: 'Google Pixel 8', width: 1080, height: 2400, type: 'mobile' },
            { name: 'Google Pixel 7 Pro', width: 1440, height: 3120, type: 'mobile' },
            { name: 'Google Pixel 7', width: 1080, height: 2400, type: 'mobile' },
            { name: 'Google Pixel 6 Pro', width: 1440, height: 3120, type: 'mobile' },
            { name: 'OnePlus 11', width: 1440, height: 3216, type: 'mobile' },
            { name: 'OnePlus 10 Pro', width: 1440, height: 3216, type: 'mobile' },
            { name: 'Xiaomi 13 Pro', width: 1440, height: 3200, type: 'mobile' },
            { name: 'Xiaomi 12', width: 1080, height: 2400, type: 'mobile' },
            { name: 'Oppo Find X6 Pro', width: 1440, height: 3216, type: 'mobile' },
            { name: 'Vivo X90 Pro', width: 1260, height: 2800, type: 'mobile' },
            { name: 'Sony Xperia 1 V', width: 1644, height: 3840, type: 'mobile' },
            { name: 'Motorola Edge 40 Pro', width: 1080, height: 2400, type: 'mobile' },
            { name: 'Nothing Phone 2', width: 1080, height: 2400, type: 'mobile' },
            { name: 'Asus ROG Phone 7', width: 1080, height: 2448, type: 'mobile' },
            { name: 'Samsung Galaxy Tab S9', width: 1600, height: 2560, type: 'tablet' },
            { name: 'Samsung Galaxy Tab S8', width: 1600, height: 2560, type: 'tablet' },
            { name: 'Lenovo Tab P11 Pro', width: 1600, height: 2560, type: 'tablet' },
            { name: 'Xiaomi Pad 6', width: 1800, height: 2880, type: 'tablet' },
            { name: 'Generic Android Phone', width: 360, height: 740, type: 'mobile' },
            { name: 'Generic Android Tablet', width: 800, height: 1280, type: 'tablet' }
        ]
    },
    iOS: {
        browsers: {
            Safari: ['17.2', '17.1', '17.0', '16.6'],
            Chrome: ['120.0', '119.0', '118.0'],
            Firefox: ['121.0', '120.0', '119.0'],
            Edge: ['120.0', '119.0']
        },
        devices: [
            { name: 'iPhone 15 Pro Max', width: 1290, height: 2796, type: 'mobile' },
            { name: 'iPhone 15 Pro', width: 1179, height: 2556, type: 'mobile' },
            { name: 'iPhone 15 Plus', width: 1290, height: 2796, type: 'mobile' },
            { name: 'iPhone 15', width: 1179, height: 2556, type: 'mobile' },
            { name: 'iPhone 14 Pro Max', width: 1290, height: 2796, type: 'mobile' },
            { name: 'iPhone 14 Pro', width: 1179, height: 2556, type: 'mobile' },
            { name: 'iPhone 14 Plus', width: 1284, height: 2778, type: 'mobile' },
            { name: 'iPhone 14', width: 1170, height: 2532, type: 'mobile' },
            { name: 'iPhone 13 Pro Max', width: 1284, height: 2778, type: 'mobile' },
            { name: 'iPhone 13 Pro', width: 1170, height: 2532, type: 'mobile' },
            { name: 'iPhone 13', width: 1170, height: 2532, type: 'mobile' },
            { name: 'iPhone 13 mini', width: 1080, height: 2340, type: 'mobile' },
            { name: 'iPhone 12 Pro Max', width: 1284, height: 2778, type: 'mobile' },
            { name: 'iPhone 12 Pro', width: 1170, height: 2532, type: 'mobile' },
            { name: 'iPhone 12', width: 1170, height: 2532, type: 'mobile' },
            { name: 'iPhone 12 mini', width: 1080, height: 2340, type: 'mobile' },
            { name: 'iPhone SE (3rd gen)', width: 750, height: 1334, type: 'mobile' },
            { name: 'iPhone 11 Pro Max', width: 1242, height: 2688, type: 'mobile' },
            { name: 'iPhone 11 Pro', width: 1125, height: 2436, type: 'mobile' },
            { name: 'iPhone 11', width: 828, height: 1792, type: 'mobile' },
            { name: 'iPhone XS Max', width: 1242, height: 2688, type: 'mobile' },
            { name: 'iPhone XR', width: 828, height: 1792, type: 'mobile' },
            { name: 'iPad Pro 12.9" (2022)', width: 2048, height: 2732, type: 'tablet' },
            { name: 'iPad Pro 11" (2022)', width: 1668, height: 2388, type: 'tablet' },
            { name: 'iPad Air (2022)', width: 1640, height: 2360, type: 'tablet' },
            { name: 'iPad (10th gen)', width: 1620, height: 2160, type: 'tablet' },
            { name: 'iPad mini (2021)', width: 1488, height: 2266, type: 'tablet' },
            { name: 'iPad Pro 12.9" (2021)', width: 2048, height: 2732, type: 'tablet' },
            { name: 'iPad Pro 11" (2021)', width: 1668, height: 2388, type: 'tablet' },
            { name: 'iPad Air (2020)', width: 1640, height: 2360, type: 'tablet' }
        ]
    }
};

// State
let currentTest = null;
let testStartTime = null;
let timerInterval = null;
let currentScale = 1;

// Initialize
function init() {
    loadTheme();
    loadSavedConfiguration();
    updateBrowsers();
}

// Load theme from localStorage
function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark');
        document.getElementById('themeIcon').className = 'fas fa-sun';
    } else {
        document.body.classList.remove('dark');
        document.getElementById('themeIcon').className = 'fas fa-moon';
    }
}

// Toggle theme
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('themeIcon').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// Load saved configuration from localStorage
function loadSavedConfiguration() {
    const savedConfig = localStorage.getItem('testConfig');
    
    if (savedConfig) {
        const config = JSON.parse(savedConfig);
        document.getElementById('osSelect').value = config.os || 'Windows';
        updateBrowsers();
        
        setTimeout(() => {
            if (config.browser) {
                document.getElementById('browserSelect').value = config.browser;
                updateVersions();
            }
            if (config.version) {
                document.getElementById('versionSelect').value = config.version;
            }
            if (config.resolutionIndex !== undefined) {
                document.getElementById('resolutionSelect').selectedIndex = config.resolutionIndex;
            }
            if (config.orientation) {
                document.getElementById('orientationSelect').value = config.orientation;
            }
            applyConfiguration();
        }, 100);
    } else {
        setDefaultResolution();
    }
}

// Set default resolution based on screen size
function setDefaultResolution() {
    const screenWidth = window.screen.width;
    
    const defaultConfig = {
        os: 'Windows',
        browser: 'Chrome',
        version: '120.0',
        resolutionIndex: 2, // Full HD
        orientation: 'portrait'
    };
    
    // Find closest resolution
    if (screenWidth < 1920) {
        const resolutions = CONFIG.Windows.resolutions;
        for (let i = 0; i < resolutions.length; i++) {
            if (resolutions[i].width <= screenWidth) {
                defaultConfig.resolutionIndex = i;
                break;
            }
        }
    }
    
    localStorage.setItem('testConfig', JSON.stringify(defaultConfig));
    loadSavedConfiguration();
}

// Save current configuration
function saveConfiguration() {
    const config = {
        os: document.getElementById('osSelect').value,
        browser: document.getElementById('browserSelect').value,
        version: document.getElementById('versionSelect').value,
        resolutionIndex: document.getElementById('resolutionSelect').selectedIndex,
        orientation: document.getElementById('orientationSelect').value
    };
    localStorage.setItem('testConfig', JSON.stringify(config));
}

// Update browsers based on OS
function updateBrowsers() {
    const os = document.getElementById('osSelect').value;
    const browserSelect = document.getElementById('browserSelect');
    const config = CONFIG[os];
    
    browserSelect.innerHTML = '';
    
    const browsers = Object.keys(config.browsers);
    browsers.forEach(browser => {
        const option = document.createElement('option');
        option.value = browser;
        option.textContent = browser;
        browserSelect.appendChild(option);
    });
    
    updateVersions();
    updateResolutions();
}

// Update versions based on browser
function updateVersions() {
    const os = document.getElementById('osSelect').value;
    const browser = document.getElementById('browserSelect').value;
    const versionSelect = document.getElementById('versionSelect');
    
    versionSelect.innerHTML = '';
    
    const versions = CONFIG[os].browsers[browser];
    versions.forEach(version => {
        const option = document.createElement('option');
        option.value = version;
        option.textContent = version;
        versionSelect.appendChild(option);
    });
}

// Update resolutions/devices based on OS
function updateResolutions() {
    const os = document.getElementById('osSelect').value;
    const resolutionSelect = document.getElementById('resolutionSelect');
    const resolutionLabel = document.getElementById('resolutionLabel');
    const orientationDiv = document.getElementById('orientationDiv');
    
    resolutionSelect.innerHTML = '';
    
    const isMobile = os === 'Android' || os === 'iOS';
    
    if (isMobile) {
        resolutionLabel.textContent = 'Device Model';
        orientationDiv.classList.remove('hidden');
        
        const devices = CONFIG[os].devices;
        devices.forEach(device => {
            const option = document.createElement('option');
            option.value = JSON.stringify(device);
            option.textContent = device.name;
            resolutionSelect.appendChild(option);
        });
    } else {
        resolutionLabel.textContent = 'Resolution';
        orientationDiv.classList.add('hidden');
        
        const resolutions = CONFIG[os].resolutions;
        resolutions.forEach(res => {
            const option = document.createElement('option');
            option.value = JSON.stringify(res);
            option.textContent = `${res.name} (${res.width}×${res.height})`;
            resolutionSelect.appendChild(option);
        });
    }
    
    updateVersions();
    applyConfiguration();
    saveConfiguration();
}

// Apply configuration to preview - FIXED VERSION
function applyConfiguration() {
    const resolutionSelect = document.getElementById('resolutionSelect');
    const orientationSelect = document.getElementById('orientationSelect');
    const deviceFrame = document.getElementById('deviceFrame');
    
    if (!resolutionSelect.value) return;
    
    const config = JSON.parse(resolutionSelect.value);
    const orientation = orientationSelect.value;
    const os = document.getElementById('osSelect').value;
    const isMobile = os === 'Android' || os === 'iOS';
    
    let width = config.width;
    let height = config.height;
    
    // Apply orientation for mobile
    if (isMobile && orientation === 'landscape') {
        [width, height] = [height, width];
    }
    
    console.log('Applying Configuration:', {
        device: config.name,
        width,
        height,
        type: config.type
    });
    
    // Step 1: Reset transform completely
    deviceFrame.style.transform = 'scale(1)';
    deviceFrame.style.transition = 'none';
    
    // Step 2: Set frame class
    deviceFrame.className = 'device-frame';
    if (config.type === 'mobile') {
        deviceFrame.classList.add('mobile-frame');
    } else if (config.type === 'tablet') {
        deviceFrame.classList.add('tablet-frame');
    } else if (config.type === 'laptop') {
        deviceFrame.classList.add('laptop-frame');
    } else {
        deviceFrame.classList.add('desktop-frame');
    }
    
    // Step 3: Clear old dimensions
    deviceFrame.style.width = '';
    deviceFrame.style.height = '';
    deviceFrame.style.minWidth = '';
    deviceFrame.style.minHeight = '';
    deviceFrame.style.maxWidth = '';
    deviceFrame.style.maxHeight = '';
    
    // Force reflow
    void deviceFrame.offsetHeight;
    
    // Step 4: Set new dimensions
    deviceFrame.style.width = width + 'px';
    deviceFrame.style.height = height + 'px';
    
    // Force another reflow
    void deviceFrame.offsetHeight;
    
    console.log('Dimensions set:', {
        styleWidth: deviceFrame.style.width,
        styleHeight: deviceFrame.style.height,
        offsetWidth: deviceFrame.offsetWidth,
        offsetHeight: deviceFrame.offsetHeight
    });
    
    // Step 5: Reset scale to 1
    currentScale = 1;
    deviceFrame.style.transform = 'scale(1)';
    deviceFrame.style.transformOrigin = 'center center';
    document.getElementById('zoomIndicator').textContent = '100%';
    
    // Step 6: Apply zoom after a delay
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            resetZoom();
            updateStatus();
            saveConfiguration();
        });
    });
}

// Zoom controls
function zoomIn() {
    currentScale = Math.min(currentScale + 0.1, 3);
    applyScale();
}

function zoomOut() {
    currentScale = Math.max(currentScale - 0.1, 0.1);
    applyScale();
}

// Reset zoom - FIXED VERSION
function resetZoom() {
    const container = document.getElementById('previewContainer');
    const deviceFrame = document.getElementById('deviceFrame');
    
    // Force a reflow to ensure dimensions are current
    void deviceFrame.offsetHeight;
    
    // Get actual rendered dimensions
    const deviceWidth = deviceFrame.offsetWidth;
    const deviceHeight = deviceFrame.offsetHeight;
    
    // Get container available space
    const containerWidth = container.clientWidth - 40;
    const containerHeight = container.clientHeight - 140;
    
    console.log('Container Space:', {
        containerWidth,
        containerHeight,
        deviceWidth,
        deviceHeight
    });
    
    if (deviceWidth === 0 || deviceHeight === 0) {
        console.warn('Device dimensions are 0, retrying...');
        setTimeout(resetZoom, 100);
        return;
    }
    
    // Calculate scale to fit
    const scaleX = containerWidth / deviceWidth;
    const scaleY = containerHeight / deviceHeight;
    
    // Use the smaller scale (max 1 for no upscaling)
    currentScale = Math.min(scaleX, scaleY, 1);
    
    console.log('Calculated Scale:', {
        scaleX: scaleX.toFixed(3),
        scaleY: scaleY.toFixed(3),
        finalScale: currentScale.toFixed(3)
    });
    
    // Apply the scale
    applyScale();
}

function actualSize() {
    currentScale = 1;
    applyScale();
}

// Apply scale - FIXED VERSION
function applyScale() {
    const deviceFrame = document.getElementById('deviceFrame');
    
    // Ensure scale is valid
    if (isNaN(currentScale) || currentScale <= 0) {
        console.error('Invalid scale:', currentScale);
        currentScale = 1;
    }
    
    // Apply transform
    deviceFrame.style.transform = `scale(${currentScale})`;
    deviceFrame.style.transformOrigin = 'center center';
    
    // Update indicator
    const zoomPercentage = Math.round(currentScale * 100);
    document.getElementById('zoomIndicator').textContent = `${zoomPercentage}%`;
    
    console.log('Scale Applied:', currentScale, `(${zoomPercentage}%)`);
}

// Rotate device - FIXED VERSION
function rotateDevice() {
    const deviceFrame = document.getElementById('deviceFrame');
    
    // Get current dimensions
    const currentWidth = parseInt(deviceFrame.style.width);
    const currentHeight = parseInt(deviceFrame.style.height);
    
    console.log('Rotating:', { from: `${currentWidth}x${currentHeight}`, to: `${currentHeight}x${currentWidth}` });
    
    // Reset transform
    deviceFrame.style.transform = 'scale(1)';
    
    // Swap dimensions
    deviceFrame.style.width = currentHeight + 'px';
    deviceFrame.style.height = currentWidth + 'px';
    
    // Force reflow
    void deviceFrame.offsetHeight;
    
    // Reapply zoom
    currentScale = 1;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            resetZoom();
        });
    });
}

// Start test
function startTest() {
    const url = document.getElementById('urlInput').value.trim();
    
    if (!url) {
        showNotification('Please enter a URL', 'error');
        return;
    }
    
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        showNotification('URL must start with http:// or https://', 'error');
        return;
    }
    
    const os = document.getElementById('osSelect').value;
    const browser = document.getElementById('browserSelect').value;
    const version = document.getElementById('versionSelect').value;
    const resolutionData = JSON.parse(document.getElementById('resolutionSelect').value);
    const orientation = document.getElementById('orientationSelect').value;
    
    document.getElementById('loadingOverlay').classList.add('active');
    
    currentTest = {
        url: url,
        os: os,
        browser: browser,
        version: version,
        device: resolutionData.name,
        resolution: `${resolutionData.width}×${resolutionData.height}`,
        orientation: orientation,
        date: new Date().toISOString(),
        result: 'Running'
    };
    
    const tests = JSON.parse(localStorage.getItem('tests') || '[]');
    tests.push(currentTest);
    localStorage.setItem('tests', JSON.stringify(tests));
    
    testStartTime = Date.now();
    startTimer();
    
    setTimeout(() => {
        loadUrlWithCacheBust(url);
        document.getElementById('loadingOverlay').classList.remove('active');
        updateStatus('Testing in progress...');
    }, 1500);
}

// Load URL with cache busting
function loadUrlWithCacheBust(url) {
    const iframe = document.getElementById('testFrame');
    const separator = url.includes('?') ? '&' : '?';
    const cacheBust = `_testcloud_cache=${Date.now()}&_random=${Math.random()}`;
    
    iframe.src = 'about:blank';
    
    setTimeout(() => {
        iframe.src = url + separator + cacheBust;
    }, 100);
}

// Refresh preview
function refreshPreview() {
    const iframe = document.getElementById('testFrame');
    const currentUrl = iframe.src;
    
    if (currentUrl && currentUrl !== 'about:blank') {
        document.getElementById('loadingOverlay').classList.add('active');
        
        iframe.src = 'about:blank';
        
        setTimeout(() => {
            const cleanUrl = currentUrl.split('?')[0];
            loadUrlWithCacheBust(cleanUrl);
            document.getElementById('loadingOverlay').classList.remove('active');
        }, 500);
    }
}

// Stop test
function stopTest() {
    if (confirm('Are you sure you want to stop the current test?')) {
        document.getElementById('testFrame').src = 'about:blank';
        stopTimer();
        currentTest = null;
        updateStatus('Test stopped');
    }
}

// Timer functions
function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
        const elapsed = Date.now() - testStartTime;
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        document.getElementById('testDuration').textContent = 
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    document.getElementById('testDuration').textContent = '00:00';
}

// Update status
function updateStatus(message = '') {
    const statusText = document.getElementById('statusText');
    const statusDot = document.getElementById('statusDot');
    const currentConfig = document.getElementById('currentConfig');
    
    const os = document.getElementById('osSelect').value;
    const browser = document.getElementById('browserSelect').value;
    const version = document.getElementById('versionSelect').value;
    const resolutionData = JSON.parse(document.getElementById('resolutionSelect').value || '{}');
    
    if (message) {
        statusText.textContent = message;
        statusDot.style.background = '#10b981';
    } else {
        statusText.textContent = 'Ready to test';
        statusDot.style.background = '#6b7280';
    }
    
    currentConfig.textContent = resolutionData.name 
        ? `${os} | ${browser} ${version} | ${resolutionData.name}`
        : 'No configuration selected';
}

// Capture screenshot
function captureScreenshot() {
    const iframe = document.getElementById('testFrame');
    const deviceFrame = document.getElementById('deviceFrame');
    
    if (!iframe.src || iframe.src === 'about:blank') {
        showNotification('Please start a test first', 'error');
        return;
    }
    
    showNotification('Capturing screenshot...', 'info');
    
    html2canvas(deviceFrame, {
        allowTaint: false,
        useCORS: true,
        scale: 1,
        backgroundColor: '#ffffff',
        logging: false,
        width: deviceFrame.offsetWidth,
        height: deviceFrame.offsetHeight
    }).then(canvas => {
        saveScreenshot(canvas);
    }).catch(error => {
        console.error('Screenshot error:', error);
        
        // Fallback
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = deviceFrame.offsetWidth;
        fallbackCanvas.height = deviceFrame.offsetHeight;
        const ctx = fallbackCanvas.getContext('2d');
        
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, fallbackCanvas.width, fallbackCanvas.height);
        
        ctx.fillStyle = '#333';
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Screenshot Captured', fallbackCanvas.width / 2, fallbackCanvas.height / 2 - 40);
        ctx.font = '16px Arial';
        ctx.fillStyle = '#666';
        ctx.fillText(document.getElementById('urlInput').value, fallbackCanvas.width / 2, fallbackCanvas.height / 2);
        ctx.fillText(new Date().toLocaleString(), fallbackCanvas.width / 2, fallbackCanvas.height / 2 + 30);
        
        saveScreenshot(fallbackCanvas);
    });
}

// Save screenshot to localStorage
function saveScreenshot(canvas) {
    const screenshot = {
        id: Date.now(),
        data: canvas.toDataURL('image/png', 0.9),
        url: document.getElementById('urlInput').value,
        device: JSON.parse(document.getElementById('resolutionSelect').value).name,
        os: document.getElementById('osSelect').value,
        browser: document.getElementById('browserSelect').value,
        resolution: `${canvas.width}×${canvas.height}`,
        date: new Date().toISOString()
    };
    
    try {
        const screenshots = JSON.parse(localStorage.getItem('screenshots') || '[]');
        screenshots.push(screenshot);
        localStorage.setItem('screenshots', JSON.stringify(screenshots));
        showNotification('Screenshot saved successfully!', 'success');
    } catch (error) {
        if (error.name === 'QuotaExceededError') {
            showNotification('Storage full! Please clear old screenshots.', 'error');
        } else {
            showNotification('Failed to save screenshot', 'error');
        }
    }
}

// Mark test result
function markTestResult(result) {
    if (!currentTest) {
        showNotification('No active test', 'error');
        return;
    }
    
    const tests = JSON.parse(localStorage.getItem('tests') || '[]');
    const lastTest = tests[tests.length - 1];
    lastTest.result = result;
    lastTest.duration = document.getElementById('testDuration').textContent;
    localStorage.setItem('tests', JSON.stringify(tests));
    
    stopTimer();
    
    showNotification(`Test marked as ${result}`, 'success');
    updateStatus(`Test completed: ${result}`);
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('screenshotNotification');
    const notificationText = document.getElementById('notificationText');
    
    notification.className = 'fixed bottom-8 right-8 px-6 py-4 rounded-lg shadow-xl';
    if (type === 'success') {
        notification.classList.add('bg-green-600', 'text-white');
    } else if (type === 'error') {
        notification.classList.add('bg-red-600', 'text-white');
    } else {
        notification.classList.add('bg-blue-600', 'text-white');
    }
    
    notificationText.textContent = message;
    notification.classList.remove('hidden');
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// Window resize handler
window.addEventListener('resize', () => {
    if (currentScale) {
        resetZoom();
    }
});

// Initialize on load
init();