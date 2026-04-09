let currentPeriodKey = null;
let periodLanguage = 'en';

const PERIOD_ADVICE = {
    pain: {
        en: "Menstrual pain is common. Take warm compress, mild exercise, and pain relief if needed. Stay hydrated.",
        hi: "मासिक दर्द सामान्य है। गर्म सेंक लगाएं, हल्का व्यायाम करें और पानी खूब पिएं।",
        ur: "حیض کے دوران درد عام ہے۔ گرم سیڑھی لگائیں اور کافی پانی پئیں۔",
        bh: "मासिक दर्द सामान्य बा। गर्म कपड़ा लगाईं आ पानी खूब पीईं।"
    },
    heavy: {
        en: "Heavy bleeding may indicate hormonal issues. Consult a gynecologist. Increase iron intake with green vegetables.",
        hi: "अत्यधिक रक्तस्राव हार्मोनल समस्या हो सकता है। डॉक्टर से मिलें और लोहे युक्त भोजन करें।",
        ur: "بہت زیادہ خون بہنا ہارمون کی وجہ سے ہو سکتا ہے۔ ڈاکٹر سے ملیں۔",
        bh: "खूब रक्त बहना हार्मोन से हो सकेला। डॉक्टर देखवईं।"
    },
    irregular: {
        en: "Irregular cycles can be due to stress or hormones. Track your cycles. Consult doctor if persists.",
        hi: "अनियमित चक्र तनाव या हार्मोन के कारण हो सकता है। चक्र को ट्रैक करें।",
        ur: "غیر منطقی سائیکل تناؤ کی وجہ سے ہو سکتا ہے۔ اپنا سائیکل ریکارڈ کریں۔",
        bh: "अनियमित चक्र टेंशन से हो सकेला। ट्रैक करीं।"
    },
    pms: {
        en: "PMS symptoms are normal. Get enough sleep, exercise, eat balanced diet and manage stress.",
        hi: "PMS लक्षण सामान्य हैं। पर्याप्त नींद लें, व्यायाम करें और संतुलित आहार खाएं।",
        ur: "PMS کی علامات عام ہیں۔ پوری نیند لیں اور متوازن غذا کھائیں۔",
        bh: "PMS के लक्षण सामान्य बा। अच्छा खाना खाईं आ नींद पूरा करीं।"
    },
    mood: {
        en: "Mood swings during periods are due to hormonal changes. Practice relaxation, meditation, or yoga.",
        hi: "मासिक धर्म के दौरान मानसिकता परिवर्तन हार्मोनल है। योग और ध्यान करें।",
        ur: "ماہواری کے دوران موڈ میں تبدیلی ہارمونل ہے۔ یوگا کریں۔",
        bh: "मासिक में मन के बदलाव हार्मोन से बा। योग करीं।"
    },
    fatigue: {
        en: "Fatigue during periods is common due to blood loss. Rest, eat iron-rich food and stay hydrated.",
        hi: "रक्त हानि के कारण थकान आम है। आराम करें, आयरन युक्त भोजन खाएं।",
        ur: "خون کی کमی سے کمزوری آتی ہے۔ لوہے والا کھانا کھائیں۔",
        bh: "खून की कमी से कमजोरी आवे ला। आयरन वाला खाना खाईं।"
    }
};

// ===== MANUAL ANALYZE =====
function analyzePeriod() {
    currentPeriodKey = document.getElementById("periodProblem").value;
    if (!currentPeriodKey) {
        alert("Please select a concern");
        return;
    }
    renderPeriod("en");
    saveConsultation("period", currentPeriodKey, PERIOD_ADVICE[currentPeriodKey]["en"]);
}

// ===== VOICE INPUT =====
function startPeriodMic(lang) {
    periodLanguage = lang;
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    
    const statusEl = document.getElementById("periodVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (transcript.includes("pain") || transcript.includes("दर्द") || transcript.includes("cramp"))
            currentPeriodKey = "pain";
        else if (transcript.includes("heavy") || transcript.includes("खून") || transcript.includes("زیادہ"))
            currentPeriodKey = "heavy";
        else if (transcript.includes("irregular") || transcript.includes("अनियमित"))
            currentPeriodKey = "irregular";
        else if (transcript.includes("pms"))
            currentPeriodKey = "pms";
        else if (transcript.includes("mood") || transcript.includes("मन"))
            currentPeriodKey = "mood";
        else if (transcript.includes("tired") || transcript.includes("थकान") || transcript.includes("کمزور"))
            currentPeriodKey = "fatigue";
        else
            currentPeriodKey = "pain";
        
        renderPeriod(lang);
        setTimeout(() => speakPeriod(lang), 500);
        saveConsultation("period", currentPeriodKey, PERIOD_ADVICE[currentPeriodKey][lang]);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

// ===== RENDER =====
function renderPeriod(lang) {
    if (!currentPeriodKey) return;
    document.getElementById("periodResult").innerHTML =
        "<strong>Concern:</strong> " + currentPeriodKey + "<br><br>" +
        PERIOD_ADVICE[currentPeriodKey][lang];
}

// ===== TEXT-TO-SPEECH =====
function speakPeriod(lang) {
    if (!currentPeriodKey) return;
    const msg = new SpeechSynthesisUtterance(PERIOD_ADVICE[currentPeriodKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

// ===== SAVE CONSULTATION =====
function saveConsultation(type, concern, advice) {
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    
    const data = {
        consultation_type: type,
        concern: concern,
        advice: advice,
        language: periodLanguage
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
    .then(d => console.log('Saved:', d))
    .catch(e => console.error('Error:', e));
}
// Apply language on page load
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => applyLanguage(), 50);
    setTimeout(() => applyLanguage(), 150);
});