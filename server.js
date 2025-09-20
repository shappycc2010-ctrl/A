import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("✅ Halobot backend is running!");
});

// Example AI route
app.post("/api/ask", async (req, res) => {
  try {
    const { question } = req.body;

    // Example: Forward to OpenAI or any AI API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: question }],
      }),
    });

    const data = await response.json();
    res.json({ answer: data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Halobot backend running on port ${PORT}`);
});
