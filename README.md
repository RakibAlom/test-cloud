# test-cloude

# 🌐 TestCloud - Browser & Device Testing Platform

A fully functional, frontend-only browser and device testing simulator built with HTML, CSS, and JavaScript. TestCloud replicates the core functionality of platforms like LambdaTest, allowing you to test websites across multiple browsers, operating systems, and device configurations — all running locally in your browser.

![TestCloud Banner](https://img.shields.io/badge/TestCloud-v1.0.0-blue?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 📑 Table of Contents

- [Features](#-features)
- [Installation](#-installation)
- [Usage](#-usage)
- [File Structure](#-file-structure)
- [Technical Specifications](#-technical-specifications)
- [Browser Support](#-browser-support)
- [Screenshots](#-screenshots)
- [Configuration](#-configuration)
- [Limitations](#-limitations)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🔐 Authentication System
- ✅ Static login with customizable credentials
- ✅ Default credentials: `username: admin` / `password: 1234`
- ✅ Session persistence using localStorage
- ✅ Secure logout functionality
- ✅ Password update capability

### 📊 Dashboard & Analytics
- **Real-time Statistics**
  - Total tests executed
  - Passed tests count
  - Failed tests count
  - Currently running tests
- **Interactive Charts** (Chart.js)
  - Tests by browser distribution
  - Pass vs Fail ratio visualization
- **Recent Tests Table**
  - Latest 5 test results
  - Quick status overview

### 🖥️ Device & Browser Testing

#### **Supported Operating Systems**
- 🪟 Windows 11
- 🍎 macOS Ventura
- 🤖 Android 13
- 📱 iOS 17

#### **Desktop/Laptop Resolutions** (40+ configurations)

**4K & Ultra HD**
- 4K UHD (3840×2160)
- 2K QHD (2560×1440)
- Pro Display XDR (6016×3384)
- iMac 27" 5K (5120×2880)

**Standard Resolutions**
- Full HD (1920×1080)
- WUXGA (1920×1200)
- HD (1366×768)
- Ultrawide (3440×1440, 2560×1080)
- 15+ more configurations

**macOS Specific**
- MacBook Pro 16" Retina (3072×1920)
- MacBook Pro 14" Retina (3024×1964)
- MacBook Air 15" & 13" Retina
- iMac 24" 4.5K (4480×2520)
- Studio Display (5120×2880)

#### **Mobile Devices** (30+ latest models)

**Latest Android Devices**
- Samsung Galaxy S23 Ultra/S23+/S23
- Samsung Galaxy Z Fold 5 / Z Flip 5
- Google Pixel 8 Pro / Pixel 8
- Google Pixel 7 Pro / 7 / 6 Pro
- OnePlus 11 / 10 Pro
- Xiaomi 13 Pro / 12
- Oppo Find X6 Pro
- Vivo X90 Pro
- Sony Xperia 1 V
- Motorola Edge 40 Pro
- Nothing Phone 2
- Asus ROG Phone 7

**Android Tablets**
- Samsung Galaxy Tab S9 / S8
- Lenovo Tab P11 Pro
- Xiaomi Pad 6

**Latest iOS Devices**
- iPhone 15 Pro Max / Pro / Plus / Standard
- iPhone 14 Series (Pro Max, Pro, Plus, Standard)
- iPhone 13 Series (Pro Max, Pro, Standard, mini)
- iPhone 12 Series (Pro Max, Pro, Standard, mini)
- iPhone SE (3rd gen)
- iPhone 11 Series

**iPads**
- iPad Pro 12.9" (2022/2021)
- iPad Pro 11" (2022/2021)
- iPad Air (2022/2020)
- iPad 10th gen
- iPad mini (2021)

### 🌐 Browser Support (20+ versions)

#### **Windows Browsers**
- Chrome (120.0, 119.0, 118.0, 117.0)
- Firefox (121.0, 120.0, 119.0, 115.0 ESR)
- Microsoft Edge (120.0, 119.0, 118.0)
- Opera (105.0, 104.0, 103.0)
- Brave (1.61, 1.60, 1.59)

#### **macOS Browsers**
- Safari (17.2, 17.1, 17.0, 16.6)
- Chrome (120.0, 119.0, 118.0, 117.0)
- Firefox (121.0, 120.0, 119.0)
- Edge (120.0, 119.0, 118.0)
- Opera (105.0, 104.0, 103.0)

#### **Android Browsers**
- Chrome (120.0, 119.0, 118.0)
- Firefox (121.0, 120.0, 119.0)
- Samsung Internet (23.0, 22.0, 21.0)
- Opera (77.0, 76.0, 75.0)
- Edge (120.0, 119.0)

#### **iOS Browsers**
- Safari (17.2, 17.1, 17.0, 16.6)
- Chrome (120.0, 119.0, 118.0)
- Firefox (121.0, 120.0, 119.0)
- Edge (120.0, 119.0)

### 🎨 Live Preview Features

#### **Dynamic Resolution Switching**
- ✅ Instant switching between any resolution
- ✅ Auto-scaling to fit screen
- ✅ Maintains aspect ratio perfectly
- ✅ Supports resolutions up to 6K

#### **Advanced Zoom Controls**
- 🔍 Zoom In/Out buttons
- 📏 Fit to screen (auto-scale)
- 🎯 Actual size (100%)
- 📊 Live zoom percentage indicator (10% - 300%)
- ⌨️ Smooth scaling transitions

#### **Device Orientation**
- 🔄 Portrait/Landscape toggle
- ⚡ Instant rotation
- 📱 Auto-adjust for mobile devices
- 💾 Saves orientation preference

#### **Realistic Device Frames**
- 🖥️ Desktop frame (minimal bezel)
- 💻 Laptop frame (bottom bezel for keyboard area)
- 📱 Tablet frame (rounded corners, thicker bezel)
- 📲 Mobile frame (notch simulation, camera cutout)

#### **Preview Controls Bar**
- Positioned at top of preview section
- Quick access to all zoom controls
- Test result buttons (Pass/Fail/Stop)
- Refresh button with cache clearing

### 📸 Screenshot Capture

#### **High-Quality Screenshots**
- 📷 HTML2Canvas integration
- 🖼️ Captures full device frame
- 💾 PNG format (90% quality)
- 🔄 Automatic fallback for CORS issues

#### **Screenshot Metadata**
- 🕐 Timestamp
- 🌐 URL tested
- 📱 Device/Resolution info
- 🖥️ OS and Browser version
- 📐 Actual dimensions captured

#### **Gallery Features**
- 🎨 Grid layout with thumbnails
- 🔍 Click to view full size
- 🖼️ Modal viewer with zoom
- 🗑️ Delete individual screenshots
- 💾 Persistent storage in localStorage

### 🗄️ Test History & Logging

#### **Comprehensive Test Logs**
- 📅 Date & Time
- 🌐 URL tested
- 🖥️ OS configuration
- 🌐 Browser and version
- 📱 Device/Resolution used
- ✅ Test result (Passed/Failed/Running)
- ⏱️ Test duration (MM:SS)

#### **Search & Filter**
- 🔍 Search by URL
- 🎯 Filter by status
- 🌐 Filter by browser
- 📅 Sort by date

#### **Data Management**
- 🗑️ Delete individual tests
- 📤 Export all data (JSON)
- 📥 Import previous test data
- 🧹 Clear all logs with confirmation

### 🔄 Cache Management

#### **Automatic Cache Busting**
- ⚡ Unique timestamp parameter on every load
- 🎲 Random hash generation
- 🚫 No cached content loaded
- ✅ Fresh page load guaranteed

#### **Manual Controls**
- 🔄 Clear and reload button
- 🔃 Force refresh without cache
- ⏳ Loading indicator during refresh

### 🎯 Smart Configuration Memory

#### **Intelligent Defaults**
- 🖥️ Auto-detects screen resolution
- 📏 Sets closest matching resolution
- 🎯 Defaults to Full HD (1920×1080)
- 📱 Falls back to user's screen size if smaller

#### **Persistent Settings**
- 💾 Remembers last OS selection
- 🌐 Saves browser choice
- 📐 Retains resolution preference
- 🔄 Stores orientation setting
- ⚡ Auto-loads on next visit

### 🌓 Theme System

#### **Dark Mode**
- 🌙 Eye-friendly dark colors
- 🎨 Full UI coverage
- 💾 Persists across sessions
- ⚡ Smooth transitions
- 🔄 Applies to all pages

#### **Light Mode** (Default)
- ☀️ Clean, modern design
- 📊 High contrast for readability
- 💼 Professional appearance

### ⚙️ Settings & Customization

#### **Appearance**
- 🌓 Dark/Light mode toggle
- 💾 Theme persistence

#### **Account Management**
- 👤 Change username
- 🔒 Update password
- 💾 Credentials stored locally

#### **Data Management**
- 📤 Export all data (JSON format)
- 📥 Import previous data
- 🗑️ Clear test logs
- 🖼️ Clear screenshots
- ⚠️ Reset everything (with double confirmation)

#### **Danger Zone**
- 🧹 Clear test logs (with confirmation)
- 🖼️ Clear screenshots (with confirmation)
- 💣 Reset all data (requires double confirmation)

### 📱 Responsive Design

- ✅ Fully responsive layout
- 📱 Mobile-friendly interface
- 🎨 Sidebar navigation
- 📐 Adaptive grid system
- 👆 Touch-friendly controls

### 💾 Local Storage Architecture

#### **No Backend Required**
- 💽 All data stored in localStorage
- 🚫 No server dependencies
- ✈️ Works completely offline
- 🔒 Privacy-focused (data never leaves your browser)

#### **Data Structure**
```json
{
  "isLoggedIn": "true",
  "currentUser": "admin",
  "theme": "dark",
  "testConfig": {
    "os": "Windows",
    "browser": "Chrome",
    "version": "120.0",
    "resolutionIndex": 2,
    "orientation": "portrait"
  },
  "tests": [...],
  "screenshots": [...]
}