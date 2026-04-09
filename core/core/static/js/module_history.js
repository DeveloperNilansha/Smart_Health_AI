// ===== UNIVERSAL MODULE HISTORY FUNCTIONS =====

// Load history for any module
function loadModuleHistory(moduleType) {
    const list = document.getElementById(`${moduleType}HistoryList`);
    if (!list) return;

    fetch('/api/get-consultations/')
        .then(r => r.json())
        .then(data => {
            if (data.consultations && data.consultations.length > 0) {
                const filtered = data.consultations.filter(c => c.consultation_type === moduleType);
                if (filtered.length > 0) {
                    list.innerHTML = '';
                    filtered.forEach((item) => {
                        const li = document.createElement("li");
                        li.className = "list-group-item p-2";
                        const date = new Date(item.created_at).toLocaleString('en-IN');
                        
                        li.innerHTML = `
                            <div class="d-flex justify-content-between align-items-start">
                                <div style="flex: 1;">
                                    <strong>${item.concern}</strong><br>
                                    <small class="text-muted">${date}</small><br>
                                    <small>${item.advice}</small>
                                </div>
                                <button class="btn btn-sm btn-danger ms-2" onclick="deleteModuleConsultation(${item.id}, '${moduleType}')" title="Delete">
                                    ✕
                                </button>
                            </div>
                        `;
                        list.appendChild(li);
                    });
                } else {
                    list.innerHTML = `<li class="list-group-item text-muted text-center py-3">No ${moduleType} history yet</li>`;
                }
            } else {
                list.innerHTML = '<li class="list-group-item text-muted text-center py-3">No history yet</li>';
            }
        })
        .catch(e => {
            console.error('Error loading history:', e);
            list.innerHTML = '<li class="list-group-item text-danger text-center">Error loading history</li>';
        });
}

// Delete single consultation for any module
function deleteModuleConsultation(id, moduleType) {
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
            loadModuleHistory(moduleType);
        }
    })
    .catch(e => console.error('Delete error:', e));
}

// Clear all history for a module
function clearModuleHistory(moduleType) {
    if (!confirm(`Delete ALL ${moduleType} consultation records? This cannot be undone!`)) return;
    
    fetch('/api/get-consultations/')
        .then(r => r.json())
        .then(data => {
            if (data.consultations) {
                const ids = data.consultations
                    .filter(c => c.consultation_type === moduleType)
                    .map(c => c.id);
                
                ids.forEach(id => {
                    fetch(`/api/delete-consultation/${id}/`, {
                        method: 'DELETE',
                        headers: {
                            'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]')?.value || ''
                        }
                    });
                });
                
                setTimeout(() => loadModuleHistory(moduleType), 500);
            }
        });
}

// Save consultation for any module
function saveModuleConsultation(moduleType, concern, advice, imageData) {
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    const lang = getLang();
    
    const data = {
        consultation_type: moduleType,
        concern: concern,
        advice: advice,
        image_data: imageData || '',
        language: lang
    };
    
    fetch('/api/save-consultation/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken
        },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(d => {
        if (d.status === 'success') {
            alert('✅ Consultation saved successfully!');
            loadModuleHistory(moduleType);
        } else {
            alert('Error: ' + d.message);
        }
    })
    .catch(e => {
        console.error('Save error:', e);
        alert('Error saving consultation');
    });
}

// Validate voice query for specific module
function validateVoiceQuery(transcript, moduleType) {
    const keywords = {
        skin: ['acne', 'pimple', 'दाने', 'रूखी', 'rough', 'जलन', 'burn', 'दाग', 'spot', 'सर्कल', 'circle', 'dark', 'काला', 'धब्बा', 'skin', 'स्किन', 'त्वचा', 'scars', 'मुंहासे'],
        hair: ['hair', 'बाल', 'fall', 'गिरना', 'dandruff', 'रूसी', 'dry', 'सूखा', 'frizz', 'curl', 'तरंग', 'टालना', 'hairfall', 'बालों', 'شعر', 'خشکی'],
        period: ['period', 'पीरियड', 'menstrual', 'मासिक', 'cycle', 'चक्र', 'cramps', 'दर्द', 'bleeding', 'खून', 'pms', 'mood', 'fatigue', 'कमजोरी'],
        pcod: ['pcod', 'pcos', 'hormonal', 'हार्मोन', 'ovary', 'अंडाशय', 'cycle', 'insulin', 'weight', 'वजन'],
        gym: ['gym', 'diet', 'weight', 'workout', 'exercise', 'व्यायाम', 'खेल', 'शरीर', 'मांसपेशी', 'फिटनेस', 'nutrition', 'खाना', 'protein'],
        doctor: ['doctor', 'symptom', 'illness', 'disease', 'बीमारी', 'दर्द', 'fever', 'बुखार', 'cough', 'सर्दी', 'headache', 'सिरदर्द']
    };
    
    const moduleKeywords = keywords[moduleType] || [];
    const transcriptLower = transcript.toLowerCase();
    return moduleKeywords.some(keyword => transcriptLower.includes(keyword));
}

// Get language utility (make sure it's called after lang.js is loaded)
function getLang() {
    return localStorage.getItem("lang") || "en";
}
