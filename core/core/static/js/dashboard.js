document.addEventListener("DOMContentLoaded", () => {
    console.log("📊 DASHBOARD.JS: DOMContentLoaded fired");
    
    // Wait for lang.js functions to be available
    let attempts = 0;
    const waitForLangJS = setInterval(() => {
        attempts++;
        if (typeof window.translateAll === 'function') {
            clearInterval(waitForLangJS);
            console.log("✅ Lang.js functions ready after " + attempts + " attempts");
            
            // Apply language with retries
            console.log("📝 Applying language system...");
            setTimeout(() => window.translateAll(), 50);
            setTimeout(() => window.translateAll(), 150);
        } else if (attempts > 50) {
            clearInterval(waitForLangJS);
            console.error("❌ Lang.js functions not available after 5 seconds!");
        }
    }, 100);
    
    // Debug language system
    console.log("🔍 Checking language system...");
    console.log("  window.changeLang:", typeof window.changeLang);
    console.log("  window.translateAll:", typeof window.translateAll);
    console.log("  window.getCurrentLang:", typeof window.getCurrentLang);
    
    // Check dropdown
    const dropdown = document.getElementById('langSelect');
    console.log("  langSelect dropdown:", dropdown);
    if (dropdown) {
        console.log("    Current value:", dropdown.value);
        console.log("    Options:", Array.from(dropdown.options).map(o => o.value));
    }
    
    // Check data-key elements
    const dataKeyElements = document.querySelectorAll('[data-key]');
    console.log("  Elements with [data-key]:", dataKeyElements.length);
    if (dataKeyElements.length > 0) {
        const keys = Array.from(dataKeyElements).map(el => el.dataset.key).slice(0, 5);
        console.log("    Sample keys:", keys);
    }
    
    loadHistoryFromDB();
    // Reload history every 5 seconds to stay updated
    setInterval(loadHistoryFromDB, 5000);
    
    // Re-apply language every 3 seconds to catch dynamic content
    setInterval(() => {
        console.log("⏱️ Periodic language refresh (3s interval)");
        window.translateAll();
    }, 3000);
});

// ===== LOAD HISTORY FROM DATABASE =====
function loadHistoryFromDB() {
    const list = document.getElementById("historyList");
    if (!list) return;

    fetch('/api/get-consultations/')
        .then(r => r.json())
        .then(data => {
            if (data.consultations && data.consultations.length > 0) {
                list.innerHTML = '';
                
                data.consultations.forEach((item) => {
                    const li = document.createElement("li");
                    li.className = "list-group-item p-2";
                    const date = new Date(item.created_at).toLocaleString('en-IN');
                    const type = item.consultation_type.toUpperCase();
                    
                    // Status badge colors
                    let statusColor = '#ffc107';
                    let statusText = 'Pending';
                    
                    if (item.status === 'improving') {
                        statusColor = '#28a745';
                        statusText = '✅ Improving';
                    } else if (item.status === 'same') {
                        statusColor = '#17a2b8';
                        statusText = '➡️ Same';
                    } else if (item.status === 'worsening') {
                        statusColor = '#dc3545';
                        statusText = '❌ Worsening';
                    }

                    li.innerHTML = `
                        <div class="d-flex gap-2 align-items-start mb-2">
                            <div style="flex: 1;">
                                <strong>${type}</strong> <br>
                                <small class="text-muted">${date}</small>
                            </div>
                            <span style="background: ${statusColor}; color: white; padding: 3px 8px; border-radius: 4px; font-size: 0.75rem; white-space: nowrap;">
                                ${statusText}
                            </span>
                            <button class="btn btn-sm btn-danger p-1" onclick="deleteConsultation(${item.id})" title="Delete">
                                ✕
                            </button>
                        </div>
                        
                        <div class="bg-light p-2 rounded mb-2">
                            <small><strong>Issue:</strong> ${item.concern}</small>
                        </div>
                        
                        <div class="d-flex gap-2 flex-wrap" style="font-size: 0.85rem;">
                            <select class="form-select form-select-sm" style="max-width: 150px;" onchange="updateStatus(${item.id}, this.value)">
                                <option value="pending" ${item.status === 'pending' ? 'selected' : ''}>Mark Status</option>
                                <option value="improving" ${item.status === 'improving' ? 'selected' : ''}>✅ Improving</option>
                                <option value="same" ${item.status === 'same' ? 'selected' : ''}>➡️ Same</option>
                                <option value="worsening" ${item.status === 'worsening' ? 'selected' : ''}>❌ Worsening</option>
                            </select>
                            <a href="/${item.consultation_type.includes('period') ? 'period-care' : 
                                          item.consultation_type.includes('pcod') ? 'pcod-care' :
                                          item.consultation_type.includes('gym') ? 'gym-diet' :
                                          item.consultation_type.includes('skin') ? 'skin' :
                                          item.consultation_type.includes('hair') ? 'hair' : 
                                          'virtual-doctor'}/" class="btn btn-sm btn-info">
                                Consult Again
                            </a>
                        </div>
                    `;
                    
                    list.appendChild(li);
                });
            } else {
                list.innerHTML = '<li class="list-group-item text-muted text-center py-3">No history yet. Start a consultation!</li>';
            }
        })
        .catch(e => {
            console.error('Error loading history:', e);
            list.innerHTML = '<li class="list-group-item text-danger text-center">Error loading history</li>';
        });
}

// ===== UPDATE STATUS =====
function updateStatus(id, status) {
    if (status === 'pending') return; // Don't save if "Mark Status" is selected
    
    fetch(`/api/update-status/${id}/`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]')?.value || ''
        },
        body: JSON.stringify({ status: status })
    })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            loadHistoryFromDB();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(e => console.error('Update error:', e));
}

// ===== DELETE SINGLE CONSULTATION =====
function deleteConsultation(id) {
    if (!confirm('Delete this consultation record?')) return;
    
    fetch(`/api/delete-consultation/${id}/`, {
        method: 'DELETE',
        headers: {
            'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]')?.value || ''
        }
    })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            loadHistoryFromDB();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(e => console.error('Delete error:', e));
}

// ===== DELETE ALL HISTORY =====
function clearAllHistory() {
    if (!confirm('Delete ALL consultation records? This cannot be undone!')) return;
    
    fetch('/api/clear-all-consultations/', {
        method: 'DELETE',
        headers: {
            'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]')?.value || ''
        }
    })
    .then(r => r.json())
    .then(data => {
        if (data.status === 'success') {
            loadHistoryFromDB();
        } else {
            alert('Error: ' + data.message);
        }
    })
    .catch(e => console.error('Clear error:', e));
}
