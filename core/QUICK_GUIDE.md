# 🎯 FaceRecognizer App - Quick Reference Guide

## 🚀 Getting Started

### Start Server
```bash
cd c:\Users\Asus\OneDrive\Desktop\facercognizer\core
python manage.py runserver
```

### Access App
```
http://127.0.0.1:8000/
```

---

## 📋 User Journey

### Step 1: Create Profile
```
http://127.0.0.1:8000/ 
    ↓
Click "Create Your Profile"
    ↓
Fill Form:
  • Name: (Your name)
  • Gender: Male/Female
  • Age: 18-65 (numeric) ← NEW!
  • Age Group: 1-18 / 19-30 / 30-50 / 50+
    ↓
Click "Continue"
    ↓
Dashboard
```

### Step 2: Dashboard
```
Welcome, [Your Name]
Age: 25 | Gender: Female

[🧴 Skin Care] [💇 Hair Care] [🩺 Period Care]
[🔬 PCOD Care] [💪 Gym & Diet] [👨‍⚕️ Virtual Doctor]

Choose any module
```

---

## 🧴 Skin Care Module

### Option 1: Manual Selection
```
1. Choose Skin Type: Oily / Dry / Normal / Sensitive
2. Choose Problem:
   - Acne / Pimples
   - Rough Skin
   - Burning / Irritation
   - Dark Spots
   - Dark Circles
   - Dull Skin
3. Click "📊 Analyze"
4. Get Advice
5. Click "🔊 Listen [Language]"
```

### Option 2: Camera + AI
```
1. Click "📷 Open Camera"
   ↓ Camera starts
2. Click "📸 Capture Photo"
   ↓ Photo captured
3. Click "🧠 AI Analysis"
   ↓ System analyzes pixels:
     - Red tint? → Acne detected
     - Dark areas? → Dark circles detected
     - Brown spots? → Spots detected
4. Get Advice
5. Listen 🔊
```

### Option 3: Voice - "Tell Your Concern"
```
1. Select Language:
   [🎤 English] [🎤 हिंदी] [🎤 اردو] [🎤 भोजपुरी]
2. Click "🎤 Speak (Language)"
   ↓ App starts listening
3. Say your concern:
   - English: "I have acne"
   - Hindi: "मुझे दाने हैं"
   - Urdu: "مجھے مہاسے ہیں"
4. App detects problem
5. Shows advice
6. 🔊 AUTO-SPEAKS REPLY ← NEW!
```

---

## 💇 Hair Care Module

### Similar to Skin, but for Hair

**Manual Options:**
- Hair Type: Straight / Curly / Wavy / Frizzy
- Hair Problem:
  - Hair Fall
  - Dandruff
  - Dry Hair
  - Rough Hair
  - Frizzy Hair
  - Hair Thinning

**Camera Analysis:** Detects above 6 issues

**Voice Input:** Same as skin - auto-reply in selected language

---

## 👨‍⚕️ Virtual Doctor

### NEW - Multi-Language Support

```
1. Select Language:
   [🇬🇧 English] [🇮🇳 हिंदी] [🇵🇰 اردو] [🇮🇳 भोजपुरी]
2. Describe Symptoms:
   - Type OR Speak
3. Click "💊 Get Advice"
4. Doctor Responds in Selected Language
5. 🔊 Listen in Selected Language
```

### Symptoms Detected:
- Fever / बुखार / بخار
- Cold / सर्दी / زکام  
- Headache / सिर दर्द / سر درد
- Stomach Pain / पेट दर्द / پیٹ درد
- Acne / मुंहासे / مہاسے
- Sleep Issues / नींद / نیند
- Cough / खांसी / کھانسی
- Nausea / जी मिचलाना / متلی

---

## 💾 Data Stored

### When You Save Consultation:
```
Database Record Created:
├── Your Info
│   ├── Name
│   ├── Gender
│   └── Age
├── Consultation
│   ├── Type (skin/hair/doctor)
│   ├── Concern (what you reported)
│   ├── Advice (given by AI)
│   └── Language (en/hi/ur/bh)
├── Photo (if captured)
└── Timestamp ✅
    ├── Date: 2026-01-23
    └── Time: 22:45:30
```

---

## 📊 View Your Data

### Django Admin Panel
```
URL: http://127.0.0.1:8000/admin/

Login:
Username: admin
Password: (default or created)

Navigate: 
Mainapp → User Consultations

View All Entries:
┌─────────────────────────────────────┐
│ User    │ Type  │ Concern │ Date    │
├─────────────────────────────────────┤
│ Priya   │ skin  │ acne    │ Jan 23  │
│ Priya   │ hair  │ dandruff│ Jan 23  │
│ Priya   │ doctor│ fever   │ Jan 23  │
└─────────────────────────────────────┘

Click any entry to view full details:
- Advice given
- Language used
- Image data (if any)
- Exact timestamp
```

---

## 🔊 Voice Features

### Input (Speech to Text)
```
App starts listening 🎤
User speaks in their language
App converts to text
App detects problem
```

### Output (Text to Speech)
```
App generates response
🔊 Auto-plays audio in:
  - English (en-US)
  - Hindi (hi-IN)
  - Urdu (ur-PK)
  - Bhojpuri (hi-IN)
```

---

## 🐛 Troubleshooting

### Camera Not Working
```
Error: "Camera permission denied"

Solution:
1. Click camera icon
2. Browser asks for permission
3. Click "Allow" in browser popup
4. Try again
```

### Microphone Not Working
```
Error: "Microphone not available"

Solution:
1. Check browser settings
2. Allow microphone permission
3. Check system microphone
4. Restart browser
```

### Voice Not Speaking
```
No sound when clicking Listen

Solution:
1. Check speaker volume
2. Check browser volume
3. Unmute browser tab
4. Refresh page
```

### Age Not Showing on Dashboard
```
Shows blank instead of age

Solution:
1. Go back to user info
2. Fill numeric age (18-65)
3. Proceed to dashboard
4. Age should show now
```

---

## 📱 Mobile vs Desktop

### Desktop (Recommended)
✅ Webcam available
✅ Larger screen
✅ Better for typing
✅ All features work

### Mobile
⚠️ Camera limited
⚠️ Voice better
⚠️ Some features reduced
✅ Responsive design

---

## 🌍 Language Guide

### How to Get Reply in Your Language

**Example: Want Hindi Reply**

1. Open Skin / Hair / Doctor module
2. Click "🎤 हिंदी" OR Select "हिंदी"
3. Speak in Hindi or English
4. App responds in **हिंदी** ✅

**Example: Want Bhojpuri Reply**

1. Click "🎤 भोजपुरी" in Skin
2. Speak concern (any language)
3. App replies in **भोजपुरी** ✅

---

## 📈 Features At A Glance

| Feature | Skin | Hair | Doctor |
|---------|------|------|--------|
| Manual Select | ✅ | ✅ | ✅ |
| Camera | ✅ | ✅ | ❌ |
| AI Analysis | ✅ | ✅ | ❌ |
| Voice Input | ✅ | ✅ | ✅ |
| Voice Output | ✅ | ✅ | ✅ |
| Languages | 4 | 4 | 4 |
| Save Data | ✅ | ✅ | ✅ |
| Timestamps | ✅ | ✅ | ✅ |

---

## ✅ Quick Checklist

After Implementation:
- [x] Age field in user form
- [x] Age displays on dashboard
- [x] Camera works on skin & hair
- [x] Voice input with auto-reply
- [x] 4 languages available
- [x] Hindi speaks back
- [x] Data saves to database
- [x] Timestamps recorded
- [x] Admin panel works
- [x] All tests pass

---

## 🎯 Tips & Tricks

1. **Better Camera Photos**
   - Use good lighting
   - Hold camera still
   - Get close to face/hair

2. **Voice Works Better**
   - Speak clearly
   - One issue at a time
   - Use natural language

3. **Language Tips**
   - Select language FIRST
   - App listens in that language
   - Reply in that language

4. **Check History**
   - Use Django admin
   - See all consultations
   - View dates & times
   - Export data if needed

---

## 🔗 Useful Links

- **App Home**: http://127.0.0.1:8000/
- **Admin Panel**: http://127.0.0.1:8000/admin/
- **Django Docs**: https://docs.djangoproject.com/
- **Bootstrap**: https://getbootstrap.com/

---

## 📞 Support Commands

```bash
# Check Django setup
python manage.py check

# Run tests
python test_features.py

# Start server
python manage.py runserver

# Create admin user
python manage.py createsuperuser

# View database
python manage.py shell
```

---

**Last Updated**: January 23, 2026  
**Version**: 1.0 - Production Ready  
**Status**: ✅ All Features Working
