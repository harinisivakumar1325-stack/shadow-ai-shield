import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const scanText = async () => {
    if (!text.trim()) {
      alert("Please paste some text");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/scan", {
        text: text,
      });
      setResult(res.data);
    } catch (err) {
      alert("Error connecting to backend");
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🛡️ Shadow AI Shield</h1>
      <p>Paste content before using AI tools and check if it's safe.</p>

      <textarea
        rows="10"
        cols="80"
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <button onClick={scanText}>
        {loading ? "Scanning..." : "Scan for Risk"}
      </button>

      <br /><br />

      {result && (
        <div style={{ border: "1px solid black", padding: "15px" }}>
          <h3>Result:</h3>
          <p><b>Risk Level:</b> {result.risk}</p>
          <p><b>Categories:</b> {result.categories?.join(", ")}</p>
          <p><b>Explanation:</b> {result.explanation}</p>
        </div>
      )}
    </div>
  );
}

export default App;