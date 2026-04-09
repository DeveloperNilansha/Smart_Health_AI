let currentPcodKey = null;
let currentPcodAdvice = null;
let currentPcodConcern = null;

const PCOD_ADVICE = {
    irregular: {
        en: "Irregular periods with PCOD require hormonal management. Take prescribed medicines and maintain lifestyle.",
        hi: "पीसीओडी के कारण अनियमित पीरियड हैं। दवाएं लें और स्वस्थ रहें।",
        ur: "پی سی او ڈی کی وجہ سے غیر منطقی ماہواری ہے۔",
        bh: "पीसीओडी से अनियमित महीना होत बा। दवा लीं।"
    },
    weight: {
        en: "PCOD causes weight gain. Follow low-carb diet, exercise 4-5 times weekly, and manage stress.",
        hi: "पीसीओडी से वजन बढ़ता है। कम कार्ब डाइट लें और व्यायाम करें।",
        ur: "پی سی او ڈی سے وزن بڑھتا ہے۔ کم کاربوہائیڈریٹ کھائیں۔",
        bh: "पीसीओडी से वजन बढ़त बा। व्यायाम करीं।"
    },
    hair: {
        en: "Excessive hair growth (hirsutism) with PCOD is hormonal. Medical treatment and regular dermatologist visits help.",
        hi: "अत्यधिक बाल उगना पीसीओडी का संकेत है। चिकित्सा सहायता लें।",
        ur: "بہت زیادہ بال اگنا پی سی او ڈی کی علامت ہے۔",
        bh: "बहुत बाल उगना पीसीओडी का संकेत बा। डॉक्टर से मिलीं।"
    },
    acne: {
        en: "PCOD-related acne is hormonal. Use prescribed medicines, maintain hygiene, and avoid oily products.",
        hi: "पीसीओडी से मुंहासे होते हैं। दवाएं लें और चेहरा साफ रखें।",
        ur: "پی سی او ڈی سے مہاسے ہوتے ہیں۔ صفائی رکھیں۔",
        bh: "पीसीओडी से दाना होत बा। चेहरा साफ रखीं।"
    },
    fertility: {
        en: "PCOD may affect fertility. Consult an endocrinologist for hormone management and fertility options.",
        hi: "पीसीओडी प्रजनन को प्रभावित कर सकता है। डॉक्टर से परामर्श लें।",
        ur: "پی سی او ڈی حمل میں رکاوٹ ڈال سکتا ہے۔ ڈاکٹر سے ملیں۔",
        bh: "पीसीओडी से बच्चा प्राप्ति मुश्किल हो सकता बा। डॉक्टर से मिलीं।"
    },
    mood: {
        en: "PCOD causes mood swings due to hormonal imbalance. Take prescribed medicines and practice stress relief.",
        hi: "पीसीओडी से मूड स्विंग्स होते हैं। दवाएं लें और तनाव कम करें।",
        ur: "پی سی او ڈی سے موڈ میں تبدیلی ہوتی ہے۔",
        bh: "पीसीओडी से मुड में बदलाव होत बा। दवा लीं।"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    loadModuleHistory('pcod');
});

function analyzePcod() {
    currentPcodKey = document.getElementById("pcodProblem").value;
    if (!currentPcodKey) {
        alert("Please select a problem");
        return;
    }
    const lang = getLang();
    renderPcod(lang);
    currentPcodAdvice = PCOD_ADVICE[currentPcodKey][lang];
    currentPcodConcern = currentPcodKey;
}

function startPcodMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : lang === "bh" ? "hi-IN" : "en-US";
    
    const statusEl = document.getElementById("pcodVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (!validateVoiceQuery(transcript, 'pcod')) {
            if (statusEl) statusEl.innerText = "❌ Sorry, I can only answer PCOD-related questions.";
            document.getElementById("pcodResult").innerHTML = "<span class='text-warning'>Sorry, I can only answer PCOD-related questions. Please ask about PCOD care.</span>";
            return;
        }
        
        if (transcript.includes("irregular") || transcript.includes("अनियमित")) 
            currentPcodKey = "irregular";
        else if (transcript.includes("weight") || transcript.includes("वजन")) 
            currentPcodKey = "weight";
        else if (transcript.includes("hair") || transcript.includes("बाल")) 
            currentPcodKey = "hair";
        else if (transcript.includes("acne") || transcript.includes("दाना")) 
            currentPcodKey = "acne";
        else if (transcript.includes("fertility") || transcript.includes("प्रजनन")) 
            currentPcodKey = "fertility";
        else if (transcript.includes("mood") || transcript.includes("मूड")) 
            currentPcodKey = "mood";
        else 
            currentPcodKey = "irregular";
        
        renderPcod(lang);
        currentPcodAdvice = PCOD_ADVICE[currentPcodKey][lang];
        currentPcodConcern = currentPcodKey;
        
        setTimeout(() => speakPcod(lang), 500);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

function renderPcod(lang) {
    if (!currentPcodKey) return;
    document.getElementById("pcodResult").innerHTML = 
        "<strong>Concern:</strong> " + currentPcodKey + "<br><br>" + 
        PCOD_ADVICE[currentPcodKey][lang];
}

function speakPcod(lang) {
    if (!currentPcodKey) return;
    const msg = new SpeechSynthesisUtterance(PCOD_ADVICE[currentPcodKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

function savePcodConsultation() {
    if (!currentPcodConcern || !currentPcodAdvice) {
        alert("Please complete an analysis first");
        return;
    }
    
    saveModuleConsultation('pcod', currentPcodConcern, currentPcodAdvice, '');
}

function clearPcodHistory() {
    clearModuleHistory('pcod');
}
