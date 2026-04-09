let currentDoctorKey = null;
let currentDoctorAdvice = null;
let currentDoctorConcern = null;

const DOCTOR_ADVICE = {
    fever: {
        en: "You have fever. Rest, drink water, and monitor temperature. If it persists beyond 3 days, consult a doctor.",
        hi: "आपको बुखार है। आराम करें, पानी पिएं और तापमान देखें।",
        ur: "آپ کو بخار ہے۔ آرام کریں اور پانی پئیں۔",
        bh: "तोहार बुखार बा। आराम करीं।"
    },
    cough: {
        en: "Cough detected. Drink warm water, honey, and rest. Use cough syrup if needed.",
        hi: "खांसी है। गर्म पानी और शहद लें।",
        ur: "کھانسی ہے۔ گرم پانی لیں۔",
        bh: "खांसी बा। गर्म पानी पीईं।"
    },
    headache: {
        en: "Headache. Rest in quiet dark room and stay hydrated. Take pain relief if needed.",
        hi: "सिरदर्द है। शांत जगह में आराम करें।",
        ur: "سردرد ہے۔ پرسرار جگہ میں آرام کریں۔",
        bh: "सिरदर्द बा। आराम करीं।"
    },
    stomachache: {
        en: "Stomach pain. Avoid spicy and fatty food. Drink warm ginger tea and rest.",
        hi: "पेट दर्द है। मसालेदार खाना न खाएं।",
        ur: "پیٹ میں درد ہے۔ مسالے والا کھانا نہ کھائیں۔",
        bh: "पेट दर्द बा। तीख़ा खाना मत खाईं।"
    },
    cold: {
        en: "Common cold. Use saline nasal drops, drink warm liquids, and take vitamin C.",
        hi: "जुकाम है। नमक के पानी की बूंदें डालें।",
        ur: "سردی ہے۔ نمک کے پانی کی بوندیں ڈالیں۔",
        bh: "सर्दी बा। नमक पानी डालीं।"
    },
    tiredness: {
        en: "Exhaustion/Fatigue. Get adequate sleep (7-8 hours), eat healthy food, and exercise regularly.",
        hi: "थकान है। पर्याप्त नींद लें।",
        ur: "تھکاوٹ ہے۔ اچھی نیند لیں۔",
        bh: "थकान बा। पूरी नींद सोईं।"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    loadModuleHistory('doctor');
});

function analyzeDoctor() {
    const symptoms = document.getElementById("symptoms").value;
    if (!symptoms) {
        alert("Please describe your symptoms");
        return;
    }
    
    const symptomsLower = symptoms.toLowerCase();
    
    if (symptomsLower.includes("fever") || symptomsLower.includes("बुखार")) 
        currentDoctorKey = "fever";
    else if (symptomsLower.includes("cough") || symptomsLower.includes("खांसी")) 
        currentDoctorKey = "cough";
    else if (symptomsLower.includes("head") || symptomsLower.includes("सिर")) 
        currentDoctorKey = "headache";
    else if (symptomsLower.includes("stomach") || symptomsLower.includes("पेट")) 
        currentDoctorKey = "stomachache";
    else if (symptomsLower.includes("cold") || symptomsLower.includes("सर्दी")) 
        currentDoctorKey = "cold";
    else if (symptomsLower.includes("tired") || symptomsLower.includes("थकान")) 
        currentDoctorKey = "tiredness";
    else 
        currentDoctorKey = "fever";
    
    const lang = getLang();
    renderDoctor(lang);
    currentDoctorAdvice = DOCTOR_ADVICE[currentDoctorKey][lang];
    currentDoctorConcern = symptoms;
}

function startDoctorMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : lang === "bh" ? "hi-IN" : "en-US";
    
    const statusEl = document.getElementById("doctorVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (!validateVoiceQuery(transcript, 'doctor')) {
            if (statusEl) statusEl.innerText = "❌ Sorry, I can only answer doctor-related questions.";
            document.getElementById("doctorResult").innerHTML = "<span class='text-warning'>Sorry, I can only answer health-related questions. Please ask about your symptoms.</span>";
            return;
        }
        
        document.getElementById("symptoms").value = transcript;
        analyzeDoctor();
        
        setTimeout(() => speakDoctor(lang), 500);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

function renderDoctor(lang) {
    if (!currentDoctorKey) return;
    document.getElementById("doctorResult").innerHTML = 
        "<strong>Symptom:</strong> " + currentDoctorKey + "<br><br>" + 
        DOCTOR_ADVICE[currentDoctorKey][lang] + "<br><br><small class='text-danger'>⚠️ For serious symptoms, please consult a medical professional.</small>";
}

function speakDoctor(lang) {
    if (!currentDoctorKey) return;
    const msg = new SpeechSynthesisUtterance(DOCTOR_ADVICE[currentDoctorKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

function saveDoctorConsultation() {
    if (!currentDoctorConcern || !currentDoctorAdvice) {
        alert("Please complete an analysis first");
        return;
    }
    
    saveModuleConsultation('doctor', currentDoctorConcern, currentDoctorAdvice, '');
}

function clearDoctorHistory() {
    clearModuleHistory('doctor');
}
