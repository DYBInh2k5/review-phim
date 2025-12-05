import { GoogleGenAI, Type } from "@google/genai";
import { Movie, Review, AIAnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

/**
 * Analyzes a list of reviews using Gemini to generate a summary, sentiment, pros, and cons.
 */
export const analyzeReviews = async (movieTitle: string, reviews: Review[]): Promise<AIAnalysisResult> => {
  if (reviews.length === 0) {
    return {
      summary: "Chưa có đánh giá nào để phân tích.",
      sentiment: "neutral",
      pros: [],
      cons: []
    };
  }

  const reviewsText = reviews.map(r => `"${r.content}" (Rating: ${r.rating}/10)`).join("\n");

  const prompt = `
    Bạn là một nhà phê bình phim AI chuyên nghiệp. Hãy phân tích các đánh giá sau đây cho bộ phim "${movieTitle}".
    
    Danh sách đánh giá:
    ${reviewsText}

    Hãy trả về kết quả dưới dạng JSON theo cấu trúc sau:
    {
      "summary": "Tóm tắt ngắn gọn (khoảng 3 câu) về ý kiến chung của khán giả.",
      "sentiment": "positive" | "neutral" | "negative",
      "pros": ["Điểm mạnh 1", "Điểm mạnh 2", ...],
      "cons": ["Điểm yếu 1", "Điểm yếu 2", ...]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"] },
            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
            cons: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["summary", "sentiment", "pros", "cons"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIAnalysisResult;

  } catch (error) {
    console.error("Error analyzing reviews:", error);
    return {
      summary: "Không thể phân tích đánh giá vào lúc này. Vui lòng thử lại sau.",
      sentiment: "neutral",
      pros: [],
      cons: []
    };
  }
};

/**
 * Suggests similar movies based on the current movie.
 */
export const getSimilarMovies = async (movieTitle: string, currentGenres: string[]): Promise<string[]> => {
  const prompt = `
    Gợi ý 3 bộ phim tương tự với phim "${movieTitle}" (Thể loại: ${currentGenres.join(", ")}).
    Chỉ trả về danh sách tên phim dưới dạng mảng JSON các chuỗi (string array).
    Ví dụ: ["Phim A", "Phim B", "Phim C"]
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Error getting suggestions:", error);
    return [];
  }
};