# 📁 ساختار کامل پروژه فاکتورساز

## 📊 نمای کلی

```
faktoorsaz/
│
├── 📋 فایل‌های اصلی
│   ├── index.html              ✨ صفحه اصلی برنامه
│   ├── style.css               🎨 تمام استایل‌ها
│   ├── manifest.webmanifest    🔧 تنظیمات PWA
│   └── sw.js                   🌐 Service Worker (آفلاین)
│
├── 📂 js/ (کد جاوا اسکریپت)
│   ├── app.js                  🚀 برنامه اصلی + routing
│   ├── db.js                   💾 IndexedDB management
│   ├── api.js                  🔌 منطق تجاری
│   ├── util.js                 🛠️ توابع کمکی
│   └── forms.js                📝 فرم‌ها و dialogs
│
├── 📚 مستندات
│   ├── README.md               📖 صفحه اصلی GitHub
│   ├── QUICK_START.md          ⚡ راهنمای سریع
│   ├── GUIDE.md                📘 مستندات API کامل
│   ├── GITHUB_SETUP.md         🚀 آپلود به GitHub
│   └── PROJECT_STRUCTURE.md    📊 این فایل
│
├── 🧪 تست و تنظیمات
│   ├── test.html               🧪 صفحه تست
│   ├── package.json            📦 اطلاعات پروژه
│   └── .gitignore              🚫 فایل‌های نادیده
│
└── 📦 faktoorsaz.zip           📥 فایل فشرده شده

```

## 📝 توضیح فایل‌های اصلی

### 🌐 index.html
**متن و ساختار:**
- رابط کاربری اصلی برنامه
- 5 صفحه اصلی (Invoices, Customers, Products, Reports, Settings)
- Navigation bar پایین صفحه
- Sections برای هر صفحه

### 🎨 style.css
**طراحی و رنگ‌ها:**
- تمام استایل‌های UI
- رنگ اصلی: Teal (#0f766e)
- Font: Vazir
- Responsive Design (Mobile-First)
- Dark elements، Buttons، Cards

### 🔧 manifest.webmanifest
**تنظیمات PWA:**
```json
{
  "name": "فاکتورساز",
  "short_name": "فاکتورساز",
  "start_url": "/",
  "display": "standalone",
  "orientation": "portrait"
}
```

### 🌐 sw.js (Service Worker)
**ویژگی‌های آفلاین:**
- کش‌کردن استاتیک فایل‌ها
- Offline fallback
- Background sync
- Push notifications (آماده برای استفاده)

---

## 💻 کد جاوا اسکریپت (js/ folder)

### 📂 db.js (پایگاه‌داده)
**مسئولیت‌ها:**
- IndexedDB initialization
- Database schema (5 stores)
- CRUD operations (Create, Read, Update, Delete)
- Transactions
- Batch operations

**Stores:**
```
- customers      (ID, name, phone, email, address, notes)
- products       (ID, name, price, quantity, unit)
- invoices       (ID, customerId, date, status, total, tax, discount)
- invoice_items  (ID, invoiceId, productId, quantity, price, description)
- settings       (ID, companyName, companyPhone, companyAddress, logo)
```

### 🔌 api.js (منطق تجاری)
**عملیات:**
- `customers.add(), get(), getAll(), update(), delete()`
- `products.add(), get(), getAll(), update(), delete()`
- `invoices.add(), get(), getAll(), update(), delete()`
- `items.add(), get(), delete()`
- `calculateInvoiceTotal()`
- `getReports()` - آمار فروش
- `export/import()` - صادرات و درون‌ریزی

### 📝 util.js (ابزارهای کمکی)
**توابع:**
- `formatMoney()` - قالب‌بندی پول
- `formatDate()` - تاریخ فارسی
- `todayGregorian()` - امروز (میلادی)
- `validate()` - اعتبار‌سنجی
- `generateInvoiceNumber()` - شماره فاکتور
- `downloadFile()` - دانلود فایل

### 📝 forms.js (فرم‌ها و UI)
**Components:**
- Dialog/Modal system
- Forms برای:
  - مشتریان (نام، تلفن، ایمیل)
  - محصولات (نام، قیمت، موجودی)
  - فاکتورها (مشتری، تاریخ، مقادیر)
  - آیتم‌های فاکتور (محصول، تعداد، قیمت)
- Toast notifications
- Confirm dialogs

### 🚀 app.js (برنامه اصلی)
**مسئولیت‌ها:**
- Database initialization
- Hash-based routing (#/invoices, #/customers, etc.)
- View rendering
- Action handlers:
  - `newInvoice()`, `viewInvoice()`, `editInvoice()`, `deleteInvoice()`
  - `newCustomer()`, `editCustomer()`, `deleteCustomer()`
  - `newProduct()`, `editProduct()`, `deleteProduct()`
  - `addItem()`, `deleteItem()`
- Event listeners
- Page refresh

---

## 📚 فایل‌های مستندات

### README.md
- معرفی پروژه
- ویژگی‌ها
- صفحات و قابلیت‌ها
- تاریخچه تغییرات
- لایسنس و مشارکت

### QUICK_START.md
- راهنمای سریع فارسی
- نحوه استفاده
- تست سریع
- مراحل بعدی

### GUIDE.md
- مستندات کامل API
- نمونه‌های کد
- تمام توابع
- نکات استفاده

### GITHUB_SETUP.md
- مراحل آپلود به GitHub
- تنظیمات Pages
- اصلاح Repository
- فرمان‌های Git

---

## 🧪 تست

### test.html
**تست‌ها:**
- ✅ اتصال پایگاه‌داده
- ✅ CRUD مشتریان
- ✅ CRUD محصولات
- ✅ ایجاد فاکتور
- ✅ افزودن آیتم‌ها
- ✅ محاسبه کل

**استفاده:**
```
1. test.html را در مرورگر باز کنید
2. روی دکمه‌ها کلیک کنید
3. نتایج را ببینید
4. روی "بارگذاری برنامه" کلیک کنید
```

---

## ⚙️ تنظیمات

### package.json
```json
{
  "name": "faktoorsaz",
  "version": "1.0.0",
  "scripts": {
    "serve": "python -m http.server 8000"
  }
}
```

### .gitignore
فایل‌های نادیده:
- node_modules/
- .vscode/, .idea/
- .env, *.log
- Thumbs.db, .DS_Store

---

## 🔄 جریان‌های برنامه

### جریان ورود داده
```
کاربر کلیک (+)
↓
showCustomerForm() / showProductForm() / etc
↓
Dialog باز می‌شود
↓
کاربر داده‌ها را پر می‌کند
↓
Validation ✓
↓
api.customers.add() / api.products.add() / etc
↓
IndexedDB ذخیره می‌کند
↓
app.refresh()
↓
صفحه دوباره‌بارگذاری می‌شود
↓
showToast("موفق!")
```

### جریان مشاهده جزئیات
```
کاربر روی یک آیتم کلیک می‌کند
↓
app.viewInvoice(id)
↓
API داده‌ها را بازیابی می‌کند
↓
صفحه جزئیات نمایش داده می‌شود
↓
می‌توانید ویرایش/حذف/اضافه کنید
```

---

## 🎯 حالت‌های فاکتور

```
draft        (پیش‌نویس)
sent         (ارسال‌شده)
paid         (پرداخت‌شده)
partial      (جزئی‌پرداخت)
overdue      (تاخیر)
cancelled    (لغو)
```

---

## 🌍 داده‌های فارسی

**خودکار پشتیبانی:**
- ✅ فارسی (RTL)
- ✅ اعداد فارسی
- ✅ تاریخ جلالی
- ✅ نام‌های فارسی
- ✅ پول ریال

---

## 📊 اندازه فایل‌ها

| فایل | اندازه | توضیح |
|------|--------|-------|
| index.html | ~15 KB | صفحه اصلی |
| style.css | ~20 KB | استایل‌ها |
| app.js | ~14 KB | برنامه اصلی |
| forms.js | ~16 KB | فرم‌ها |
| db.js | ~8 KB | پایگاه‌داده |
| api.js | ~7 KB | منطق تجاری |
| util.js | ~6 KB | ابزارها |
| sw.js | ~3 KB | Service Worker |
| **کل** | **~90 KB** | **بدون فشرده‌سازی** |

---

## 🚀 مراحل بعدی

### انجام‌شده ✅
- [x] IndexedDB setup
- [x] CRUD operations
- [x] Forms and dialogs
- [x] Routing
- [x] PWA setup
- [x] Service Worker
- [x] Offline support
- [x] Responsive design

### در دست‌کار 🔄
- [ ] Excel export
- [ ] PDF printing
- [ ] Dark mode
- [ ] Advanced filters
- [ ] Sync with cloud

### آینده 🔮
- [ ] Mobile apps
- [ ] Multi-user sync
- [ ] Backup to cloud
- [ ] Financial reports
- [ ] Recurring invoices

---

**آپدیت آخر:** 2026-12-13
**نسخه:** 1.0.0
**وضعیت:** ✅ تکمیل‌شده و آماده برای استفاده
