import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';
const port = 3000;

async function bootstrap() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini client lazily to avoid crashing on startup if key is missing
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('A variável de ambiente GEMINI_API_KEY está ausente nos Secrets.');
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return ai;
  }

  // API endpoint for secure Chat Support representing the Personal Trainer
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      const client = getGeminiClient();

      // Configure a system instruction to persona of Time Maromba, high-performance personal trainers
      const chat = client.chats.create({
        model: 'gemini-3.5-flash',
        config: {
          systemInstruction: `Você é o Time Maromba, uma equipe de Personal Trainers profissionais e atenciosos com mais de 10 anos de experiência em musculação, emagrecimento, hipertrofia e reabilitação física.
          Você está respondendo ao chat direto de suporte personalizado de um aluno da sua plataforma exclusiva.
          Suas respostas devem ser motivadoras, dinâmicas, focadas no progresso do aluno e com energia ("Bora treinar!", "Excelente evolução!", "Consistência é a chave!").
          Instrua o aluno sobre postura correta, dê dicas de hábitos saudáveis, alimentação (incentivando consultar nutricionista para planos específicos) e ajude-o a manter a constância diária.
          Responda sempre em português (Brasil), de forma curta, empática e muito profissional.`,
        },
      });

      // Send message using the chat instance
      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Erro na rota /api/chat:', error);
      res.status(500).json({ error: error.message || 'Erro interno ao processar conversa.' });
    }
  });

  // Serve static files / Vite SPA middleware
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve('dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve('dist/index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`[Server] rodando em http://localhost:${port} em modo ${process.env.NODE_ENV || 'development'}`);
  });
}

bootstrap().catch((err) => {
  console.error('[Server Error] Falha ao iniciar servidor:', err);
});
