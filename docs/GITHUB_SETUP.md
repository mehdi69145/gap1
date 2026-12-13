# 🚀 راهنمای آپلود به GitHub

## گام 1: Repository جدید در GitHub ایجاد کنید

1. به [github.com/new](https://github.com/new) برید
2. نام Repository: `faktoorsaz`
3. توضیح: `PWA Invoice Generator | فاکتورساز`
4. انتخاب کنید: **Public** (تا دیگران استفاده کنند)
5. روی **Create Repository** کلیک کنید

## گام 2: فایل‌ها را آماده کنید

```bash
# پوشه پروژه را باز کنید
cd /مسیر/پروژه

# Git را مقدماتی کنید
git init
git add .
git commit -m "🎉 Initial commit: Faktoorsaz PWA Invoice Generator"

# Remote repository را اضافه کنید
git remote add origin https://github.com/USERNAME/faktoorsaz.git

# به شاخه اصلی تغییر دهید
git branch -M main

# Push کنید
git push -u origin main
```

## گام 3: تنظیمات GitHub

### پروژه را قابل دسترس کنید

1. **برنامه را آنلاین کنید:**
   - Settings → Pages
   - Branch: `main` , Folder: `/ (root)`
   - Save کنید
   - لینک برنامه: `https://USERNAME.github.io/faktoorsaz/`

2. **شرح Repository را بنویسید:**
   - Edit توضیحات
   - Tagline: `PWA Invoice Generator | فاکتورساز`
   - Website: `https://USERNAME.github.io/faktoorsaz/`

3. **Topics اضافه کنید:**
   ```
   pwa
   invoice
   persian
   farsi
   indexeddb
   offline
   accounting
   ```

## گام 4: فایل‌های مهم

پروژه شامل فایل‌های زیر است:

```
📁 faktoorsaz/
├── 📄 README.md              ← توضیح اصلی
├── 📄 QUICK_START.md         ← راهنمای سریع
├── 📄 GUIDE.md               ← مستندات API
├── 📄 package.json           ← اطلاعات پروژه
├── 📄 .gitignore             ← فایل‌های نادیده
├── 📄 index.html             ← برنامه اصلی
├── 📄 test.html              ← صفحه تست
├── 📁 js/                    ← کد جاوا اسکریپت
│   ├── app.js                ← برنامه اصلی
│   ├── db.js                 ← پایگاه‌داده
│   ├── api.js                ← منطق تجاری
│   ├── util.js               ← ابزارهای کمکی
│   └── forms.js              ← فرم‌ها
├── 📄 style.css              ← استایل‌ها
├── 📄 sw.js                  ← Service Worker
└── 📄 manifest.webmanifest   ← PWA Config
```

## فرمان‌های مفید

```bash
# وضعیت را ببینید
git status

# تغییرات را add کنید
git add .

# Commit کنید
git commit -m "توضیح تغییرات"

# Push کنید
git push

# Log را ببینید
git log --oneline
```

## نکات مهم

✅ **باید انجام دهید:**
- تمام فایل‌ها را add کنید
- README.md را پر کنید
- Pages را فعال کنید

❌ **نباید:**
- رمزهای خصوصی را commit کنید
- فایل‌های بزرگ نامرتبط
- node_modules را commit کنید (`.gitignore` این را جلوگیری می‌کند)

## مثال کامل (شروع از صفر)

```bash
# 1. دانلود یا کپی فایل‌ها
unzip faktoorsaz.zip
cd faktoorsaz

# 2. Git مقدماتی
git init
git config user.name "نام شما"
git config user.email "ایمیل@example.com"

# 3. اضافه کنید و commit کنید
git add .
git commit -m "🎉 Initial: Faktoorsaz PWA"

# 4. GitHub را متصل کنید
git remote add origin https://github.com/YOUR-USERNAME/faktoorsaz.git
git branch -M main
git push -u origin main

# 5. Pages را فعال کنید
# - GitHub Settings → Pages
# - Branch: main, Folder: /
# - Save
# ✅ تمام! برنامه آنلاین است!
```

## 🎉 تمام شد!

برنامه شما اکنون در:
```
https://github.com/YOUR-USERNAME/faktoorsaz
https://YOUR-USERNAME.github.io/faktoorsaz/
```

## نکات اضافی

### Badge برای README
```markdown
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/faktoorsaz?style=social)](https://github.com/YOUR-USERNAME/faktoorsaz)
```

### Social Share
- **Twitter:** فاکتورساز - PWA فارسی برای مدیریت فاکتورها
- **LinkedIn:** برنامه وب آفلاین برای کسب‌وکارها
- **رومیتد:** پروژه متن‌باز آزاد

---

**سوالات؟** Issues را روی GitHub باز کنید! 🤝
