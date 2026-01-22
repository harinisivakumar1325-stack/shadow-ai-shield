import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/scan", async (req, res) => {
  const { text } = req.body;

  // TEMP FAKE AI LOGIC (we'll replace with Gemini next step)
  let risk = "SAFE";
  let categories = [];
  let explanation = "No sensitive data detected.";

  if (text.includes("@") || text.match(/\d{10}/)) {
    risk = "HIGH";
    categories = ["PII"];
    explanation = "Detected email or phone number.";
  }

  if (text.toLowerCase().includes("password") || text.toLowerCase().includes("api key")) {
    risk = "HIGH";
    categories.push("CREDENTIALS");
    explanation = "Detected possible secret or password.";
  }

  res.json({
    risk,
    categories,
    explanation
  });
});

app.get("/", (req, res) => {
  res.send("Shadow AI Shield Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});