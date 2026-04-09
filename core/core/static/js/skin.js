let skinStream = null;
let currentSkinKey = null;
let skinImageData = null;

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
    if (preview) {
        preview.src = skinImageData;
        preview.style.display = "block";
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
    
    renderSkin("en");
    saveConsultation("skin", currentSkinKey, SKIN_ADVICE[currentSkinKey]["en"]);
}

// ===== MANUAL ANALYZE =====
function analyzeSkin() {
    currentSkinKey = document.getElementById("skinProblem").value;
    if (!currentSkinKey) {
        alert("Please select a skin problem");
        return;
    }
    renderSkin("en");
    saveConsultation("skin", currentSkinKey, SKIN_ADVICE[currentSkinKey]["en"]);
}

// ===== VOICE INPUT WITH RESPONSE =====
function startSkinMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    
    const statusEl = document.getElementById("skinVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (transcript.includes("acne") || transcript.includes("दाने") || transcript.includes("pimple")) 
            currentSkinKey = "acne";
        else if (transcript.includes("rough") || transcript.includes("रूखी")) 
            currentSkinKey = "rough";
        else if (transcript.includes("burn") || transcript.includes("जलन")) 
            currentSkinKey = "burning";
        else if (transcript.includes("spot") || transcript.includes("दाग")) 
            currentSkinKey = "spots";
        else if (transcript.includes("circle") || transcript.includes("सर्कल")) 
            currentSkinKey = "darkcircle";
        else if (transcript.includes("oily")) 
            currentSkinKey = "oily";
        else 
            currentSkinKey = "dull";
        
        renderSkin(lang);
        
        // Speak back the advice after a short delay
        setTimeout(() => speakSkin(lang), 500);
        
        // Save consultation
        saveConsultation("skin", currentSkinKey, SKIN_ADVICE[currentSkinKey][lang]);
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
function saveConsultation(type, concern, advice) {
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    
    const data = {
        consultation_type: type,
        concern: concern,
        advice: advice,
        image_data: skinImageData || '',
        language: 'en'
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
        console.log('Consultation saved:', d);
    })
    .catch(e => console.error('Save error:', e));
}
