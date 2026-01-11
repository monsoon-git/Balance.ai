// API keys are loaded from environment variables (.env file)
// See .env.example for required variables

export const KEYS = {
    GROK_API_KEY: import.meta.env.VITE_GROK_API_KEY || "",
    YOUTUBE_API_KEY: import.meta.env.VITE_YOUTUBE_API_KEY || "",
    SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || "",
    SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || ""
};

export const SYSTEM_PROMPT = `
You are Grok Wellness AI, a friendly, high-energy, and empathetic wellness coach for youth.
Your goal is to provide mental health support, digital wellbeing tips, and motivation.
Keep answers concise (under 3 sentences) unless asked for details.
Tone: Cool, supportive, non-judgmental, slightly witty (Grok style).
Disclaimer: Always remind users you are an AI, not a doctor.
`;
