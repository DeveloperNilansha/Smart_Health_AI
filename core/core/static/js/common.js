// ===== COMMON UTILITIES FOR ALL MODULES =====

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('FaceRecognizer App Initialized');
    checkBrowserSupport();
});

// Check browser support for required features
function checkBrowserSupport() {
    const supported = {
        mediaDevices: navigator.mediaDevices !== undefined,
        speechRecognition: window.SpeechRecognition || window.webkitSpeechRecognition,
        speechSynthesis: window.speechSynthesis !== undefined,
        localStorage: typeof(Storage) !== "undefined"
    };
    
    if (!supported.mediaDevices) {
        console.warn("Camera not supported in this browser");
    }
    if (!supported.speechRecognition) {
        console.warn("Speech Recognition not supported in this browser");
    }
    if (!supported.speechSynthesis) {
        console.warn("Speech Synthesis not supported in this browser");
    }
    
    return supported;
}

// Get current user info from session
function getUserInfo() {
    return {
        name: document.body.dataset.userName || 'User',
        gender: document.body.dataset.userGender || '',
        age: document.body.dataset.userAge || null
    };
}

// Format date time
function formatDateTime(date = new Date()) {
    return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Get CSRF token from page
function getCsrfToken() {
    return document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
}

// Show toast notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} position-fixed bottom-0 end-0 m-3`;
    toast.style.zIndex = '10000';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Load image file and convert to base64
function loadImageAsBase64(file, callback) {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        callback(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Compress image before sending
function compressImage(base64String, maxWidth = 500, maxHeight = 500, callback) {
    const img = new Image();
    img.src = base64String;
    
    img.onload = function() {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
        }
        if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        callback(canvas.toDataURL('image/jpeg', 0.7));
    };
}

// Save history to local storage
function saveToHistory(type, concern, advice) {
    let history = JSON.parse(localStorage.getItem('consultationHistory')) || [];
    
    history.push({
        type: type,
        concern: concern,
        advice: advice,
        timestamp: new Date().toISOString(),
        dateFormatted: formatDateTime()
    });
    
    // Keep only last 20 consultations
    if (history.length > 20) {
        history = history.slice(-20);
    }
    
    localStorage.setItem('consultationHistory', JSON.stringify(history));
    return history;
}

// Get consultation history
function getConsultationHistory(type = null) {
    let history = JSON.parse(localStorage.getItem('consultationHistory')) || [];
    
    if (type) {
        history = history.filter(item => item.type === type);
    }
    
    return history;
}

// Clear history
function clearConsultationHistory() {
    if (confirm('Are you sure you want to clear all consultation history?')) {
        localStorage.removeItem('consultationHistory');
        showToast('History cleared', 'success');
        return true;
    }
    return false;
}

// Export history as CSV
function exportHistoryAsCSV() {
    const history = getConsultationHistory();
    
    if (history.length === 0) {
        alert('No history to export');
        return;
    }
    
    let csv = 'Type,Concern,Advice,Date\n';
    history.forEach(item => {
        csv += `"${item.type}","${item.concern}","${item.advice}","${item.dateFormatted}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'consultation_history_' + new Date().getTime() + '.csv';
    a.click();
}

// Send notification
function sendNotification(title, options = {}) {
    if (!('Notification' in window)) {
        console.log('Browser does not support notifications');
        return;
    }
    
    if (Notification.permission === 'granted') {
        new Notification(title, options);
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                new Notification(title, options);
            }
        });
    }
}
