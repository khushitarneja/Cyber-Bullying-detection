import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock Traditional ML Analysis (Replacing the Flask backend logic)
  app.post('/api/analyze', (req, res) => {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'No text provided' });
    }

    const lowerText = text.toLowerCase();
    const toxicKeywords = ['hate', 'stupid', 'idiot', 'kill', 'ugly', 'trash', 'loser', 'shut up'];
    const isToxic = toxicKeywords.some(keyword => lowerText.includes(keyword)) || text.length < 10;

    // Simulate different model behaviors
    const results = {
      logistic_regression: {
        label: isToxic ? "Cyberbullying" : "Non-Bullying",
        confidence: 0.75 + Math.random() * 0.15,
        is_toxic: isToxic
      },
      naive_bayes: {
        label: isToxic ? "Cyberbullying" : "Non-Bullying",
        confidence: 0.70 + Math.random() * 0.15,
        is_toxic: isToxic
      },
      random_forest: {
        label: isToxic ? "Cyberbullying" : "Non-Bullying",
        confidence: 0.82 + Math.random() * 0.12,
        is_toxic: isToxic
      },
      svm: {
        label: isToxic ? "Cyberbullying" : "Non-Bullying",
        confidence: 0.78 + Math.random() * 0.14,
        is_toxic: isToxic
      }
    };

    res.json({
      text,
      results,
      summary: {
        toxic_votes: isToxic ? 4 : 0,
        total_models: 4
      }
    });
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', models_loaded: ['logistic_regression', 'naive_bayes', 'random_forest', 'svm'] });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
