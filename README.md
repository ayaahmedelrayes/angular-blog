# Blog App

## تشغيل المشروع

### المتطلبات
- Node.js (من موقع nodejs.org)

---

### الخطوة 1 — تنزيل الـ packages (مرة واحدة بس)
```bash
npm install --legacy-peer-deps
```

### الخطوة 2 — تشغيل الـ Backend (terminal أول)
```bash
npx json-server --watch db.json --port 3000
```

### الخطوة 3 — تشغيل الـ Frontend (terminal تاني)
```bash
npm start
```

### الخطوة 4 — افتح المتصفح على
```
http://localhost:4200
```

---

> ⚠️ لازم الـ terminal اتنين يكونوا شغالين في نفس الوقت
