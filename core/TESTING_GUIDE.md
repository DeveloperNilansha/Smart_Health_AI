# SmartHealth AI - Complete Testing Guide

## FIXES APPLIED

### 1. ✅ Language Translation System (FIXED)
**Problem:** Dropdown not translating content to selected language
**Root Cause:** Functions not globally accessible (`window.` scope missing)

**Solution Applied:**
- Changed `function setLanguage()` → `window.setLanguage = function()`
- Changed `function applyLanguage()` → `window.applyLanguage = function()`
- Changed `function getLang()` → `window.getLang = function()`
- Added console logging for debugging
- Verified lang.js loads FIRST (before dropdown usage)

**Files Modified:**
- `core/static/js/lang.js` - Complete rewrite with window. scope
- `core/templates/base.html` - Added user data attributes

### 2. ✅ User Context Data
**Problem:** JavaScript couldn't access user info
**Solution:** Added to base.html body tag:
```html
<body data-user-name="{{ name }}" data-user-gender="{{ gender }}" data-user-age="{{ age }}">
```

## TESTING CHECKLIST

### Test 1: Language Translation Works
```
Steps:
1. Open dashboard
2. Click language dropdown
3. Select "Hindi" (हिंदी)
4. Expected: All text with [data-key] should change to Hindi
5. Check browser console for logs starting with "🌐 Lang.js:"
```

**What to see in Console:**
```
🌐 Lang.js: User selected hi
✅ Lang.js: Applied 'hi' to 25 elements
```

### Test 2: All Languages Switch Correctly
```
Languages to test:
- English (en) - Default
- Hindi (hi) - Devanagari script
- Urdu (ur) - Right-to-left script
- Bhojpuri (bh) - Regional Indian language

Steps: Repeat Test 1 for each language
Expected: All text translates immediately
```

### Test 3: Gender-Based Filtering Works
```
User 1 (Female):
- Should see: Skin, Hair, Period, PCOD, Gym, Doctor modules
- Period & PCOD only for females

User 2 (Male):
- Should see: Skin, Hair, Gym, Doctor modules
- Period & PCOD should be HIDDEN
```

### Test 4: Dashboard Displays Correctly
```
Expected to see:
1. Welcome section with user name, age, gender
2. All module cards with proper colors (NOT bright gradients)
3. Profile card on right with user details
4. Health History section below profile
```

### Test 5: History Loading
```
Steps:
1. Go to any module (e.g., Skin)
2. Submit a consultation
3. Go back to dashboard
4. Check "Health History" section
5. Your consultation should appear with:
   - Consultation type (e.g., "SKIN")
   - Date/time
   - Status (Pending/Improving/Same/Worsening)
   - Delete button
```

**If History doesn't show:**
- Check browser console for API errors
- Verify database has records: Run `python manage.py shell`
- Check: `from mainapp.models import UserConsultation; UserConsultation.objects.all()`

### Test 6: Module Pages Display Correctly
```
Test these pages and verify:
1. /skin/ - Skin Care module
2. /hair/ - Hair Care module  
3. /period-care/ - Period Care (Female only)
4. /pcod-care/ - PCOD Care (Female only)
5. /gym-diet/ - Gym & Diet module
6. /virtual-doctor/ - Virtual Doctor module

Expected:
- Page loads without errors
- Language dropdown works
- Tab navigation functional (Manual/Camera/Voice/History tabs)
- Module-specific content visible
```

### Test 7: Console No Errors
```
Open browser Developer Tools (F12)
Go to Console tab
Expected: Only informational logs, NO red error messages

Should see:
✅ 🎉 Lang.js: DOMContentLoaded - Initializing language system
✅ ✅ Lang.js: Applied 'en' to X elements
✅ No "Uncaught TypeError" or "404" errors
```

## DEBUGGING COMMANDS

### Check Translation in Console
```javascript
// Test language system
setLanguage('hi')  // Change to Hindi
applyLanguage()    // Manually apply
getLang()          // Get current language
```

### Check Element Data Attributes
```javascript
// See all translatable elements
document.querySelectorAll('[data-key]').forEach(el => {
  console.log(el.dataset.key, '=', el.innerText)
})
```

### Check localStorage
```javascript
localStorage.getItem('lang')  // Should return 'en', 'hi', 'ur', or 'bh'
localStorage.setItem('lang', 'hi')  // Set to Hindi
localStorage.clear()  // Reset all
```

### Check User Data
```javascript
// From base.html attributes
document.body.dataset.userName
document.body.dataset.userGender  
document.body.dataset.userAge
```

## QUICK VERIFICATION (3 minutes)

1. **Start server:** `python manage.py runserver`
2. **Navigate:** http://localhost:8000/
3. **Login/Create User**
4. **Go to Dashboard**
5. **Select Hindi from dropdown**
6. **Verify text changes to Hindi in console:** `✅ Lang.js: Applied 'hi' to X elements`

If everything works: ✅ System is operational
If not: Check console errors above

## Color Scheme (Corrected from bright to subtle)

- Skin: #f5f7fa (Light gray)
- Hair: #fef5f5 (Light pink)
- Period: #fef0f7 (Soft pink)
- PCOD: #fffaf0 (Light orange)
- Gym: #f0f9ff (Light blue)
- Doctor: #f0fdf4 (Light green)
- Profile: #fffbeb (Light yellow)
- History: #f9fafb (Light gray)

All buttons use appropriate accent colors, NOT bright neons.

## KNOWN LIMITATIONS

1. History shows only for logged-in user's name
2. Gender filtering happens server-side (Period/PCOD templates)
3. Language choice stored in localStorage (browser-specific)
4. Voice/Camera features require browser permissions

## SUPPORT

If issues persist:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Check Django console for errors
3. Verify database has data: `python test_system.py`
4. Check network tab in DevTools for failed API calls
