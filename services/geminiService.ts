import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyReport = async (studentName: string, rawNotes: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("API Key not found");
    return "Servizio AI non disponibile (API Key mancante).";
  }

  try {
    const prompt = `
      Sei un assistente per maestre d'asilo.
      Il tuo compito è scrivere un breve "Diario di Bordo" per i genitori del bambino.
      
      Nome Bambino: ${studentName}
      Note grezze della giornata: "${rawNotes}"
      
      Genera un messaggio cortese, rassicurante e professionale in italiano, riassumendo le attività o lo stato del bambino basandoti sulle note. 
      Usa un tono dolce ma formale. Massimo 3 frasi.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Impossibile generare il report al momento.";
  } catch (error) {
    console.error("Error generating report:", error);
    return "Errore nella generazione del report.";
  }
};