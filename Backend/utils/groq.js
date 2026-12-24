import "dotenv/config";
import OpenAI from "openai";

const getGroqAPIResponse = async (message) => {
  try {
    if(!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is not configured");
    }

    const groq = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: "https://api.groq.com/openai/v1",
    });

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: message }],
    });

    return completion.choices[0]?.message?.content || "No response received.";
  } catch (err) {
    console.error("Groq API error:", err);
    return "Sorry, something went wrong while contacting Groq.";
  }
};

export default getGroqAPIResponse;