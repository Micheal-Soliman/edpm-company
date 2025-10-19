# ربط Contact Form بـ Google Sheets

## الخطوات:

### 1. إنشاء Google Sheet جديد
1. افتح [Google Sheets](https://sheets.google.com)
2. أنشئ ملف جديد
3. سمّه "Egyptian Developers - Contact Form"
4. في الصف الأول، أضف العناوين التالية:
   - A1: `Timestamp`
   - B1: `Name`
   - C1: `Email`
   - D1: `Phone`
   - E1: `Message`

### 2. إنشاء Google Apps Script
1. في Google Sheet، اذهب إلى: **Extensions** > **Apps Script**
2. احذف أي كود موجود
3. الصق الكود التالي:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    
    // Append the data to the sheet
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.phone,
      data.message
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ 'result': 'GET request received' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### 3. نشر الـ Script
1. اضغط على زر **Deploy** (أعلى اليمين)
2. اختر **New deployment**
3. اضغط على أيقونة الترس ⚙️ بجانب "Select type"
4. اختر **Web app**
5. املأ البيانات:
   - **Description**: "Contact Form Handler"
   - **Execute as**: Me
   - **Who has access**: Anyone
6. اضغط **Deploy**
7. اضغط **Authorize access**
8. اختر حسابك في Google
9. اضغط **Advanced** ثم **Go to [project name] (unsafe)**
10. اضغط **Allow**

### 4. نسخ الـ URL
1. بعد النشر، ستحصل على **Web app URL**
2. انسخ هذا الرابط (يبدأ بـ `https://script.google.com/...`)

### 5. تحديث الكود في الموقع
1. افتح ملف `app/page.js`
2. ابحث عن السطر:
```javascript
const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
```
3. استبدل `YOUR_GOOGLE_SCRIPT_URL_HERE` بالرابط الذي نسخته
4. مثال:
```javascript
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx.../exec';
```

### 6. اختبار النموذج
1. شغّل الموقع: `npm run dev`
2. املأ النموذج وأرسله
3. تحقق من Google Sheet - يجب أن تظهر البيانات

## ملاحظات مهمة:

### إذا لم تظهر البيانات:
1. تأكد من أن الـ Script منشور بشكل صحيح
2. تأكد من أن "Who has access" مضبوط على "Anyone"
3. تحقق من Console في المتصفح (F12) لرؤية أي أخطاء

### لتحديث الـ Script:
1. عدّل الكود في Apps Script
2. اضغط **Deploy** > **Manage deployments**
3. اضغط على أيقونة القلم ✏️
4. اختر **New version**
5. اضغط **Deploy**

### الأمان:
- الـ Script يقبل طلبات من أي مصدر (mode: 'no-cors')
- يمكنك إضافة validation في الـ Script للتحقق من البيانات
- يمكنك إضافة CAPTCHA لمنع الـ spam

## مثال على البيانات المرسلة:
```json
{
  "name": "محمد أحمد",
  "email": "mohamed@example.com",
  "phone": "+20 123 456 7890",
  "message": "أريد الاستفسار عن مشروع Jaya East",
  "timestamp": "2025-01-20T01:10:00.000Z"
}
```

## دعم إضافي:
- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Web Apps Guide](https://developers.google.com/apps-script/guides/web)
