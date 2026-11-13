require('dotenv').config();

const fs = require('fs');
const ApiError = require('../error/ApiError');

// Локальный адрес Ollama
const OLLAMA_URL = 'http://127.0.0.1:11434/api/chat';
// Имя модели
const OLLAMA_MODEL = 'qwen3.5';

const categories = [
  'Телефоны',
  'Ноутбуки',
  'Аксессуары',
  'Телевизоры'
];

const brands = [
  'Apple',
  'Samsung',
  'Xiaomi'
];

const colors = [
  'Красный',
  'Синий',
  'Зеленый',
  'Черный',
  'Белый',
  'Желтый'
];

const allowedMimeTypes = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp'
];

const buildPrompt = () => `
Проанализируй изображение товара.

Заполни карточку товара.
Используй только информацию, которая реально видна на фото.
Если поле невозможно надёжно определить, верни null.

Верни строго JSON без markdown, без пояснений и без дополнительного текста:
{
  "name": "string или null",
  "brand": "string или null",
  "color": "string или null",
  "category": "string или null",
  "model": "string или null",
  "price": "number или null",
  "quantity": "number или null",
  "evidence": "кратко: какие признаки видны на фото"
}

Допустимые категории: ${JSON.stringify(categories)}
Допустимые бренды: ${JSON.stringify(brands)}
Допустимые цвета: ${JSON.stringify(colors)}

Правила:
- Не выдумывай бренд, модель, цену и количество.
- Цвет указывай только из списка допустимых цветов, если он очевиден.
- Категорию выбирай только из списка допустимых категорий.
- Цену и количество заполняй только если они явно указаны на фото.
- Если на фото несколько товаров, анализируй главный.
`;

const getImageBase64 = (img) => {
  if (img.data) {
    return img.data.toString('base64');
  }
  if (img.tempFilePath) {
    return fs.readFileSync(img.tempFilePath).toString('base64');
  }

  if (img.buffer) {
    return img.buffer.toString('base64');
  }

  if (img.path) {
    return fs.readFileSync(img.path).toString('base64');
  }

  throw new Error('Не удалось прочитать загруженное изображение');
};

const parseJson = (text) => {
  if (!text) {
    throw new Error('Модель не вернула ответ');
  }

  const match = text.match(/\{[\s\S]*\}/);

  if (!match) {
    throw new Error('Модель не вернула корректный JSON');
  }

  try {
    return JSON.parse(match[0]);
  } catch (error) {
    throw new Error('Не удалось разобрать JSON от модели');
  }
};

const normalizeAnalysis = (analysis) => {
  const normalized = { ...analysis };

  if (!categories.includes(normalized.category)) {
    normalized.category = null;
  }

  if (!brands.includes(normalized.brand)) {
    normalized.brand = null;
  }

  if (!colors.includes(normalized.color)) {
    normalized.color = null;
  }

  if (
    normalized.price === null ||
    normalized.price === undefined ||
    normalized.price === '' ||
    Number.isNaN(Number(normalized.price))
  ) {
    normalized.price = null;
  } else {
    normalized.price = Number(normalized.price);
  }

  if (
    normalized.quantity === null ||
    normalized.quantity === undefined ||
    normalized.quantity === '' ||
    Number.isNaN(Number(normalized.quantity))
  ) {
    normalized.quantity = null;
  } else {
    normalized.quantity = Number(normalized.quantity);
  }

  return normalized;
};

const requestOllama = async ({ imageBase64 }) => {
  const response = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      messages: [
        {
          role: 'user',
          content: buildPrompt(),
          images: [imageBase64]
        }
      ],
      stream: false,
      options: {
        temperature: 0.1
      }
    })
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const providerMessage =
      data?.error || 'Без описания от Ollama';
    console.error('Ollama HTTP error:', response.status, providerMessage);

    throw new Error(`Ollama: ${providerMessage}`);
  }

  return data;
};

class ProductAnalysisController {
  async analyze(req, res, next) {
    try {
      const img = req.files?.img;

      if (!img) {
        return next(ApiError.badRequest('Фото товара обязательно'));
      }

      if (!allowedMimeTypes.includes(img.mimetype)) {
        return next(
          ApiError.badRequest(
            'Поддерживаются только изображения JPEG, PNG или WEBP'
          )
        );
      }

      const imageBase64 = getImageBase64(img);

      const data = await requestOllama({ imageBase64 });

      // Ollama возвращает ответ в структуре { message: { content: "..." } }
      const rawText = data?.message?.content;

      const analysis = normalizeAnalysis(parseJson(rawText));

      return res.json({
        success: true,
        analysis
      });
    } catch (error) {
      console.error('Ошибка анализа фото:', error);

      return next(
        ApiError.badRequest(
          error?.message || 'Не удалось проанализировать фото товара'
        )
      );
    }
  }
}

module.exports = new ProductAnalysisController();