import { GoogleGenAI, Type } from "@google/genai";
import type { Course } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const courseSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A catchy, motivational title for the 5-minute study course."
    },
    introduction: {
      type: Type.STRING,
      description: "A brief, engaging introduction (2-3 sentences) to the study guide."
    },
    subjects: {
      type: Type.ARRAY,
      description: "An array of subjects covered in the course.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "The name of the subject (e.g., Physics, Math, Chemistry, Biology)."
          },
          tips: {
            type: Type.ARRAY,
            description: "An array of 3-4 essential, actionable study tips for the subject.",
            items: {
              type: Type.STRING
            }
          },
          learning_objectives: {
            type: Type.ARRAY,
            description: "An array of 2-3 key learning objectives for the subject.",
            items: {
              type: Type.STRING
            }
          },
          assessment_methods: {
            type: Type.ARRAY,
            description: "An array of 2-3 suggested methods to self-assess understanding of the subject.",
            items: {
              type: Type.STRING
            }
          }
        },
        required: ["name", "tips", "learning_objectives", "assessment_methods"]
      }
    }
  },
  required: ["title", "introduction", "subjects"]
};

export const generateCourse = async (): Promise<Course> => {
  const prompt = `
    You are an expert academic advisor and motivational coach. 
    Your task is to create a concise and effective 5-minute study course outline for both engineering and medical students.
    The course must cover how to study four key subjects: Physics, Math, Chemistry, and Biology.

    The output must be a JSON object that strictly adheres to the provided schema.

    The tone should be motivational, encouraging, and highly practical. Focus on high-yield study techniques and mindset shifts that can be understood and applied quickly.

    For each subject, provide:
    - 3-4 essential, actionable study tips.
    - 2-3 key learning objectives.
    - 2-3 simple self-assessment methods to check understanding.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: courseSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const courseData: Course = JSON.parse(jsonText);
    
    if (!courseData.title || !courseData.introduction || !courseData.subjects || courseData.subjects.length === 0) {
        throw new Error("Received malformed data from API.");
    }

    return courseData;
  } catch (error) {
    console.error("Error generating course from Gemini API:", error);
    throw new Error("Failed to fetch or parse course data from the AI model.");
  }
};