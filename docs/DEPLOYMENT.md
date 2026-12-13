# 🚀 راهنمای استقرار (Deployment)

## 🎯 گزینه‌های استقرار

### ✅ 1. GitHub Pages (رایگان و آسان)

```bash
# گام 1: Repository ایجاد کنید
git init
git add .
git commit -m "Initial commit: Faktoorsaz"

# گام 2: GitHub را متصل کنید
git remote add origin https://github.com/YOUR-USERNAME/faktoorsaz.git
git branch -M main
git push -u origin main

# گام 3: Pages را فعال کنید
# Settings → Pages → Branch: main → Save
# 🎉 آپ شده! URL: https://YOUR-USERNAME.github.io/faktoorsaz/
```

---

### ✅ 2. Netlify (رایگان و قدرتمند)

```bash
# روش 1: Drag & Drop
1. https://app.netlify.com باز کنید
2. پوشه faktoorsaz را drag کنید
3. تمام! 🎉

# روش 2: Git Integration
1. https://app.netlify.com/signup
2. GitHub را متصل کنید
3. Repository انتخاب کنید
4. Deploy!
```

**مزایا:**
- بهتر از GitHub Pages
- Custom domain
- Preview URLs
- Environment variables

---

### ✅ 3. Vercel (رایگان)

```bash
# روش 1: CLI
npm install -g vercel
cd faktoorsaz
vercel

# روش 2: Web
1. https://vercel.com باز کنید
2. Import Project
3. GitHub انتخاب کنید
4. Deploy!
```

---

### ✅ 4. سرور اختصاصی

```bash
# الف) Node.js + Express
npm install express
# سپس server.js بسازید

# ب) Apache/Nginx
# .htaccess یا nginx.conf تنظیم کنید

# ج) Docker
docker build -t faktoorsaz .
docker run -p 8000:8000 faktoorsaz
```

---

## 📋 Checklist قبل از استقرار

```
☑️ تمام فایل‌ها آپلود شدند
☑️ index.html صحیح است
☑️ sw.js بدون خطا
☑️ manifest.webmanifest درست است
☑️ CSS و JS لینک‌ها درست هستند
☑️ README.md بارگذاری شده
☑️ .gitignore موجود است
☑️ HTTPS فعال است (PWA نیازمند)
```

---

## 🌐 سرویس‌های رایگان (Recommendation)

| سرویس | قابلیت‌ها | زمان Deploy | CDN |
|------|----------|------------|-----|
| **GitHub Pages** | ⭐⭐⭐ | فوری | بله |
| **Netlify** | ⭐⭐⭐⭐ | 1 دقیقه | بله |
| **Vercel** | ⭐⭐⭐⭐⭐ | 30 ثانیه | بله |
| **Firebase** | ⭐⭐⭐⭐ | 1 دقیقه | بله |

---

## 🔐 نکات امنیتی

✅ **HTTPS فعال کنید** - ضروری برای PWA
✅ **CSP Header** - Content Security Policy
✅ **X-Frame-Options** - Clickjacking protection
✅ **Secure Headers** - Security headers

---

## 📊 مراقبت پس از استقرار

### آمار و کارایی
```
- Google Analytics
- Cloudflare Analytics
- Vercel Analytics
```

### Monitoring
```
- Uptime monitoring
- Error tracking
- Performance monitoring
```

### Backup
```
- GitHub backup (خودکار)
- Database backup (IndexedDB local)
- Regular exports
```

---

## 🎓 بهترین سرویس برای این پروژه

### 🏆 توصیه: **Netlify**

**چرا Netlify؟**
- سرعت بالا
- CDN قدرتمند
- Preview branches
- Form handling
- Functions support
- Custom domains
- Analytics

**مراحل:**
```
1. https://app.netlify.com ثبت‌نام
2. GitHub متصل کنید
3. Repository انتخاب کنید
4. Deploy!
```

---

## 📱 PWA Deployment

PWA نیازمند چند شرط است:

```
✅ HTTPS
✅ Service Worker
✅ manifest.webmanifest
✅ Icons (192x192, 512x512)
✅ Valid meta tags
✅ Mobile-friendly
```

**تمام این شرط‌ها در پروژه موجود هستند!**

---

## 🎉 آپ شده!

پس از استقرار:

```
1. برنامه را روی اسمارت‌فون باز کنید
2. روی "اشتراک‌گذاری" / "منو" کلیک کنید
3. "اضافه به صفحه‌شروع" انتخاب کنید
4. برنامه مثل یک اپ نصب می‌شود! 🚀
```

---

**خوشحالیم که کمکمان کرد! 🎊**
