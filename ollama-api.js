const express = require('express');
const axios = require('axios');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const Tesseract = require('tesseract.js');

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// 🔹 Text Question Endpoint
app.post('/api/ask', async (req, res) => {
  const { question } = req.body;

  try {
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'mistral',
      prompt: question,
      stream: false,
    });

    res.json({ answer: response.data.response });
  } catch (err) {
    console.error('🛑 Error in /api/ask:', err.message);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// 🔸 Image + Question Endpoint (OCR + Ask)
app.post('/api/image-query', upload.single('image'), async (req, res) => {
  const { question } = req.body;
  const imagePath = req.file?.path;

  if (!imagePath || !question) {
    return res.status(400).json({ error: 'Image and question are required' });
  }

  try {
    // 🧠 Extract text from image using OCR
    const {
      data: { text },
    } = await Tesseract.recognize(imagePath, 'eng');

    const finalPrompt = `Image contains: ${text.trim()}\n\nUser question: ${question}`;

    // 🎯 Ask Ollama
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'mistral',
      prompt: finalPrompt,
      stream: false,
    });

    // 🧹 Clean up uploaded file
    fs.unlinkSync(imagePath);

    res.json({ answer: response.data.response });
  } catch (err) {
    console.error('🛑 Error in /api/image-query:', err.message);
    res.status(500).json({ error: 'Something went wrong with image processing' });
  }
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`✅ Ollama API running at http://localhost:${PORT}`);
});
