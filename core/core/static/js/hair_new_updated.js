let hairStream = null;
let currentHairKey = null;
let hairImageData = null;
let currentHairAdvice = null;
let currentHairConcern = null;

const HAIR_ADVICE = {
    hairfall: {
        en: "Hair fall detected. Oil your hair twice a week and reduce stress.",
        hi: "बाल झड़ रहे हैं। सप्ताह में दो बार तेल लगाएं।",
        ur: "بال جھڑ رہے ہیں۔ ہفتے میں دو بار تیل لگائیں۔",
        bh: "बाल झड़त बा। हफ्ता में दू बेर तेल लगाईं।"
    },
    dandruff: {
        en: "Dandruff detected. Use anti-dandruff shampoo regularly.",
        hi: "डैंड्रफ है। एंटी डैंड्रफ शैम्पू इस्तेमाल करें।",
        ur: "ڈینڈرف ہے۔ اینٹی ڈینڈرف شیمپو استعمال کریں۔",
        bh: "डैंड्रफ बा। एंटी डैंड्रफ शैम्पू इस्तेमाल करीं।"
    },
    rough: {
        en: "Rough hair detected. Use conditioner and oil regularly.",
        hi: "बाल खुरदरे हैं। कंडीशनर और तेल का उपयोग करें।",
        ur: "بال کھردرے ہیں۔ کنڈیشنر استعمال کریں۔",
        bh: "बाल खुरदरा बा। कंडीशनर लगाईं।"
    },
    dry: {
        en: "Dry hair detected. Apply oil and avoid heat styling.",
        hi: "बाल रूखे हैं। तेल लगाएं और हीट से बचें।",
        ur: "بال خشک ہیں۔ تیل لگائیں۔",
        bh: "बाल रूखा बा। तेल लगाईं।"
    },
    frizzy: {
        en: "Frizzy hair detected. Use serum and deep conditioning.",
        hi: "बाल फ्रिज़ी हैं। सीरम और डीप कंडीशनिंग करें।",
        ur: "بال الجھے ہوئے ہیں۔ سیرم استعمال کریں۔",
        bh: "बाल उलझल बा। सीरम लगाईं।"
    },
    thinning: {
        en: "Hair thinning detected. Use volumizing products and supplements.",
        hi: "बाल पतले हो रहे हैं। वॉल्यूमाइजिंग प्रोडक्ट्स लगाएं।",
        ur: "بال پتلے ہو رہے ہیں۔ والومائزنگ پروڈکٹس استعمال کریں۔",
        bh: "बाल पतला हो त बा। प्रोडक्ट लगाईं।"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    loadModuleHistory('hair');
});

// ===== CAMERA FUNCTIONS =====
function startHairCamera() {
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(stream => {
            hairStream = stream;
            document.getElementById("hairVideo").srcObject = stream;
            document.getElementById("hairStatus").innerText = "📷 Camera Ready";
        })
        .catch(err => {
            alert("Camera permission denied: " + err.message);
            document.getElementById("hairStatus").innerText = "❌ Camera Failed";
        });
}

function captureHair() {
    const v = document.getElementById("hairVideo");
    const c = document.getElementById("hairCanvas");
    
    if (!v.srcObject) {
        alert("Please open camera first");
        return;
    }
    
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    
    hairImageData = c.toDataURL("image/jpeg");
    
    if (hairStream) hairStream.getTracks().forEach(t => t.stop());
    
    document.getElementById("hairStatus").innerText = "✅ Image Captured";
    
    const preview = document.getElementById("hairPreview");
    const noImageText = document.getElementById("noImagePreview");
    if (preview) {
        preview.src = hairImageData;
        preview.style.display = "block";
        if (noImageText) noImageText.style.display = "none";
    }
}

function analyzeHairImage() {
    if (!hairImageData) {
        alert("Please capture an image first");
        return;
    }
    
    const canvas = document.getElementById("hairCanvas");
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let darkPixels = 0, brownPixels = 0;
    
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        if (r < 100 && g < 100 && b < 100) darkPixels++;
        if (r > 120 && g > 90 && b < 80) brownPixels++;
    }
    
    const total = data.length / 4;
    const darkPercent = (darkPixels / total) * 100;
    const brownPercent = (brownPixels / total) * 100;
    
    if (darkPercent > 20) {
        currentHairKey = "dandruff";
    } else if (brownPercent > 10) {
        currentHairKey = "dry";
    } else {
        currentHairKey = "hairfall";
    }
    
    const lang = getLang();
    renderHair(lang);
    currentHairAdvice = HAIR_ADVICE[currentHairKey][lang];
    currentHairConcern = currentHairKey;
}

function analyzeHair() {
    currentHairKey = document.getElementById("hairProblem").value;
    if (!currentHairKey) {
        alert("Please select a hair problem");
        return;
    }
    const lang = getLang();
    renderHair(lang);
    currentHairAdvice = HAIR_ADVICE[currentHairKey][lang];
    currentHairConcern = currentHairKey;
}

function startHairMic(lang) {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "ur" ? "ur-PK" : lang === "bh" ? "hi-IN" : "en-US";
    
    const statusEl = document.getElementById("hairVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";
    
    recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase();
        if (statusEl) statusEl.innerText = "✅ Heard: " + transcript;
        
        // Validate if query is hair-related
        if (!validateVoiceQuery(transcript, 'hair')) {
            if (statusEl) statusEl.innerText = "❌ Sorry, I can only answer hair-related questions.";
            document.getElementById("hairResult").innerHTML = "<span class='text-warning'>Sorry, I can only answer hair-related questions. Please ask about hair care.</span>";
            return;
        }
        
        if (transcript.includes("fall") || transcript.includes("झड़") || transcript.includes("گراننا")) 
            currentHairKey = "hairfall";
        else if (transcript.includes("dandruff") || transcript.includes("रूसी") || transcript.includes("خشکی")) 
            currentHairKey = "dandruff";
        else if (transcript.includes("dry") || transcript.includes("सूखा") || transcript.includes("خشک")) 
            currentHairKey = "dry";
        else if (transcript.includes("rough") || transcript.includes("खुरदरा")) 
            currentHairKey = "rough";
        else if (transcript.includes("frizz") || transcript.includes("उलझा") || transcript.includes("الجھا")) 
            currentHairKey = "frizzy";
        else if (transcript.includes("thin") || transcript.includes("पतला") || transcript.includes("پتلا")) 
            currentHairKey = "thinning";
        else 
            currentHairKey = "hairfall";
        
        renderHair(lang);
        currentHairAdvice = HAIR_ADVICE[currentHairKey][lang];
        currentHairConcern = currentHairKey;
        
        setTimeout(() => speakHair(lang), 500);
    };
    
    recognition.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };
    
    recognition.start();
}

function renderHair(lang) {
    if (!currentHairKey) return;
    document.getElementById("hairResult").innerHTML = 
        "<strong>Hair Issue:</strong> " + currentHairKey + "<br><br>" + 
        HAIR_ADVICE[currentHairKey][lang];
}

function speakHair(lang) {
    if (!currentHairKey) return;
    const msg = new SpeechSynthesisUtterance(HAIR_ADVICE[currentHairKey][lang]);
    msg.lang = lang === "hi" || lang === "bh" ? "hi-IN" : lang === "ur" ? "ur-PK" : "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

function saveHairConsultation() {
    if (!currentHairConcern || !currentHairAdvice) {
        alert("Please complete an analysis first");
        return;
    }
    
    saveModuleConsultation('hair', currentHairConcern, currentHairAdvice, hairImageData);
}

function clearHairHistory() {
    clearModuleHistory('hair');
}
