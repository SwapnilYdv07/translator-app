const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/translate", async (req, res) => {
  const { text, language } = req.body;

  try {
    const response = await axios.get(
      `https://api.mymemory.translated.net/get?q=${text}&langpair=en|${language}`
    );

    const translatedText = response.data.responseData.translatedText;

    res.json([translatedText]);
  } catch (error) {
    console.log("ERROR:", error.message);

    res.status(500).json({
      error: "Translation failed"
    });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});