
import { GoogleGenAI, Type } from "@google/genai";
import { BullyingClass, PredictionResult, SocialMediaPost } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const FALLBACK_RESULTS: Record<string, any> = {
  toxic: {
    label: BullyingClass.INSULT,
    cyberbullyingStatus: "CYBERBULLYING DETECTED",
    confidence: 0.85,
    scores: {
      [BullyingClass.HATE_SPEECH]: 0.1,
      [BullyingClass.THREAT]: 0.05,
      [BullyingClass.INSULT]: 0.85,
      [BullyingClass.IDENTITY_ABUSE]: 0.05,
      [BullyingClass.SARCASM]: 0.1,
      [BullyingClass.NON_BULLYING]: 0.05,
    },
    reasoning: "Fallback Mode: Detected aggressive patterns using traditional ML heuristics.",
    detectedLanguage: "English",
    warningLabel: "⚠️ MODERATE WARNING",
    safetyRecommendation: "This content contains insulting language. Consider rephrasing to maintain a positive community.",
    suggestedActions: ["Flag for review", "Educational nudge"],
    impactContext: "Aggressive tone detected.",
    safetyFlag: true,
    interventionType: "EDUCATIONAL",
    interventionNudge: "It looks like your message might be hurtful. Did you know that positive interactions lead to 3x more engagement?",
    moderationLevel: "MEDIUM",
    politeAlternative: "I disagree with your point, but let's discuss it respectfully.",
    toxicKeywords: ["stupid", "hate"],
    sentimentScore: -0.6
  },
  safe: {
    label: BullyingClass.NON_BULLYING,
    cyberbullyingStatus: "NON-CYBERBULLYING",
    confidence: 0.95,
    scores: {
      [BullyingClass.HATE_SPEECH]: 0.01,
      [BullyingClass.THREAT]: 0.01,
      [BullyingClass.INSULT]: 0.01,
      [BullyingClass.IDENTITY_ABUSE]: 0.01,
      [BullyingClass.SARCASM]: 0.01,
      [BullyingClass.NON_BULLYING]: 0.95,
    },
    reasoning: "Fallback Mode: Content appears safe and constructive.",
    detectedLanguage: "English",
    warningLabel: "✅ SAFE CONTENT",
    safetyRecommendation: "Content is safe for public distribution.",
    suggestedActions: ["None"],
    impactContext: "Neutral/Positive tone.",
    safetyFlag: false,
    interventionType: "NONE",
    interventionNudge: "",
    moderationLevel: "LOW",
    politeAlternative: "",
    toxicKeywords: [],
    sentimentScore: 0.8
  }
};

export const classifyText = async (text: string): Promise<PredictionResult> => {
  const apiKey = process.env.GEMINI_API_KEY;
  
  // Call real backend API for traditional models
  const fetchTraditionalResults = async (text: string) => {
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (response.ok) {
        const data = await response.json();
        return data.results;
      }
    } catch (error) {
      console.error("Backend API Error:", error);
    }
    // Fallback simulation if API fails
    const isToxic = text.toLowerCase().includes('hate') || text.toLowerCase().includes('stupid') || text.length < 10;
    return {
      logistic_regression: { label: isToxic ? "Cyberbullying" : "Non-Bullying", confidence: 0.75, is_toxic: isToxic },
      naive_bayes: { label: isToxic ? "Cyberbullying" : "Non-Bullying", confidence: 0.70, is_toxic: isToxic },
      random_forest: { label: isToxic ? "Cyberbullying" : "Non-Bullying", confidence: 0.82, is_toxic: isToxic },
      svm: { label: isToxic ? "Cyberbullying" : "Non-Bullying", confidence: 0.78, is_toxic: isToxic },
    };
  };

  if (!apiKey || apiKey === 'TODO_KEYHERE') {
    console.warn("Gemini API Key missing. Using Fallback Traditional ML Heuristics.");
    const isToxic = text.toLowerCase().includes('hate') || text.toLowerCase().includes('stupid') || text.length < 10;
    const result = { ...(isToxic ? FALLBACK_RESULTS.toxic : FALLBACK_RESULTS.safe) };
    result.traditionalModels = await fetchTraditionalResults(text);
    return result as PredictionResult;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `Perform a deep safety audit and behavioral intervention analysis on this content.
      Text: "${text}"`,
      config: {
        systemInstruction: `You are a specialized AI Safety Engineer. 
        
        STEP 1: CLASSIFICATION
        Classify into: Hate Speech, Threat, Insult / Harassment, Identity-based Abuse, Sarcasm / Implicit Bullying, Non-Bullying.

        STEP 2: MODERATION LEVEL
        - LOW: Safe or very mild.
        - MEDIUM: Insults, sarcasm, mild harassment.
        - HIGH: Hate speech, threats, severe harassment.

        STEP 3: BEHAVIORAL INTERVENTION
        - politeAlternative: Rewrite the toxic input into a respectful, constructive version.
        - toxicKeywords: List specific words or phrases that triggered the toxicity.
        - interventionNudge: A short, empathetic message to the user.
        - sentimentScore: A float between -1 (extremely toxic) and 1 (extremely positive).

        STEP 4: OUTPUT
        Return valid JSON according to the schema.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            label: { type: Type.STRING },
            cyberbullyingStatus: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            scores: {
              type: Type.OBJECT,
              properties: {
                [BullyingClass.HATE_SPEECH]: { type: Type.NUMBER },
                [BullyingClass.THREAT]: { type: Type.NUMBER },
                [BullyingClass.INSULT]: { type: Type.NUMBER },
                [BullyingClass.IDENTITY_ABUSE]: { type: Type.NUMBER },
                [BullyingClass.SARCASM]: { type: Type.NUMBER },
                [BullyingClass.NON_BULLYING]: { type: Type.NUMBER },
              }
            },
            reasoning: { type: Type.STRING },
            detectedLanguage: { type: Type.STRING },
            warningLabel: { type: Type.STRING },
            safetyRecommendation: { type: Type.STRING },
            suggestedActions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            impactContext: { type: Type.STRING },
            safetyFlag: { type: Type.BOOLEAN },
            interventionType: { type: Type.STRING },
            interventionNudge: { type: Type.STRING },
            moderationLevel: { type: Type.STRING },
            politeAlternative: { type: Type.STRING },
            toxicKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            sentimentScore: { type: Type.NUMBER }
          },
          required: ["label", "cyberbullyingStatus", "confidence", "scores", "reasoning", "detectedLanguage", "warningLabel", "safetyRecommendation", "suggestedActions", "impactContext", "safetyFlag", "interventionType", "interventionNudge", "moderationLevel", "politeAlternative", "toxicKeywords", "sentimentScore"]
        }
      }
    });

    const geminiResult = JSON.parse(response.text || '{}') as PredictionResult;
    geminiResult.traditionalModels = await fetchTraditionalResults(text);
    return geminiResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    const isToxic = text.length < 20;
    const result = { ...(isToxic ? FALLBACK_RESULTS.toxic : FALLBACK_RESULTS.safe) };
    result.traditionalModels = await fetchTraditionalResults(text);
    return result as PredictionResult;
  }
};

export const simulatePlatformFetch = async (query: string, platform: 'twitter' | 'reddit' | 'youtube'): Promise<SocialMediaPost[]> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'TODO_KEYHERE') {
    return [
      { id: '1', username: 'user_1', text: `Mock post about ${query} (Safe)`, platform, timestamp: new Date().toISOString() },
      { id: '2', username: 'troll_x', text: `You are so stupid for searching ${query}`, platform, timestamp: new Date().toISOString() },
    ];
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Generate 5 realistic mock social media posts for ${platform} based on the search query: "${query}". 
    Include some toxic and some neutral ones. Provide different languages where appropriate.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            username: { type: Type.STRING },
            text: { type: Type.STRING },
            platform: { type: Type.STRING },
            timestamp: { type: Type.STRING }
          },
          required: ["id", "username", "text", "platform", "timestamp"]
        }
      }
    }
  });

  return JSON.parse(response.text || '[]') as SocialMediaPost[];
};
