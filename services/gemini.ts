import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MBTIResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      mbtiCode: {
        type: Type.STRING,
        description: "The 4-letter MBTI code (e.g., INTJ, ENFP).",
      },
      content: {
        type: Type.STRING,
        description: "The response from this personality type's perspective in Korean.",
      },
      keyword: {
        type: Type.STRING,
        description: "A single, impactful Korean keyword that summarizes the core emotion, attitude, or solution of this response (e.g., '팩트폭력', '공감', '효율성', '현실파악').",
      },
    },
    required: ["mbtiCode", "content", "keyword"],
  },
};

export const fetchMBTIResponses = async (question: string): Promise<MBTIResponse[]> => {
  try {
    const prompt = `
      사용자가 다음 질문을 했습니다: "${question}"
      
      당신은 MBTI 성격 유형 전문가입니다. 
      이 질문에 대해 16가지 모든 MBTI 성격 유형(INTJ, INTP, ENTJ, ENTP, INFJ, INFP, ENFJ, ENFP, ISTJ, ISFJ, ESTJ, ESFJ, ISTP, ISFP, ESTP, ESFP)의 관점에서 각각 대답을 작성해 주세요.
      
      규칙:
      1. 각 성격 유형의 고유한 특징, 말투, 사고방식을 잘 반영해야 합니다.
      2. 대답은 한국어로 자연스럽게 작성하세요.
      3. 너무 길지 않게, 핵심을 담아 2~3문장 정도로 작성하세요.
      4. 'keyword' 필드에는 해당 답변의 핵심을 찌르는 짧고 강렬한 '한국어 단어' 하나를 적어주세요. (예: 논리, 위로, 분노, 해결책, 무관심 등)
      5. 빠짐없이 16개 유형 모두 반환해야 합니다.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text) as MBTIResponse[];
      return data;
    }
    
    throw new Error("No response generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};