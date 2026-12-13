# ماژول چاپ و صادرات فاکتور
# Invoice Print/Export Module

## مقدمه
ماژول `invoice-print.js` برای تولید و صادرات فاکتورهای حرفه‌ای با طراحی زیبا و قابل چاپ است.

## ویژگی‌ها

### 1. تولید HTML حرفه‌ای
- طراحی RTL کامل برای فارسی
- رنگ‌های سازگار با تم تیل
- جدول اقلام با قالب‌بندی خودکار
- خلاصه مالی (جمع، تخفیف، مالیات، کل)

### 2. فناوری‌های استفاده شده
```javascript
// تولید HTML
generateInvoiceHTML(invoiceId)

// چاپ مستقیم
printInvoice(invoiceId)

// دانلود به‌صورت HTML
downloadInvoice(invoiceId)
```

### 3. اطلاعات نمایش‌داده شده
- **سرپایی (Header)**: نام شرکت، شماره فاکتور، تاریخ، وضعیت
- **اطلاعات مشتری**: نام، تلفن، ایمیل، آدرس
- **جدول اقلام**: شرح، تعداد، قیمت واحد، مجموع
- **خلاصه**: جمع، تخفیف، مالیات، کل
- **یادداشت**: متن یادداشت فاکتور
- **پاورقی**: تاریخ تولید، متن توضیحی

## طراحی بصری

### رنگ‌ها
- **رنگ اصلی (Teal)**: `#0f766e` برای هدرها و بارزکردن
- **نوار خط**: 2px خط سبز در بالای هدر
- **خلفیه**: سفید با سایه ملایم

### فونت
- **Vazir**: فونت اصلی فارسی
- **اندازه‌ها**: 24px برای نام شرکت، 14px برای متن عادی

### وضعیت‌های فاکتور
```javascript
'draft'    -> 🟢 پیش‌نویس (خاکستری)
'sent'     -> 🔵 ارسال‌شده (آبی)
'paid'     -> 🟢 پرداخت‌شده (سبز)
'partial'  -> 🟡 جزئی (نارنجی)
```

## نمونه استفاده

### چاپ فاکتور
```javascript
import * as invoicePrint from './invoice-print.js';

// چاپ فاکتور شماره 1
await invoicePrint.printInvoice(1);
```

### دانلود فاکتور
```javascript
// دانلود به‌صورت HTML
await invoicePrint.downloadInvoice(1);
// نام فایل: faktoorsaz-INV-001.html
```

### تولید HTML برای ارسال ایمیل
```javascript
const html = await invoicePrint.generateInvoiceHTML(1);
// می‌توان این HTML را در ایمیل ارسال کرد
```

## سبک‌های چاپ

### قالب A4
فاکتور برای چاپ روی کاغذ A4 بهینه‌شده است:
- حاشیه: 10mm از هر طرف
- عرض: مناسب برای A4 (210mm)
- رنگ: سازگار برای چاپ رنگی و سیاه‌سفید

### حالت چاپی
```css
@media print {
  /* دکمه چاپ پنهان می‌شود */
  /* سایه صندوق حذف می‌شود */
  /* پس‌زمینه سفید می‌شود */
}
```

## توابع مساعد

### getStatusText(status)
تبدیل کد وضعیت به متن فارسی
```javascript
getStatusText('draft')   // "پیش‌نویس"
getStatusText('sent')    // "ارسال‌شده"
getStatusText('paid')    // "پرداخت‌شده"
getStatusText('partial') // "جزئی"
```

## ادغام در UI

دکمه‌های چاپ و دانلود در نمایش فاکتور:
```html
<button onclick="app.printInvoice(invoiceId)">🖨️ چاپ</button>
<button onclick="app.downloadInvoice(invoiceId)">📥 دانلود</button>
```

## نکات فنی

### 1. تبدیل Blob
فاکتور به‌صورت Blob ایجاد می‌شود:
```javascript
const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
const url = URL.createObjectURL(blob);
```

### 2. شماره فاکتور
از تابع `util.generateInvoiceNumber()` استفاده می‌شود:
```javascript
const invoiceNumber = util.generateInvoiceNumber(invoiceId);
// نتیجه: INV-001, INV-002 و غیره
```

### 3. قالب‌بندی پول
از `util.formatMoney()` برای نمایش مبالغ:
```javascript
util.formatMoney(50000) // "۵۰٬۰۰۰ تومان"
```

### 4. تاریخ جلالی
از `util.formatDate()` برای تبدیل تاریخ:
```javascript
util.formatDate(1640431200000) // "۱۳ دی ۱۴۰۱"
```

## مثال: تولید فاکتور
```javascript
// در صفحه‌نمایش فاکتور
const invoiceId = 5;

// نمایش دکمه‌های چاپ
topActEl.innerHTML = `
  <button onclick="app.downloadInvoice(${invoiceId})">📥 دانلود</button>
  <button onclick="app.printInvoice(${invoiceId})">🖨️ چاپ</button>
`;

// کاربر روی دکمه‌ها کلیک می‌کند
// HTML فاکتور تولید می‌شود
// صفحه چاپ باز می‌شود یا فایل دانلود می‌شود
```

## توسعه آینده

### پیشنهادات
1. **صادرات PDF**: استفاده از `html2pdf` یا `jsPDF`
2. **الگوهای متعدد**: الگوهای مختلف برای انواع فاکتور
3. **سفارشی‌سازی**: رنگ و لوگو سفارشی
4. **ارسال ایمیل**: ارسال مستقیم فاکتور از برنامه
5. **QR Code**: اضافه کردن QR Code برای شماره فاکتور

## ترجمه‌ها

- **انگلیسی**: Invoice Print/Export Module
- **فارسی**: ماژول چاپ و صادرات فاکتور
- **عربی**: وحدة طباعة وتصدير الفاتورة

---

**ایجاد شده**: 13 دسامبر 1405
**ماژول**: `js/invoice-print.js`
**اندازه**: ~12 KB
