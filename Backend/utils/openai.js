import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],
      tools: [{ google_search: {} }],
    }),
  };

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      options
    );
    const data = await response.json();

    if (!response.ok || data.error) {
      console.error("Gemini API error:", data.error || data);
      return "Sorry, I couldn't generate a response right now.";
    }

    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
  } catch (err) {
    console.error("Gemini fetch error:", err);
    return "Sorry, something went wrong while contacting Gemini.";
  }
};

export default getOpenAIAPIResponse;