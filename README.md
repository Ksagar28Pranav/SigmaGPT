# SigmaGPT
A MERN based ChatGPT replica implemented from scratch using OpenAI.

## Deploy to Vercel

1. Import this repository in Vercel.
2. Keep the project root as the repository root.
3. Add these environment variables in Vercel:
   - `MONGODB_URI`: your MongoDB connection string
   - `GEMINI_API_KEY`: your Gemini API key
4. Deploy. Vercel will build the Vite frontend and run the Express backend as a serverless function.

The frontend calls `/api`, so no frontend API URL is required.
