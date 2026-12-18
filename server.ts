import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

type TargetLang = 'ta' | 'hi';

const LANGUAGE_INSTRUCTIONS: Record<TargetLang, string> = {
  ta:
    'Translate every English study item into clear, natural, authoritative Samacheer Kalvi textbook-grade Tamil (தமிழ்) suitable for TNPSC Group I–IV and UPSC aspirants. ' +
    'Use standard Tamil historical terminology (e.g., சிந்து சமவெளி நாகரிகம், மௌரியப் பேரரசு, பிற்காலச் சோழர்கள், பாளையக்காரர், சுயமரியாதை இயக்கம், ஒத்துழையாமை இயக்கம், சட்டமறுப்பு இயக்கம், அரசியலமைப்பு நிர்ணய சபை). ' +
    'Keep exam acronyms (TNPSC, UPSC, INC, INA, ASI, GS, MCQ) and numeric years/dates intact.',
  hi:
    'Translate every English study item into clear, natural, authoritative NCERT textbook-grade Hindi (हिन्दी) suitable for UPSC and Group exam aspirants. ' +
    'Use standard Hindi historical terminology (e.g., सिंधु घाटी सभ्यता, मौर्य साम्राज्य, शाही चोल, पालयक्करर, आत्म-सम्मान आंदोलन, असहयोग आंदोलन, सविनय अवज्ञा आंदोलन, संविधान सभा). ' +
    'Keep exam acronyms (TNPSC, UPSC, INC, INA, ASI, GS, MCQ) and numeric years/dates intact.',
};

const MAX_ITEMS_PER_REQUEST = 60;
const MAX_CHARS_PER_ITEM = 3500;
const MAX_SERVER_CACHE_ENTRIES = 12000;

const serverTranslationCache = new Map<string, string>();

function getCacheKey(lang: TargetLang, text: string): string {
  return `${lang}::${text}`;
}

function setCachedTranslation(lang: TargetLang, source: string, translated: string): void {
  const key = getCacheKey(lang, source);
  if (serverTranslationCache.size >= MAX_SERVER_CACHE_ENTRIES && !serverTranslationCache.has(key)) {
    const oldestKey = serverTranslationCache.keys().next().value;
    if (oldestKey !== undefined) {
      serverTranslationCache.delete(oldestKey);
    }
  }
  serverTranslationCache.set(key, translated);
}

let aiClient: GoogleGenAI | null = null;

function getGenAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured on the server.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function translateBatchWithGemini(
  targetLang: TargetLang,
  items: string[],
): Promise<string[]> {
  const ai = getGenAIClient();
  const langName = targetLang === 'ta' ? 'Tamil' : 'Hindi';

  const systemInstruction = [
    `You are an expert Indian & Tamil Nadu History textbook translator translating into ${langName}.`,
    LANGUAGE_INSTRUCTIONS[targetLang],
    'You will receive a JSON array of English strings. Return a JSON array of the EXACT SAME LENGTH where each index corresponds to the translation of the same index in the input.',
    'Do not merge, split, skip, reorder, or add explanations. Preserve punctuation structure and conciseness for headings/labels, and full richness for textbook paragraphs.',
  ].join(' ');

  const payload = JSON.stringify(items);

  const callModel = async (model: string, thinkingLevel: ThinkingLevel) => {
    const response = await ai.models.generateContent({
      model,
      contents: `Translate this JSON array of ${items.length} strings into ${langName}:\n${payload}`,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
    });

    const raw = (response.text ?? '').trim();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== items.length) {
      throw new Error(
        `Translation count mismatch from ${model}: expected ${items.length}, got ${Array.isArray(parsed) ? parsed.length : typeof parsed}`,
      );
    }
    return parsed.map((val, idx) =>
      typeof val === 'string' && val.trim().length > 0 ? val.trim() : items[idx],
    );
  };

  try {
    return await callModel('gemini-3.5-flash-lite', ThinkingLevel.MINIMAL);
  } catch (primaryErr) {
    console.warn('[translate] Primary model failed, retrying with gemini-4-hydrogen:', primaryErr);
    return await callModel('gemini-4-hydrogen', ThinkingLevel.LOW);
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, cacheSize: serverTranslationCache.size });
  });

  app.post('/api/translate', async (req, res) => {
    try {
      const body = req.body as { targetLang?: unknown; texts?: unknown };
      const targetLang = body?.targetLang;
      const texts = body?.texts;

      if (targetLang !== 'ta' && targetLang !== 'hi') {
        res.status(400).json({ error: 'Invalid targetLang. Expected "ta" or "hi".' });
        return;
      }

      if (!Array.isArray(texts) || texts.length === 0) {
        res.status(400).json({ error: 'Expected non-empty "texts" array.' });
        return;
      }

      if (texts.length > MAX_ITEMS_PER_REQUEST) {
        res.status(400).json({
          error: `Batch too large (${texts.length}). Maximum ${MAX_ITEMS_PER_REQUEST} items per request.`,
        });
        return;
      }

      const cleanTexts: string[] = [];
      for (const item of texts) {
        if (typeof item !== 'string') {
          res.status(400).json({ error: 'All items in "texts" must be strings.' });
          return;
        }
        if (item.length > MAX_CHARS_PER_ITEM) {
          res.status(400).json({ error: 'An input string exceeds the maximum length limit.' });
          return;
        }
        cleanTexts.push(item);
      }

      // Deduplicate and check server-side cache first
      const results: string[] = new Array(cleanTexts.length);
      const missingUnique: string[] = [];
      const missingIndexMap = new Map<string, number[]>();

      cleanTexts.forEach((txt, idx) => {
        const trimmed = txt.trim();
        if (!trimmed) {
          results[idx] = txt;
          return;
        }
        const cached = serverTranslationCache.get(getCacheKey(targetLang, trimmed));
        if (cached !== undefined) {
          results[idx] = cached;
          return;
        }
        const list = missingIndexMap.get(trimmed);
        if (list) {
          list.push(idx);
        } else {
          missingIndexMap.set(trimmed, [idx]);
          missingUnique.push(trimmed);
        }
      });

      if (missingUnique.length > 0) {
        const translatedUnique = await translateBatchWithGemini(targetLang, missingUnique);
        missingUnique.forEach((src, uIdx) => {
          const tr = translatedUnique[uIdx] ?? src;
          setCachedTranslation(targetLang, src, tr);
          const indices = missingIndexMap.get(src) ?? [];
          for (const idx of indices) {
            results[idx] = tr;
          }
        });
      }

      res.json({ translations: results });
    } catch (err) {
      console.error('[/api/translate] Error:', err);
      const message = err instanceof Error ? err.message : 'Translation request failed.';
      res.status(502).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Itihasa Prep] Server listening on http://0.0.0.0:${PORT}`);
  });
}

void createServer();
