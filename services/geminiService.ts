
import { GoogleGenAI, Type } from "@google/genai";
import type { Book } from '../types';

if (!process.env.API_KEY) {
    throw new Error("La variable d'environnement API_KEY n'est pas définie.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const bookSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "Le titre du livre."
    },
    summary: {
        type: Type.STRING,
        description: "Un bref résumé de l'histoire, d'environ 100 à 150 mots."
    },
    chapters: {
      type: Type.ARRAY,
      description: "Une liste de chapitres, chacun avec un titre et un contenu.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: {
            type: Type.STRING,
            description: "Le titre de ce chapitre."
          },
          content: {
            type: Type.STRING,
            description: "Le contenu textuel complet de ce chapitre, d'au moins 300 mots."
          }
        },
        required: ["title", "content"]
      }
    }
  },
  required: ["title", "summary", "chapters"]
};

export const generateBookContent = async (style: string, theme: string): Promise<Book> => {
  const prompt = `Génère un livre complet dans le style "${style}" sur le thème "${theme}".
Le livre doit avoir un titre percutant, un résumé d'environ 100-150 mots et exactement 3 chapitres.
Chaque chapitre doit avoir un titre et un contenu d'au moins 300 mots.
L'histoire doit être cohérente, captivante et bien écrite, en respectant le style demandé.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bookSchema,
        temperature: 0.8,
      },
    });

    const text = response.text.trim();
    const bookData = JSON.parse(text);
    
    // Validation simple
    if (!bookData.title || !bookData.summary || !Array.isArray(bookData.chapters) || bookData.chapters.length === 0) {
        throw new Error("La structure du livre généré est invalide.");
    }

    return bookData as Book;

  } catch (error) {
    console.error("Erreur lors de la génération du contenu du livre:", error);
    throw new Error("Impossible de générer le contenu du livre. Veuillez vérifier la console pour plus de détails.");
  }
};

export const generateBookCover = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '3:4',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    } else {
        throw new Error("Aucune image n'a été générée.");
    }
  } catch (error) {
      console.error("Erreur lors de la génération de la couverture:", error);
      throw new Error("Impossible de générer la couverture du livre.");
  }
};
