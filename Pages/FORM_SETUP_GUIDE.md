# MAAC Lead Form - Setup Guide

## 📋 Form Data Collection कैसे करें?

आपके पास **3 options** हैं form data collect करने के लिए:

---

## ✅ Option 1: Google Sheets (सबसे आसान - Recommended)

### Steps (Google Sheets)

1. **Google Sheets में नई sheet बनाएं:**
   - Google Drive खोलें
   - New → Google Sheets
   - Sheet का नाम रखें: "MAAC Leads"

2. **Column Headers add करें (Row 1 में):**

   ```text
   Name | Email | Phone | Course | Center | Timestamp | Page Name | Page URL
   ```

3. **Google Apps Script बनाएं:**
   - Sheet में: Extensions → Apps Script
   - नीचे दिया गया code paste करें:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Add row to sheet
    sheet.appendRow([
      data.name,
      data.email,
      data.phone,
      data.course,
      data.center,
      data.timestamp,
      data.pageName,
      data.pageUrl
    ]);
    
    // Send email notification (optional)
    MailApp.sendEmail({
      to: "your-email@example.com",
      subject: "New Lead from MAAC Website",
      body: `
        New enquiry received:
        
        Name: ${data.name}
        Email: ${data.email}
        Phone: ${data.phone}
        Course: ${data.course}
        Center: ${data.center}
        Page: ${data.pageName}
      `
    });
    
    return ContentService.createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(error) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

1. **Deploy करें:**
   - Click: Deploy → New deployment
   - Type: Web app
   - Execute as: Me
   - Who has access: Anyone
   - Click "Deploy"
   - Copy the **Web app URL**

2. **load-form.js में URL add करें:**
   - File खोलें: `Pages/load-form.js`
   - Line ~265 पर जाएं
   - Replace करें:

   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_COPIED_URL_HERE';
   ```

   - Uncomment करें Google Sheets वाला section (lines ~268-278)

---

## ✅ Option 2: EmailJS (Email के through)

### Steps (EmailJS)

1. **EmailJS Account बनाएं:**
   - Visit: <https://www.emailjs.com/>
   - Sign up करें (Free plan available)

2. **Email Service connect करें:**
   - Dashboard → Email Services
   - Add Email Service (Gmail recommended)
   - Authorize करें

3. **Email Template बनाएं:**
   - Dashboard → Email Templates
   - Create New Template
   - Template में variables add करें:

   ```text
   Name: {{name}}
   Email: {{email}}
   Phone: {{phone}}
   Course: {{course}}
   Center: {{center}}
   ```

4. **Credentials copy करें:**
   - Service ID
   - Template ID
   - Public Key

5. **load-form.js में add करें:**
   - Lines ~285-295 में credentials paste करें
   - Uncomment करें EmailJS section

6. **EmailJS SDK add करें:**
   - अपने HTML pages में `<head>` section में add करें:

   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```

---

## ✅ Option 3: Custom Backend API

अगर आपके पास अपना backend है (Node.js, PHP, Python, etc.):

### Example: Node.js + Express

```javascript
// server.js
const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/submit-lead', (req, res) => {
  const leadData = req.body;
  
  // Save to database
  // Send email
  // Or any other processing
  
  console.log('New lead:', leadData);
  
  res.json({ success: true, message: 'Lead received' });
});

app.listen(3000);
```

### load-form.js में

- Lines ~300-310 में API endpoint update करें
- Uncomment करें Custom Backend section

---

## 🔍 Testing

### अभी के लिए (Testing Mode)

- Form submit करें
- Browser console खोलें (F12)
- "Form Data to Submit:" देखें
- सभी data console में print होगा

### Production के लिए

1. ऊपर दिए गए options में से एक choose करें
2. Setup complete करें
3. Testing mode वाला code comment out करें

---

## 📊 Data जो Collect होगा

हर form submission में यह data save होगा:

- ✅ Name
- ✅ Email
- ✅ Phone Number
- ✅ Course Interest
- ✅ Nearest Center
- ✅ Timestamp (कब submit किया)
- ✅ Page Name (कौन से page से)
- ✅ Page URL (exact URL)

---

## 🎯 Recommended Setup

**Beginners के लिए:** Google Sheets (Option 1)

- सबसे आसान
- No coding required
- Free
- Instant notifications via email

**Professional Setup के लिए:** Custom Backend (Option 3)

- Full control
- Database integration
- Advanced features

---

## 📞 Support

अगर कोई problem हो तो:

1. Browser console check करें (F12)
2. Error messages देखें
3. Setup steps फिर से verify करें

---

## 🚀 Next Steps

1. अपना preferred option choose करें
2. Setup complete करें
3. Test submission करें
4. Production में deploy करें

Good luck! 🎉
