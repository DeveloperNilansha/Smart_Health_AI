let hairStream = null;
let currentHairKey = null;
let hairImageData = null;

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

/* ===== CAMERA ===== */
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
    if (preview) {
        preview.src = hairImageData;
        preview.style.display = "block";
    }
}

/* ===== ML ANALYSIS ===== */
function analyzeHairImage() {
    if (!hairImageData) {
        alert("Please capture an image first");
        return;
    }
    
    const canvas = document.getElementById("hairCanvas");
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let whitish = 0, greyish = 0, oily = 0;
    
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        const avg = (r + g + b) / 3;
        
        if (Math.abs(r - g) < 10 && Math.abs(g - b) < 10 && avg > 150) whitish++; // Dandruff
        if (r > 100 && r === g && g === b && r < 150) greyish++; // Hair thinning
        if (r > g + 30 && r > b + 20) oily++; // Oily scalp
    }
    
    const total = data.length / 4;
    const whitePercent = (whitish / total) * 100;
    const greyPercent = (greyish / total) * 100;
    const oilyPercent = (oily / total) * 100;
    
    if (whitePercent > 8) {
        currentHairKey = "dandruff";
    } else if (greyPercent > 10) {
        currentHairKey = "thinning";
    } else if (oilyPercent > 12) {
        currentHairKey = "frizzy";
    } else {
        currentHairKey = "dry";
    }
    
    renderHair("en");
    saveConsultation("hair", currentHairKey, HAIR_ADVICE[currentHairKey]["en"]);
}

/* ===== MANUAL ANALYZE ===== */
function analyzeHair() {
    currentHairKey =
        document.getElementById("hairProblem").value ||
        document.getElementById("hairType").value;

    if (!currentHairKey) {
        alert("Please select a hair problem");
        return;
    }

    renderHair("en");
    saveConsultation("hair", currentHairKey, HAIR_ADVICE[currentHairKey]["en"]);
}

/* ===== VOICE INPUT WITH RESPONSE ===== */
function startHairMic(lang) {
    const rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    rec.lang =
        lang === "hi" ? "hi-IN" :
        lang === "ur" ? "ur-PK" :
        lang === "bh" ? "hi-IN" :
        "en-US";

    const statusEl = document.getElementById("hairVoiceStatus");
    if (statusEl) statusEl.innerText = "🎤 Listening...";

    rec.onresult = (e) => {
        const t = e.results[0][0].transcript.toLowerCase();

        if (t.includes("fall") || t.includes("झड़") || t.includes("گر"))
            currentHairKey = "hairfall";
        else if (t.includes("dandruff") || t.includes("डैंड्रफ") || t.includes("خشکی"))
            currentHairKey = "dandruff";
        else if (t.includes("dry") || t.includes("रूखे"))
            currentHairKey = "dry";
        else if (t.includes("rough") || t.includes("खुरदरे"))
            currentHairKey = "rough";
        else if (t.includes("thin") || t.includes("पतला"))
            currentHairKey = "thinning";
        else
            currentHairKey = "frizzy";

        if (statusEl) statusEl.innerText = "✅ Heard: " + t;

        renderHair(lang);
        
        // Speak back the advice
        setTimeout(() => speakHair(lang), 500);
        
        saveConsultation("hair", currentHairKey, HAIR_ADVICE[currentHairKey][lang]);
    };

    rec.onerror = (e) => {
        if (statusEl) statusEl.innerText = "❌ Error: " + e.error;
    };

    rec.start();
}

/* ===== RENDER ===== */
function renderHair(lang) {
    if (!currentHairKey) return;
    document.getElementById("hairResult").innerHTML =
        "<strong>Hair Issue:</strong> " + currentHairKey + "<br><br>" +
        HAIR_ADVICE[currentHairKey][lang];
}

/* ===== TEXT-TO-SPEECH ===== */
function speakHair(lang) {
    if (!currentHairKey) return;
    const msg = new SpeechSynthesisUtterance(HAIR_ADVICE[currentHairKey][lang]);
    msg.lang =
        lang === "hi" || lang === "bh" ? "hi-IN" :
        lang === "ur" ? "ur-PK" :
        "en-US";
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

/* ===== SAVE CONSULTATION ===== */
function saveConsultation(type, concern, advice) {
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
    
    const data = {
        consultation_type: type,
        concern: concern,
        advice: advice,
        image_data: hairImageData || '',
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
    .then(d => console.log('Consultation saved:', d))
    .catch(e => console.error('Save error:', e));
}
// Apply language on page load
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => applyLanguage(), 50);
    setTimeout(() => applyLanguage(), 150);
});