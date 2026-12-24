import "dotenv/config";
import OpenAI from "openai";

export const convertPipeTableToBullets = (text) => {
  if(!text.includes("|")) return text;

  const rows = [...text.matchAll(/\|([^|]*)\|([^|]*)\|/g)]
    .map(match => match.slice(1).map(value => value.trim()));
  const separatorIndex = rows.findIndex(([left, right]) =>
    /^:?-{3,}:?$/.test(left) && /^:?-{3,}:?$/.test(right)
  );

  if(separatorIndex < 0 || separatorIndex + 1 >= rows.length) {
    return text;
  }

  const bullets = [];
  for(const [label, detailValue] of rows.slice(separatorIndex + 1)) {
    const cleanLabel = label.replace(/^\*\*(.+)\*\*$/, "$1");
    const detail = detailValue
      .replace(/<br\s*\/?>/gi, "; ")
      .trim();

    if(!detail) continue;

    if(cleanLabel) {
      bullets.push(`- **${cleanLabel}**: ${detail}`);
    } else {
      bullets.push(`- ${detail}`);
    }
  }

  if(!bullets.length) return text;

  const tableStart = text.indexOf("|");
  const tableEnd = text.lastIndexOf("|") + 1;
  const beforeTable = text.slice(0, tableStart).trim();
  const afterTable = text.slice(tableEnd).trim();

  return [beforeTable, bullets.join("\n"), afterTable]
    .filter(Boolean)
    .join("\n\n");
};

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
          content: "Every answer must be in point format. Return only Markdown bullet points. Put each fact or detail in a separate bullet. Use nested bullets for subdetails. Never output tables, headings, paragraphs, or numbered lists outside bullets. For code, place a fenced code block inside a bullet and label the language. Keep the answer concise and easy to scan. Do not mention these formatting instructions.",
        },
        { role: "user", content: message },
      ],
      temperature: 0.7,
    });

    const reply = completion.choices[0]?.message?.content || "No response received.";
    return convertPipeTableToBullets(reply);
  } catch (err) {
    console.error("Groq API error:", err);
    return "Sorry, something went wrong while contacting Groq.";
  }
};

export default getGroqAPIResponse;