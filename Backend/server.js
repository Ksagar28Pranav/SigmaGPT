import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = 8080;
let databaseConnection;

app.use(express.json());
app.use(cors());

const connectDB = async() => {
    if(!databaseConnection) {
        databaseConnection = mongoose.connect(process.env.MONGODB_URI)
            .then(() => {
                console.log("Connected with Database!");
            })
            .catch((err) => {
                databaseConnection = undefined;
                throw err;
            });
    }

    return databaseConnection;
}

app.use(async(req, res, next) => {
    try {
        await connectDB();
        next();
    } catch(err) {
        console.error("Failed to connect with Db", err);
        res.status(500).json({error: "Database unavailable"});
    }
});

app.use("/api", chatRoutes);

if(!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`server running on ${PORT}`);
    });
}

export default app;

// app.post("/test", async (req, res) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{
//                 role: "user",
//                 content: req.body.message
//             }]
//         })
//     };

//     try {
//         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
//         const data = await response.json();
//         //console.log(data.choices[0].message.content); //reply
//         res.send(data.choices[0].message.content);
//     } catch(err) {
//         console.log(err);
//     }
// });

