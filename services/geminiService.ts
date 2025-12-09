import { GoogleGenAI, Type } from "@google/genai";
import { PlantInfo } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PROMPT_TEXT = `
你是一位专业的植物学家。请识别图片中的植物，并用中文提供以下详细信息：
1. 植物名称 (Common Name)
2. 学名 (Scientific Name)
3. 全景介绍 (Comprehensive Description) - 简要介绍植物的起源、外观特征和用途。
4. 生物习性 (Biological Habits) - 光照、温度、水分、土壤等偏好。
5. 培养方法 (Cultivation Methods) - 如何种植、施肥、修剪和繁殖。
6. 注意事项 (Precautions) - 是否有毒、是否可食用、对宠物是否安全等重要警告。

请严格按照 JSON 格式返回结果。
`;

export const identifyPlant = async (base64Image: string): Promise<PlantInfo> => {
  try {
    // Clean base64 string if it contains the header
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming jpeg for simplicity, API is flexible
              data: cleanBase64,
            },
          },
          {
            text: PROMPT_TEXT,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "植物的通用中文名称" },
            scientificName: { type: Type.STRING, description: "植物的拉丁学名" },
            description: { type: Type.STRING, description: "植物的全景介绍" },
            habits: { type: Type.STRING, description: "植物的生物习性" },
            cultivation: { type: Type.STRING, description: "植物的培养方法" },
            precautions: { type: Type.STRING, description: "注意事项及可食用性" },
          },
          required: ["name", "scientificName", "description", "habits", "cultivation", "precautions"],
        },
      },
    });

    if (!response.text) {
      throw new Error("No text response received from Gemini.");
    }

    const data = JSON.parse(response.text) as PlantInfo;
    return data;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("识别失败，请稍后重试或尝试更换清晰的图片。");
  }
};
