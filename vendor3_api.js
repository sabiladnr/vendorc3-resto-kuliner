const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3300;

// Middleware untuk parsing JSON
app.use(express.json());

// Endpoint GET
app.get('/vendor3', (_req, res) => {
  fs.readFile('./vendor3.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: "Gagal membaca file JSON" });
    }

    const products = JSON.parse(data);
    res.json(products);
  });
});

app.listen(PORT, () => {
  console.log(`Vendor 3 API running on port ${PORT}`);
});
