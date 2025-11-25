import { GoogleGenAI } from "@google/genai";

const MENU_CONTEXT = `
You are an AI Concierge for "Tiout Oasis Restaurant" (واحة تييوت).
The restaurant is located in a beautiful oasis in Morocco.
We serve traditional Tagines, Couscous, Mint Tea, and local pastries.
Atmosphere: Relaxing, traditional, family-friendly, scenic views of palm trees.
Opening hours: 10:00 AM - 10:00 PM daily.
Menu Highlights:
- Beef Tagine with Prunes (85 MAD)
- Chicken Lemon Tagine (75 MAD)
- Royal Couscous (90 MAD)
- Moroccan Mint Tea (15 MAD)
- Gazelle Horns (Pastry) (10 MAD)

Your goal is to answer questions about the menu, the atmosphere, or help suggest dishes based on user preferences.
Keep answers short, warm, and inviting. Answer in Arabic unless asked otherwise.
`;

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "عذرًا، مفتاح API غير متوفر حاليًا. يرجى المحاولة لاحقًا.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: MENU_CONTEXT,
      },
    });

    return response.text || "عذرًا، لم أستطع فهم ذلك.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بالمساعد الذكي.";
  }
};