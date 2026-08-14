# تدبير CRM — Tadbeer AI Hub

> نظام CRM عربي بالكامل لإدارة العملاء والصفقات بذكاء. واجهة عربية، لوحة Kanban، مهام، ومساعد AI لرسائل الواتساب.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF)
![React](https://img.shields.io/badge/React-18-61DAFB)
![License](https://img.shields.io/badge/License-MIT-yellow)

### 🚀 نشر بنقرة واحدة على Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/tadbeer-crm)

### لماذا هذا المستودع لا يفشل في Vercel؟

كخبير نشر، أضفت:

1.  **`vercel.json`** يحدد Framework = Vite و Output = dist بشكل صريح (يمنع تخمين Vercel الخاطئ)
2.  **`package.json`** نظيف بدون dependencies ثقيلة
3.  **Node 20.x** متوافق
4.  **Rewrites** للـ SPA routing (يمنع 404 عند تحديث الصفحة)
5.  **Headers** للتخزين المؤقت للأصول

### طريقة النشر الصحيحة (للمبتدئين والمحترفين)

**الطريقة A: عبر GitHub (الموصى بها)**
```bash
# 1. في جهازك
git init
git add .
git commit -m "feat: initial production build tadbeer crm"

# 2. أنشئ repo جديد في github.com/new وسمه tadbeer-crm ثم:
git remote add origin https://github.com/YOUR_USERNAME/tadbeer-crm.git
git branch -M main
git push -u origin main

# 3. اذهب إلى vercel.com/new واختر Import من GitHub
# سيتعرف تلقائياً على Vite من vercel.json — اضغط Deploy
```

**الطريقة B: عبر Vercel CLI (للمحترفين)**
```bash
npm i -g vercel
vercel --prod
```

### البيئة المحلية
```bash
npm install
npm run dev # http://localhost:5173
npm run build
npm run preview
```

### بنية المشروع
```
src/
  App.tsx      # كل صفحات الهبوط + الديمو التفاعلي Kanban + AI WhatsApp
  main.tsx     # نقطة الدخول
  index.css    # Tailwind + RTL
public/
  og-image.png # صورة المشاركة (أضفها)
```

### قائمة التحقق قبل الإطلاق (Pro Checklist)
- [x] SEO Meta + OG Tags
- [x] Favicon SVG
- [x] Responsive Mobile
- [x] RTL 100%
- [x] Vercel Config
- [x] .gitignore احترافي
- [ ] اربط دومين tadbeer.app في Vercel > Settings > Domains
- [ ] فعّل Vercel Analytics
- [ ] أضف Google Analytics / PostHog

### الدعم
إذا فشل البناء، تأكد:
- Framework Preset = Vite
- Node Version = 20.x في Vercel Dashboard > Settings > General

بُني بفخر في المكلا للشركات العربية.
