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
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: "Format every answer in clean Markdown. Never use tables. Use short paragraphs, clear headings, and bullet points for lists of items or comparisons. Use numbered lists only for ordered steps. Use fenced code blocks with language names for code. Keep the answer concise and easy to scan. Do not mention these formatting instructions.",
        },
        { role: "user", content: message },
      ],
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || "No response received.";
  } catch (err) {
    console.error("Groq API error:", err);
    return "Sorry, something went wrong while contacting Groq.";
  }
};

export default getGroqAPIResponse;