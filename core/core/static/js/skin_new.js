let skinStream = null;
let currentSkinKey = null;
let skinImageData = null;
let currentSkinAdvice = null;
let currentSkinConcern = null;

const SKIN_ADVICE = {
    acne: {
        en: "You have acne. Keep your face clean and avoid oily food.",
        hi: "आपको दाने हैं। चेहरा साफ रखें और तैलीय भोजन से बचें।",
        ur: "آپ کو مہاسے ہیں۔ چہرہ صاف رکھیں۔",
        bh: "तोहार दाना बा। चेहरा साफ रखीं।"
    },
    rough: {
        en: "Your skin is rough. Use moisturizer regularly.",
        hi: "आपकी त्वचा रूखी है। मॉइस्चराइज़र लगाएं।",
        ur: "آپ کی جلد کھردری ہے۔ موئسچرائزر لگائیں۔",
        bh: "तोहार स्किन रूखा बा। मॉइस्चराइज़र लगाईं।"
    },
    burning: {
        en: "Skin irritation detected. Avoid harsh products.",
        hi: "त्वचा में जलन है। तेज प्रोडक्ट न लगाएं।",
        ur: "جلد میں جلن ہے۔ سخت پراڈکٹ نہ لگائیں۔",
        bh: "स्किन में जलन बा। तेज चीज मत लगाईं।"
    },
    spots: {
        en: "Dark spots detected. Use sunscreen daily.",
        hi: "त्वचा पर दाग हैं। रोज़ सनस्क्रीन लगाएं।",
        ur: "جلد پر داغ ہیں۔ سن اسکرین استعمال کریں۔",
        bh: "स्किन पर दाग बा। सनस्क्रीन लगाईं।"
    },
    darkcircle: {
        en: "Dark circles detected. Sleep well and hydrate.",
        hi: "डार्क सर्कल हैं। पूरी नींद लें।",
        ur: "آنکھوں کے نیچے حلقے ہیں۔ پوری نیند لیں۔",
        bh: "आंख नीचे कालापन बा। नींद पूरा करीं।"
    },
    dull: {
        en: "Dull skin detected. Drink water and eat fruits.",
        hi: "त्वचा बेजान है। पानी पिएं और फल खाएं।",
        ur: "جلد بے جان ہے۔ پانی پئیں۔",
        bh: "स्किन बेजान बा। पानी पीईं।"
    },
    oily: {
        en: "Oily skin detected. Use oil-free products and wash twice daily.",
        hi: "तैलीय त्वचा है। तेल-मुक्त उत्पाद और दिन में दो बार धोएं।",
        ur: "تیل والی جلد ہے۔ بغیر تیل کی چیزیں استعمال کریں۔",
        bh: "तैलीय स्किन बा। दिन में दू बेर धोईं।"
    }
};

// ===== LOAD SKIN HISTORY =====
function loadSkinHistory() {
    const list = document.getElementById("skinHistoryList");
    if (!list) return;

    fetch('/api/get-consultations/')
        .then(r => r.json())
        .then(data => {
            if (data.consultations && data.consultations.length > 0) {
                const skinConsultations = data.consultations.filter(c => c.consultation_type === 'skin');
                if (skinConsultations.length > 0) {
                    list.innerHTML = '';
                    skinConsultations.forEach((item) => {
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
                                <button class="btn btn-sm btn-danger ms-2" onclick="deleteSkinConsultation(${item.id})" title="Delete">
                                    ✕
                                </button>
                            </div>
                        `;
                        list.appendChild(li);
                    });
                } else {
                    list.innerHTML = '<li class="list-group-item text-muted text-center py-3">No skin consultation history yet</li>';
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

// ===== DELETE SINGLE SKIN CONSULTATION =====
function deleteSkinConsultation(id) {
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
            loadSkinHistory();
        }
    })
    .catch(e => console.error('Delete error:', e));
}

// ===== CLEAR ALL SKIN HISTORY =====
function clearSkinHistory() {
    if (!confirm('Delete ALL skin consultation records? This cannot be undone!')) return;
    
    // Get all skin consultations and delete them
    fetch('/api/get-consultations/')
        .then(r => r.json())
        .then(data => {
            if (data.consultations) {
                const skinIds = data.consultations
                    .filter(c => c.consultation_type === 'skin')
                    .map(c => c.id);
                
                skinIds.forEach(id => {
                    fetch(`/api/delete-consultation/${id}/`, {
                        method: 'DELETE',
                        headers: {
                            'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]')?.value || ''
                        }
                    });
                });
                
                setTimeout(() => loadSkinHistory(), 500);
            }
        });
}

document.addEventListener("DOMContentLoaded", () => {
    // Apply language immediately
    setTimeout(() => {
        applyLanguage();
    }, 50);
    
    loadSkinHistory();
});

// ===== CAMERA FUNCTIONS =====
function startSkinCamera() {
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(stream => {
            skinStream = stream;
            document.getElementById("skinVideo").srcObject = stream;
            document.getElementById("skinStatus").innerText = "📷 Camera Ready";
        })
        .catch(err => {
            alert("Camera permission denied: " + err.message);
            document.getElementById("skinStatus").innerText = "❌ Camera Failed";
        });
}

function captureSkin() {
    const v = document.getElementById("skinVideo");
    const c = document.getElementById("skinCanvas");
    
    if (!v.srcObject) {
        alert("Please open camera first");
        return;
    }
    
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    
    // Get image data
    skinImageData = c.toDataURL("image/jpeg");
    
    // Stop camera
    if (skinStream) skinStream.getTracks().forEach(t => t.stop());
    
    document.getElementById("skinStatus").innerText = "✅ Image Captured";
    
    // Show preview
    const preview = document.getElementById("skinPreview");
    const noImageText = document.getElementById("noImagePreview");
    if (preview) {
        preview.src = skinImageData;
        preview.style.display = "block";
        if (noImageText) noImageText.style.display = "none";
    }
}

// ===== ML ANALYSIS FUNCTION =====
function analyzeSkinImage() {
    if (!skinImageData) {
        alert("Please capture an image first");
        return;
    }
    
    // Simple ML simulation using pixel analysis
    const canvas = document.getElementById("skinCanvas");
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let reddish = 0, brownish = 0, darkish = 0;
    
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        if (r > g + 20 && r > b + 20) reddish++;  // Acne/Irritation
        if (r > 100 && g > 80 && b < 80) brownish++; // Dark spots
        if (r < 100 && g < 100 && b < 100) darkish++; // Dark circles
    }
    
    const total = data.length / 4;
    const redPercent = (reddish / total) * 100;
    const brownPercent = (brownish / total) * 100;
    const darkPercent = (darkish / total) * 100;
    
    // Determine skin issue based on analysis
    if (redPercent > 10) {
        currentSkinKey = "burning";
    } else if (brownPercent > 8) {
        currentSkinKey = "spots";
    } else if (darkPercent > 15) {
        currentSkinKey = "darkcircle";
    } else {
        currentSkinKey = "dull";
    }
    
    const lang = getLang();
    renderSkin(lang);
    currentSkinAdvice = SKIN_ADVICE[currentSkinKey][lang];
    currentSkinConcern = currentSkinKey;
}

// ===== MANUAL ANALYZE =====
function analyzeSkin() {
    currentSkinKey = document.getElementById("skinProblem").value;
    if (!currentSkinKey) {
        alert("Please select a skin problem");
        return;
    }
    const lang = getLang();
    renderSkin(lang);
    currentSkinAdvice = SKIN_ADVICE[currentSkinKey][lang];
    currentSkinConcern = currentSkinKey;
}

// ===== VOICE INPUT WITH QUERY VALIDATION =====
function startSkinMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : lang === "bh" ? "hi-IN" : "en-US";
    
    const statusEl = document.getElementById("skinVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        // Check if query is skin-related
        const skinKeywords = ['acne', 'pimple', 'दाने', 'रूखी', 'rough', 'जलन', 'burn', 'दाग', 'spot', 'सर्कल', 'circle', 'dark', 'काला', 'धब्बा', 'skin', 'स्किन', 'त्वचा', 'scars', 'मुंहासे'];
        const isSkinRelated = skinKeywords.some(keyword => transcript.includes(keyword));
        
        if (!isSkinRelated) {
            if (statusEl) statusEl.innerText = "❌ Sorry, I can only answer skin-related questions.";
            document.getElementById("skinResult").innerHTML = "<span class='text-warning'>Sorry, I can only answer skin-related questions. Please ask about skin care.</span>";
            return;
        }
        
        // Determine skin issue
        if (transcript.includes("acne") || transcript.includes("दाने") || transcript.includes("pimple") || transcript.includes("मुंहासे")) 
            currentSkinKey = "acne";
        else if (transcript.includes("rough") || transcript.includes("रूखी") || transcript.includes("खुरदरा")) 
            currentSkinKey = "rough";
        else if (transcript.includes("burn") || transcript.includes("जलन") || transcript.includes("irritation")) 
            currentSkinKey = "burning";
        else if (transcript.includes("spot") || transcript.includes("दाग") || transcript.includes("धब्बा")) 
            currentSkinKey = "spots";
        else if (transcript.includes("circle") || transcript.includes("सर्कल") || transcript.includes("dark") || transcript.includes("काला")) 
            currentSkinKey = "darkcircle";
        else if (transcript.includes("oily") || transcript.includes("तैलीय") || transcript.includes("तेल")) 
            currentSkinKey = "oily";
        else 
            currentSkinKey = "dull";
        
        renderSkin(lang);
        currentSkinAdvice = SKIN_ADVICE[currentSkinKey][lang];
        currentSkinConcern = currentSkinKey;
        
        // Speak back the advice after a short delay
        setTimeout(() => speakSkin(lang), 500);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

// ===== RENDER RESULT =====
function renderSkin(lang) {
    if (!currentSkinKey) return;
    document.getElementById("skinResult").innerHTML = 
        "<strong>Skin Issue:</strong> " + currentSkinKey + "<br><br>" + 
        SKIN_ADVICE[currentSkinKey][lang];
}

// ===== TEXT-TO-SPEECH =====
function speakSkin(lang) {
    if (!currentSkinKey) return;
    const msg = new SpeechSynthesisUtterance(SKIN_ADVICE[currentSkinKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

// ===== SAVE CONSULTATION TO SERVER =====
function saveSkinConsultation() {
    if (!currentSkinConcern || !currentSkinAdvice) {
        alert("Please complete an analysis first");
        return;
    }
    
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    const lang = getLang();
    
    const data = {
        consultation_type: 'skin',
        concern: currentSkinConcern,
        advice: currentSkinAdvice,
        image_data: skinImageData || '',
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
            loadSkinHistory();
        } else {
            alert('Error: ' + d.message);
        }
    })
    .catch(e => {
        console.error('Save error:', e);
        alert('Error saving consultation');
    });
}
