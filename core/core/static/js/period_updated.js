let currentPeriodKey = null;
let currentPeriodAdvice = null;
let currentPeriodConcern = null;

const PERIOD_ADVICE = {
    pain: {
        en: "Menstrual pain is common. Use heating pad, drink warm water, do light exercise. Take pain relief if needed.",
        hi: "मासिक दर्द सामान्य है। गर्म तकिया लगाएं और हल्का व्यायाम करें।",
        ur: "ماہواری کا درد عام ہے۔ گرم تکیہ لگائیں۔",
        bh: "महीना दर्द सामान्य बा। गर्म चीज लगाईं।"
    },
    irregular: {
        en: "Irregular periods may be due to stress, weight changes, or hormones. Track your cycle and consult a doctor.",
        hi: "अनियमित पीरियड तनाव के कारण हो सकता है। अपने चक्र को ट्रैक करें।",
        ur: "غیر منطقی ماہواری تناؤ کی وجہ سے ہو سکتی ہے۔",
        bh: "अनियमित महीना तनाव से हो सकता बा।"
    },
    heavy: {
        en: "Heavy bleeding may indicate hormonal imbalance. Use sanitary products, rest, and consult a doctor.",
        hi: "भारी रक्तस्राव हार्मोनल असंतुलन का संकेत हो सकता है।",
        ur: "بھاری خون بہاؤ ہارمونل عدم توازن کی علامت ہو سکتا ہے۔",
        bh: "भारी खून बहना हार्मोन की समस्या से हो सकता बा।"
    },
    pms: {
        en: "PMS symptoms are normal. Eat calcium-rich food, exercise, and manage stress.",
        hi: "पीएमएस के लक्षण सामान्य हैं। कैल्शियम युक्त खाना खाएं।",
        ur: "پی ایم ایس کی علامات عام ہیں۔ کیلشیم والا کھانا کھائیں۔",
        bh: "पीएमएस सामान्य बा। दूध आ कैल्शियम खाईं।"
    },
    mood: {
        en: "Mood swings during periods are hormonal. Get enough sleep, exercise, and practice relaxation.",
        hi: "पीरियड के दौरान मूड स्विंग्स हार्मोनल होते हैं। पर्याप्त नींद लें।",
        ur: "ماہواری کے دوران موڈ میں تبدیلی عام ہے۔ اچھی نیند لیں۔",
        bh: "पीरियड के समय मुड का बदलना सामान्य बा।"
    },
    fatigue: {
        en: "Period fatigue is due to blood loss and hormonal changes. Eat iron-rich food and rest.",
        hi: "पीरियड थकान खून की कमी के कारण होती है। आयरन युक्त खाना खाएं।",
        ur: "ماہواری کی تھکاوٹ خون کی کمی سے ہوتی ہے۔",
        bh: "पीरियड थकान खून की कमी से होता बा। आयरन खाईं।"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    loadModuleHistory('period');
});

function analyzePeriod() {
    currentPeriodKey = document.getElementById("periodProblem").value;
    if (!currentPeriodKey) {
        alert("Please select a problem");
        return;
    }
    const lang = getLang();
    renderPeriod(lang);
    currentPeriodAdvice = PERIOD_ADVICE[currentPeriodKey][lang];
    currentPeriodConcern = currentPeriodKey;
}

function startPeriodMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : lang === "bh" ? "hi-IN" : "en-US";
    
    const statusEl = document.getElementById("periodVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (!validateVoiceQuery(transcript, 'period')) {
            if (statusEl) statusEl.innerText = "❌ Sorry, I can only answer period-related questions.";
            document.getElementById("periodResult").innerHTML = "<span class='text-warning'>Sorry, I can only answer period-related questions. Please ask about period care.</span>";
            return;
        }
        
        if (transcript.includes("pain") || transcript.includes("दर्द") || transcript.includes("درد")) 
            currentPeriodKey = "pain";
        else if (transcript.includes("irregular") || transcript.includes("अनियमित") || transcript.includes("غیر منطقی")) 
            currentPeriodKey = "irregular";
        else if (transcript.includes("heavy") || transcript.includes("भारी") || transcript.includes("بھاری")) 
            currentPeriodKey = "heavy";
        else if (transcript.includes("pms") || transcript.includes("mood") || transcript.includes("مود")) 
            currentPeriodKey = "pms";
        else if (transcript.includes("fatigue") || transcript.includes("थकान") || transcript.includes("تھکاوٹ")) 
            currentPeriodKey = "fatigue";
        else 
            currentPeriodKey = "pain";
        
        renderPeriod(lang);
        currentPeriodAdvice = PERIOD_ADVICE[currentPeriodKey][lang];
        currentPeriodConcern = currentPeriodKey;
        
        setTimeout(() => speakPeriod(lang), 500);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

function renderPeriod(lang) {
    if (!currentPeriodKey) return;
    document.getElementById("periodResult").innerHTML = 
        "<strong>Concern:</strong> " + currentPeriodKey + "<br><br>" + 
        PERIOD_ADVICE[currentPeriodKey][lang];
}

function speakPeriod(lang) {
    if (!currentPeriodKey) return;
    const msg = new SpeechSynthesisUtterance(PERIOD_ADVICE[currentPeriodKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

function savePeriodConsultation() {
    if (!currentPeriodConcern || !currentPeriodAdvice) {
        alert("Please complete an analysis first");
        return;
    }
    
    saveModuleConsultation('period', currentPeriodConcern, currentPeriodAdvice, '');
}

function clearPeriodHistory() {
    clearModuleHistory('period');
}
