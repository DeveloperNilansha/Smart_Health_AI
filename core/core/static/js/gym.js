let currentGymKey = null;
let gymLanguage = 'en';
let gymChart = null;

const GYM_SCHEDULE = {
    weight_loss: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        activities: ['Cardio 45min', 'Rest', 'Cardio 45min', 'Rest', 'Cardio 45min', 'Light Walk', 'Rest'],
        colors: ['#FF6B6B', '#E8E8E8', '#FF6B6B', '#E8E8E8', '#FF6B6B', '#FFA07A', '#E8E8E8'],
        diet: { en: 'High Protein Low Carb', hi: 'प्रोटीन ज्यादा, कार्ब कम', ur: 'پروٹین زیادہ', bh: 'प्रोटीन खाओ' },
        meals: { en: ['Breakfast: Egg whites & oatmeal', 'Lunch: Grilled chicken & brown rice', 'Dinner: Fish & vegetables', 'Snacks: Protein shake'], hi: ['नाश्ता: अंडे & दलिया', 'दोपहर: चिकन & चावल', 'रात: मछली & सब्जियां', 'स्नैक्स: प्रोटीन शेक'], ur: ['ناشتہ: انڈے', 'دوپہر: مرغی', 'رات: مچھلی', 'اسنیکس: شیک'], bh: ['नाश्ता: अंडा', 'दोपहर: मुर्गा', 'रात: मछली', 'स्नैक: शेक'] }
    },
    muscle: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        activities: ['Chest Day', 'Back Day', 'Rest', 'Leg Day', 'Shoulder Day', 'Arms', 'Rest'],
        colors: ['#4ECDC4', '#45B7D1', '#E8E8E8', '#96CEB4', '#FFEAA7', '#DDA15E', '#E8E8E8'],
        diet: { en: 'High Protein High Carb', hi: 'प्रोटीन & कार्ब दोनों ज्यादा', ur: 'پروٹین اور کارب', bh: 'प्रोटीन भरपूर' },
        meals: { en: ['Breakfast: Oatmeal with eggs', 'Lunch: Chicken with rice & dal', 'Post-workout: Banana & protein', 'Dinner: Paneer & roti'], hi: ['नाश्ता: दलिया अंडे सहित', 'दोपहर: चिकन दाल रिजॉइस', 'व्यायाम के बाद: केला प्रोटीन', 'रात: पनीर रोटी'], ur: ['ناشتہ: دہیہ انڈے', 'دوپہر: مرغی دال', 'ورزش کے بعد: کیلا', 'رात: پنیر'], bh: ['नाश्ता: दही अंडा', 'दोपहर: मुर्गा दाल', 'बाद में: केला', 'रात: पनीर'] }
    },
    stamina: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        activities: ['Brisk Walk', 'Swimming', 'Jog', 'Rest', 'Run', 'Cycling', 'Light Activity'],
        colors: ['#A8E6CF', '#56AB91', '#38826D', '#E8E8E8', '#FF8C42', '#2E8B9E', '#A9D6E5'],
        diet: { en: 'Balanced with Complex Carbs', hi: 'संतुलित जटिल कार्ब सहित', ur: 'متوازن کاربوہائیڈریٹ', bh: 'संतुलित खाना' },
        meals: { en: ['Breakfast: Whole wheat bread & jam', 'Lunch: Mixed dal & vegetables', 'Snack: Nuts & fruits', 'Dinner: Light dal makhani'], hi: ['नाश्ता: गेहूं की रोटी', 'दोपहर: मिश्रित दाल', 'स्नैक: मेवे फल', 'रात: हल्की दाल'], ur: ['ناشتہ: روٹی', 'دوپہر: دال سبزیاں', 'اسنیک: میوہ', 'رات: دال'], bh: ['नाश्ता: रोटी', 'दोपहर: दाल सब्जी', 'स्नैक: मेवा फल', 'रात: दाल'] }
    },
    tone: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        activities: ['Cardio 30min', 'Strength 45min', 'Rest', 'Cardio 30min', 'Strength 45min', 'Mixed', 'Rest'],
        colors: ['#FF6B6B', '#4ECDC4', '#E8E8E8', '#FF6B6B', '#4ECDC4', '#FFB6C1', '#E8E8E8'],
        diet: { en: 'Balanced Nutrition', hi: 'संतुलित पोषण', ur: 'متوازن غذا', bh: 'संतुलित खाना' },
        meals: { en: ['Breakfast: Cereal with milk', 'Lunch: Grilled vegetables & paneer', 'Snack: Yogurt & berries', 'Dinner: Baked fish'], hi: ['नाश्ता: अनाज दूध', 'दोपहर: ग्रिल्ड सब्जियां पनीर', 'स्नैक: दही बेरीज', 'रात: बेक्ड मछली'], ur: ['ناشتہ: دہیہ دوبارہ', 'دوپہر: پنیر سبزیاں', 'اسنیک: دہی', 'رات: مچھلی'], bh: ['नाश्ता: अनाज दूध', 'दोपहर: पनीर सब्जी', 'स्नैक: दही', 'रात: मछली'] }
    },
    flexibility: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        activities: ['Yoga 60min', 'Stretching', 'Yoga 60min', 'Rest', 'Yoga 60min', 'Meditation', 'Light Yoga'],
        colors: ['#9D84B7', '#C7AED5', '#9D84B7', '#E8E8E8', '#9D84B7', '#E0B0FF', '#D8BFD8'],
        diet: { en: 'Light Vegetarian', hi: 'हल्का शाकाहारी', ur: 'ہلکا سبزی', bh: 'हल्का शाकाहारी' },
        meals: { en: ['Breakfast: Fresh fruits & honey', 'Lunch: Dal & rice', 'Snack: Herbal tea & cookies', 'Dinner: Light soup'], hi: ['नाश्ता: ताजे फल शहद', 'दोपहर: दाल चावल', 'स्नैक: चाय कुकीज', 'रात: हल्का सूप'], ur: ['ناشتہ: تازہ پھل', 'دوپہر: دال چاول', 'اسنیک: چاے', 'رात: سوپ'], bh: ['नाश्ता: ताजा फल', 'दोपहर: दाल चावल', 'स्नैक: चाय', 'रात: सूप'] }
    },
    general: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        activities: ['Exercise 30min', 'Walk 30min', 'Rest', 'Exercise 30min', 'Walk 30min', 'Any Activity', 'Rest'],
        colors: ['#5DADE2', '#85C1E2', '#E8E8E8', '#5DADE2', '#85C1E2', '#AED6F1', '#E8E8E8'],
        diet: { en: 'Balanced Diet', hi: 'संतुलित आहार', ur: 'متوازن غذا', bh: 'संतुलित खाना' },
        meals: { en: ['Breakfast: Oatmeal & banana', 'Lunch: Dal, rice & vegetables', 'Snack: Apple & almonds', 'Dinner: Roti & curry'], hi: ['नाश्ता: दलिया केला', 'दोपहर: दाल चावल सब्जी', 'स्नैक: सेब बादाम', 'रात: रोटी करी'], ur: ['ناشتہ: دہیہ کیلا', 'دوپہر: دال چاول', 'اسنیک: سیب', 'رات: روٹی'], bh: ['नाश्ता: दलिया केला', 'दोपहर: दाल चावल', 'स्नैक: सेब बादाम', 'रात: रोटी'] }
    }
};

const GYM_ADVICE = {
    weight_loss: {
        en: "Weight Loss: 45 min cardio 5x/week (running, cycling). Eat high protein low carb diet. Avoid sugary drinks.",
        hi: "वजन कम करना: सप्ताह में 5 दिन 45 मिनट कार्डियो करें। प्रोटीन अधिक खाएं, शक्कर कम करें।",
        ur: "وزن کم: ہفتے میں 5 دن 45 منٹ کے لیے دوڑیں۔ پروٹین کھائیں، شکر کم کریں۔",
        bh: "वजन कम करो: हफ्ता में 5 दिन दौड़ो। अच्छा खाना खाओ, शक्कर मत खाओ।"
    },
    muscle: {
        en: "Build Muscle: Strength training 3-4x/week (weights). Eat 1.6g protein per kg body weight daily.",
        hi: "मांसपेशी बनाना: सप्ताह में 3-4 दिन वजन उठाएं। प्रतिदिन उच्च प्रोटीन खाएं।",
        ur: "عضلات بنانا: ہفتے میں 3-4 دن وزن اٹھائیں۔ روزانہ پروٹین کھائیں۔",
        bh: "मांसपेशी बनाओ: हफ्ता में 3-4 दिन जिम जाओ। प्रोटीन खाओ।"
    },
    stamina: {
        en: "Increase Stamina: 30 min brisk walk/jog daily. Swimming 2-3x/week. Eat complex carbs and nuts.",
        hi: "सहनशक्ति बढ़ाएं: प्रतिदिन तेज चलें। तैराकी सप्ताह में 2-3 दिन करें। स्वस्थ खाना खाएं।",
        ur: "برداشت بڑھانا: روزانہ تیزی سے چلیں۔ تیراکی کریں۔ صحت مند کھانا کھائیں۔",
        bh: "सहनशक्ति बढ़ाओ: रोज चलो। तैराकी करो। अच्छा खाना खाओ।"
    },
    tone: {
        en: "Toning & Shape: Combine cardio + strength 4x/week. Do squats, lunges, planks. Eat balanced diet.",
        hi: "टोनिंग: कार्डियो और वजन दोनों करें। स्क्वैट्स और प्लैंक्स करें। संतुलित आहार खाएं।",
        ur: "شکل دینا: کارڈیو اور وزن دونوں کریں۔ متوازن کھانا کھائیں۔",
        bh: "आकार देना: दोनों व्यायाम करो। अच्छा खाना खाओ।"
    },
    flexibility: {
        en: "Flexibility & Yoga: 30 min yoga daily. Include stretching and breathing. Eat light vegetarian diet.",
        hi: "लचीलापन: प्रतिदिन 30 मिनट योग करें। स्ट्रेचिंग करें। हल्का शाकाहारी भोजन खाएं।",
        ur: "لچکدار: روزانہ یوگا کریں۔ سبزی کا کھانا کھائیں۔",
        bh: "लचीलापन: रोज योग करो। शाकाहारी खाना खाओ।"
    },
    general: {
        en: "General Health: 20-30 min exercise 5 days/week. Balanced diet with all nutrients. Drink 3-4 liters water daily.",
        hi: "सामान्य स्वास्थ्य: सप्ताह में 5 दिन व्यायाम करें। संतुलित आहार खाएं। रोज 3-4 लीटर पानी पिएं।",
        ur: "عام صحت: ہفتے میں 5 دن ورزش کریں۔ متوازن کھانا کھائیں۔ روزانہ پانی پئیں۔",
        bh: "सामान्य स्वास्थ्य: रोज व्यायाम करो। अच्छा खाना खाओ। पानी खूब पीओ।"
    }
};

// ===== MANUAL ANALYZE =====
function analyzeGymDiet() {
    currentGymKey = document.getElementById("fitness_goal").value;
    if (!currentGymKey) {
        alert("Please select a fitness goal");
        return;
    }
    renderGymDiet("en");
    saveConsultation("gym", currentGymKey, GYM_ADVICE[currentGymKey]["en"]);
}

// ===== VOICE INPUT =====
function startGymDietMic(lang) {
    gymLanguage = lang;
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    
    const statusEl = document.getElementById("gymVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        if (transcript.includes("weight") || transcript.includes("loss") || transcript.includes("वजन"))
            currentGymKey = "weight_loss";
        else if (transcript.includes("muscle") || transcript.includes("build") || transcript.includes("मांसपेशी"))
            currentGymKey = "muscle";
        else if (transcript.includes("stamina") || transcript.includes("running") || transcript.includes("सहनशक्ति"))
            currentGymKey = "stamina";
        else if (transcript.includes("tone") || transcript.includes("shape") || transcript.includes("आकार"))
            currentGymKey = "tone";
        else if (transcript.includes("yoga") || transcript.includes("flexibility") || transcript.includes("लचीला"))
            currentGymKey = "flexibility";
        else
            currentGymKey = "general";
        
        renderGymDiet(lang);
        setTimeout(() => speakGymDiet(lang), 500);
        saveConsultation("gym", currentGymKey, GYM_ADVICE[currentGymKey][lang]);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

// ===== RENDER WITH PIE CHART & PER-DAY ANALYSIS =====
function renderGymDiet(lang) {
    if (!currentGymKey) return;
    
    const schedule = GYM_SCHEDULE[currentGymKey];
    const advice = GYM_ADVICE[currentGymKey][lang];
    
    document.getElementById("gymResult").innerHTML =
        "<strong>Goal:</strong> " + currentGymKey.toUpperCase() + "<br><br>" +
        "<strong>Your Plan:</strong><br>" +
        advice + "<br><br>" +
        "<strong>Diet Type:</strong> " + schedule.diet[lang];
    
    // Create Pie Chart
    createGymPieChart(schedule);
    
    // Create Per-Day Analysis
    createPerDayAnalysis(schedule, lang);
}

// ===== PIE CHART CREATION =====
function createGymPieChart(schedule) {
    const canvas = document.getElementById('gymPieChart');
    if (!canvas) return;
    
    // Count activity types
    const activityCount = {};
    schedule.activities.forEach(activity => {
        const type = activity.split(' ')[0];
        activityCount[type] = (activityCount[type] || 0) + 1;
    });
    
    const labels = Object.keys(activityCount);
    const data = Object.values(activityCount);
    const colors = ['#FF6B6B', '#4ECDC4', '#95E1D3', '#FFB6C1', '#FFD700', '#87CEEB', '#E8E8E8'];
    
    if (gymChart) gymChart.destroy();
    
    const ctx = canvas.getContext('2d');
    gymChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

// ===== PER-DAY ANALYSIS =====
function createPerDayAnalysis(schedule, lang) {
    const analysiEl = document.getElementById('perDayAnalysis');
    if (!analysiEl) return;
    
    let html = '<table class="table table-sm mb-3"><thead><tr><th>Day</th><th>Activity</th></tr></thead><tbody>';
    
    schedule.days.forEach((day, idx) => {
        html += `<tr style="background-color: ${schedule.colors[idx]}80"><td><strong>${day}</strong></td><td>${schedule.activities[idx]}</td></tr>`;
    });
    
    html += '</tbody></table>';
    html += '<hr><h6>📍 Daily Meal Plan</h6>';
    
    schedule.meals[lang].forEach(meal => {
        html += `<p class="mb-2">✓ ${meal}</p>`;
    });
    
    analysiEl.innerHTML = html;
}

// ===== TEXT-TO-SPEECH =====
function speakGymDiet(lang) {
    if (!currentGymKey) return;
    const msg = new SpeechSynthesisUtterance(GYM_ADVICE[currentGymKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.85;
    speechSynthesis.speak(msg);
}

// ===== SAVE CONSULTATION =====
function saveConsultation(type, concern, advice) {
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    
    const data = {
        consultation_type: type,
        concern: concern,
        advice: advice,
        language: gymLanguage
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