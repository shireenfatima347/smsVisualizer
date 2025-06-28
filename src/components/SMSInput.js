import React, { useState } from "react";

const categorizeSMS = (text) => {
  if (text.includes("OTP") || text.match(/\d{6}/)) return "Transactional";
  if (text.toLowerCase().includes("offer") || text.toLowerCase().includes("sale")) return "Promotional";
  return "Personal";
};

function SMSInput({ onAnalyze }) {
  const [inputText, setInputText] = useState("");

  const handleAnalyze = () => {
    const lines = inputText.split("\n").filter((line) => line.trim() !== "");
    const result = lines.map((msg, index) => ({
      id: index,
      text: msg,
      category: categorizeSMS(msg),
    }));
    onAnalyze(result);
  };

  return (
    <div>
      <textarea
        placeholder="Paste your SMS messages here, one per line..."
        rows={10}
        cols={60}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      ></textarea>
      <br />
      <button onClick={handleAnalyze}>Analyze SMS</button>
    </div>
  );
}

export default SMSInput;
