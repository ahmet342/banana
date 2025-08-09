# 🍌 Banana Game Center - Tek Dosya

Bu proje, **tek dosyada** hem backend (Express.js) hem de frontend (React + Tailwind) çalıştırır.

## 🚀 Kurulum

1. Node.js 18+ kurulu olmalı.
2. Terminalde aşağıdaki komutları çalıştırın:

```bash
npm init -y
npm install express
export OPENAI_API_KEY="ANAHTARINIZ"  # Windows PowerShell: $env:OPENAI_API_KEY="ANAHTARINIZ"
node server_and_frontend_single_file.js
```

3. Tarayıcıda `http://localhost:3000` adresini açın.

## ✨ Özellikler
- Kullanıcı kaydı ve girişi (admin: `admin` / `admin`)
- Yönetici panelinden oyun ekleme / silme
- Oyun listesi filtreleme
- AI Yardım Botu (OpenAI API üzerinden)

---
💡 Not: Bu sadece demo amaçlıdır, veriler `localStorage`'da tutulur.
