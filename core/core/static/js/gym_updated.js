let currentGymKey = null;
let currentGymAdvice = null;
let currentGymConcern = null;

const GYM_ADVICE = {
    weightloss: {
        en: "Weight Loss Plan: Follow a calorie-deficit diet, do cardio 5 days/week, eat high-protein, and avoid sugar.",
        hi: "वजन घटाने के लिए: कम कैलोरी खाना खाएं, सप्ताह में 5 दिन दौड़ें।",
        ur: "وزن کم کریں: کم کیلوری کھانا کھائیں، ہفتے میں 5 دن دوڑیں۔",
        bh: "वजन घटाईं: कम कैलोरी खाना खाईं, दौड़ीं।"
    },
    musclegain: {
        en: "Muscle Gain Plan: Lift weights 4-5 times/week, eat high-protein (1.6-2.2g per kg), and get 8 hours sleep.",
        hi: "मांसपेशी बढ़ने के लिए: सप्ताह में 4 दिन वजन उठाएं, ज्यादा प्रोटीन खाएं।",
        ur: "پٹھے بڑھانے کے لیے: ہفتے میں 4 دن وزن اٹھائیں۔",
        bh: "मांसपेशी बढ़ईं: हफ्ता में 4 दिन कसरत करीं, ज्यादा प्रोटीन खाईं।"
    },
    fitness: {
        en: "General Fitness: Mix cardio, strength training, and flexibility work. Exercise 4-5 days/week for 30-45 minutes.",
        hi: "सामान्य फिटनेस के लिए: मिश्रित व्यायाम करें, सप्ताह में 4-5 दिन।",
        ur: "عام فٹنس کے لیے: مختلف قسم کی ورزش کریں۔",
        bh: "सामान्य फिटनेस: मिश्रित कसरत करीं हफ्ता में 4-5 दिन।"
    },
    strength: {
        en: "Strength Training: Lift heavy weights 3-4 times/week, focus on compound movements, eat high-protein diet.",
        hi: "शक्ति प्रशिक्षण: सप्ताह में 3-4 दिन भारी वजन उठाएं।",
        ur: "طاقت کی ورزش: ہفتے میں 3-4 دن بھاری وزن اٹھائیں۔",
        bh: "शक्ति कसरत: हफ्ता में 3-4 दिन भारी वजन उठईं।"
    },
    endurance: {
        en: "Endurance Training: Run or cycle 4-5 times/week, gradually increase distance, stay hydrated.",
        hi: "सहनशक्ति प्रशिक्षण: सप्ताह में 4-5 दिन दौड़ें, धीरे-धीरे दूरी बढ़ाएं।",
        ur: "برداشت کی ورزش: ہفتے میں 4-5 دن دوڑیں۔",
        bh: "सहनशक्ति कसरत: हफ्ता में 4-5 दिन दौड़ीं।"
    }
};

const DIET_TIPS = {
    en: "\n\nGeneral Diet Tips:\n- Drink 3-4 liters of water daily\n- Eat more vegetables and fruits\n- Avoid processed and fried food\n- Sleep 7-8 hours daily",
    hi: "\n\nआहार सुझाव:\n- रोजाना 3-4 लीटर पानी पिएं\n- सब्जियां और फल खाएं\n- तला हुआ खाना न खाएं",
    ur: "\n\nغذا کے اہم نکات:\n- روز 3-4 لیٹر پانی پئیں\n- سبزیاں اور پھل کھائیں",
    bh: "\n\nखाना के सुझाव:\n- रोज 3-4 लीटर पानी पीईं\n- सब्जी आ फल खाईं"
};

document.addEventListener("DOMContentLoaded", () => {
    loadModuleHistory('gym');
});

function analyzeGym() {
    currentGymKey = document.getElementById("gymGoal").value;
    if (!currentGymKey) {
        alert("Please select a fitness goal");
        return;
    }
    const lang = getLang();
    renderGym(lang);
    currentGymAdvice = GYM_ADVICE[currentGymKey][lang] + (DIET_TIPS[lang] || DIET_TIPS['en']);
    currentGymConcern = currentGymKey;
}

function startGymMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : lang === "bh" ? "hi-IN" : "en-US";
    
    const statusEl = document.getElementById("gymVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (!validateVoiceQuery(transcript, 'gym')) {
            if (statusEl) statusEl.innerText = "❌ Sorry, I can only answer fitness-related questions.";
            document.getElementById("gymResult").innerHTML = "<span class='text-warning'>Sorry, I can only answer fitness and diet-related questions. Please ask about your fitness goals.</span>";
            return;
        }
        
        if (transcript.includes("weight") || transcript.includes("वजन") || transcript.includes("کم")) 
            currentGymKey = "weightloss";
        else if (transcript.includes("muscle") || transcript.includes("मांसपेशी") || transcript.includes("پٹھے")) 
            currentGymKey = "musclegain";
        else if (transcript.includes("strength") || transcript.includes("ताकत") || transcript.includes("طاقت")) 
            currentGymKey = "strength";
        else if (transcript.includes("endurance") || transcript.includes("दौड़") || transcript.includes("دوڑ")) 
            currentGymKey = "endurance";
        else 
            currentGymKey = "fitness";
        
        renderGym(lang);
        currentGymAdvice = GYM_ADVICE[currentGymKey][lang] + (DIET_TIPS[lang] || DIET_TIPS['en']);
        currentGymConcern = currentGymKey;
        
        setTimeout(() => speakGym(lang), 500);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

function renderGym(lang) {
    if (!currentGymKey) return;
    document.getElementById("gymResult").innerHTML = 
        "<strong>Fitness Goal:</strong> " + currentGymKey + "<br><br>" + 
        GYM_ADVICE[currentGymKey][lang] + 
        "<br><small class='text-info'>💡 " + (DIET_TIPS[lang] || DIET_TIPS['en']).replace(/\n/g, '<br>') + "</small>";
}

function speakGym(lang) {
    if (!currentGymKey) return;
    const msg = new SpeechSynthesisUtterance(GYM_ADVICE[currentGymKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

function saveGymConsultation() {
    if (!currentGymConcern || !currentGymAdvice) {
        alert("Please complete a plan first");
        return;
    }
    
    saveModuleConsultation('gym', currentGymConcern, currentGymAdvice, '');
}

function clearGymHistory() {
    clearModuleHistory('gym');
}
