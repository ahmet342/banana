// server_and_frontend_single_file.js
// Bu dosya Express backend + React frontend tek dosyada çalıştırır.

const express = require('express');
const app = express();
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Basit AI proxy endpoint
app.post('/chat', async (req, res) => {
  if (!OPENAI_API_KEY) return res.status(500).json({ error: 'API key yok' });
  res.json({ reply: 'AI cevabı buraya gelecek' });
});

// Statik HTML
app.get('/', (req, res) => {
  res.send('<h1>🍌 Banana Game Center</h1><p>React uygulaması burada çalışacak.</p>');
});

app.listen(3000, () => console.log('Server http://localhost:3000 adresinde çalışıyor'));
