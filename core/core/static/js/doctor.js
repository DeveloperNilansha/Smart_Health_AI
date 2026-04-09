let currentProblem = null;
let userLanguage = 'en';
let recognitionActive = false;

const SYMPTOMS = {
    fever: {
        en: "You may have fever. Take rest, drink fluids and monitor temperature. Consult doctor if persists.",
        hi: "आपको बुखार हो सकता है। आराम करें, पानी पिएं और तापमान पर नज़र रखें। अगर ठीक न हो तो डॉक्टर से मिलें।",
        ur: "آپ کو بخار ہو سکتا ہے۔ آرام کریں، پانی پئیں۔ اگر ٹھیک نہ ہو تو ڈاکٹر سے ملیں۔",
        bh: "तोहके बुखार हो सकेला। आराम करीं आ खूब पानी पीईं। डॉक्टर देखवईं।"
    },
    cold: {
        en: "Cold detected. Stay warm, drink warm fluids and rest well.",
        hi: "सर्दी लग रही है। गर्म रहें, गर्म तरल लें और अच्छी नींद लें।",
        ur: "زکام ہے۔ گرم رہیں، گرم مشروبات پئیں۔",
        bh: "जुकाम लागल बा। गरम रहीं आ आराम करीं।"
    },
    headache: {
        en: "Headache may be due to stress or dehydration. Rest and drink water.",
        hi: "सिर दर्द तनाव या निर्जलीकरण से हो सकता है। आराम करें और पानी पिएं।",
        ur: "سر درد تناؤ کی وجہ سے ہو سکتا ہے۔ آرام کریں۔",
        bh: "सर दर्द टेंशन से हो सकेला। आराम करीं।"
    },
    stomach: {
        en: "Stomach pain may be due to digestion issues. Eat light food and stay hydrated.",
        hi: "पेट दर्द पाचन की समस्या हो सकती है। हल्का भोजन करें।",
        ur: "پیٹ درد ہاضمے کی وجہ سے ہو سکتا ہے۔ ہلکی غذا کھائیں۔",
        bh: "पेट दर्द पाचन से हो सकेला। हलका खाना खाईं।"
    },
    acne: {
        en: "Acne may be hormonal. Keep your face clean and avoid oily food.",
        hi: "मुंहासे हार्मोनल हो सकते हैं। चेहरा साफ रखें।",
        ur: "مہاسے ہارمونز کی وجہ سے ہو سکتے ہیں۔ چہرہ صاف رکھیں۔",
        bh: "दाना हार्मोन से हो सकेला। चेहरा साफ रखीं।"
    },
    sleep: {
        en: "Sleep issues may be due to stress. Avoid screens before bed and relax.",
        hi: "नींद न आना चिंता की वजह से हो सकता है। सोने से पहले स्क्रीन से बचें।",
        ur: "نیند نہ آنا بے چینی کی وجہ سے ہو سکتا ہے۔ بستر سے پہلے سکرین سے بچیں۔",
        bh: "नींद न आना चिंता से हो सकेला। सोने से पहले फोन छोड़ीं।"
    },
    cough: {
        en: "Cough detected. Stay hydrated, avoid cold foods and use honey.",
        hi: "खांसी है। पानी पिएं, ठंडा खाना न खाएं।",
        ur: "کھانسی ہے۔ پانی پئیں، ٹھنڈا کھانا نہ کھائیں۔",
        bh: "खांसी बा। पानी पीईं, ठंडा न खाईं।"
    },
    nausea: {
        en: "Nausea detected. Eat small meals and sip ginger tea.",
        hi: "जी मिचला रहा है। छोटे भोजन करें और अदरक की चाय लें।",
        ur: "متلی آ رہی ہے۔ چھوٹے کھانے لیں۔",
        bh: "जी घबराइल बा। छोटा खाना खाईं।"
    },
    general: {
        en: "Please consult a doctor for proper diagnosis and treatment.",
        hi: "कृपया सही जांच के लिए डॉक्टर से मिलें।",
        ur: "براہ کرم ڈاکٹر سے رجوع کریں۔",
        bh: "डॉक्टर से मिल लीं।"
    }
};

function detectProblem(text) {
    text = text.toLowerCase();

    if (text.includes("fever") || text.includes("bukhar") || text.includes("بخار") || text.includes("ताप"))
        return "fever";
    if (text.includes("cold") || text.includes("sardi") || text.includes("زکام") || text.includes("जुकाम"))
        return "cold";
    if (text.includes("headache") || text.includes("sir dard") || text.includes("سر درد") || text.includes("सर दर्द"))
        return "headache";
    if (text.includes("stomach") || text.includes("pet dard") || text.includes("پیٹ") || text.includes("पेट"))
        return "stomach";
    if (text.includes("acne") || text.includes("pimple") || text.includes("मुंहासे") || text.includes("دانا"))
        return "acne";
    if (text.includes("sleep") || text.includes("neend") || text.includes("نیند") || text.includes("नींद"))
        return "sleep";
    if (text.includes("cough") || text.includes("khasi") || text.includes("کھانسی") || text.includes("खांसी"))
        return "cough";
    if (text.includes("nausea") || text.includes("ulti") || text.includes("غثیان") || text.includes("जी मिचलाना"))
        return "nausea";

    return "general";
}

// ===== VOICE RECOGNITION WITH RESPONSE =====
function startVoice() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = userLanguage === "hi" ? "hi-IN" : userLanguage === "ur" ? "ur-PK" : "en-US";
    
    const textArea = document.getElementById("symptoms");
    const statusEl = document.getElementById("voiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    recognitionActive = true;

    recognition.onresult = (e) => {
        let transcript = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
            transcript += e.results[i][0].transcript;
        }
        
        textArea.value = transcript;
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        // Auto-analyze after voice input
        setTimeout(() => getAdvice(), 500);
    };

    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };

    recognition.onend = () => {
        recognitionActive = false;
    };

    recognition.start();
}

// ===== SET LANGUAGE =====
function setLanguage(lang) {
    userLanguage = lang;
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const display = document.getElementById("langDisplay");
    const langNames = { en: "English", hi: "हिंदी", ur: "اردو", bh: "भोजपुरी" };
    if (display) display.innerText = "Language: " + langNames[lang];
}

// ===== GET ADVICE =====
function getAdvice() {
    const text = document.getElementById("symptoms").value.trim();
    
    if (!text) {
        alert("Please describe your symptoms");
        return;
    }
    
    currentProblem = detectProblem(text);
    const advice = SYMPTOMS[currentProblem][userLanguage];
    
    // Display advice
    const adviceEl = document.getElementById("advice");
    adviceEl.innerHTML = "<strong>Diagnosis:</strong> " + currentProblem + "<br><br>" + advice;
    adviceEl.className = "mt-3 fw-semibold alert alert-info";
    
    // Auto-speak advice
    setTimeout(() => speakAdvice(userLanguage), 500);
    
    // Save consultation with timestamp
    saveConsultation("doctor", currentProblem, advice);
}

// ===== TEXT-TO-SPEECH =====
function speakAdvice(lang = null) {
    if (!currentProblem) return;
    
    const language = lang || userLanguage;
    const msg = new SpeechSynthesisUtterance(SYMPTOMS[currentProblem][language]);
    msg.lang = language === "hi" || language === "bh" ? "hi-IN" : language === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.85;
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    // Speak the message
    speechSynthesis.speak(msg);
}

// ===== SAVE CONSULTATION TO SERVER =====
function saveConsultation(type, concern, advice) {
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    const symptoms = document.getElementById("symptoms").value;
    
    const data = {
        consultation_type: type,
        concern: concern,
        advice: advice,
        language: userLanguage,
        symptoms: symptoms,
        timestamp: new Date().toISOString()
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
        const alertEl = document.getElementById("saveAlert");
        if (alertEl) alertEl.innerText = "✅ Saved at " + new Date().toLocaleTimeString();
    })
    .catch(e => console.error('Save error:', e));
}

// Apply language on page load
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => applyLanguage(), 50);
    setTimeout(() => applyLanguage(), 150);
});

// ===== CLEAR CONSULTATION =====
function clearConsultation() {
    document.getElementById("symptoms").value = '';
    document.getElementById("advice").innerHTML = '';
    currentProblem = null;
    speechSynthesis.cancel();
}
