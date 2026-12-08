



import React, { useState } from "react";

export default function CsvBox({ label, fileName }) {
  const [text, setText] = useState("");

 const API_BASE = process.env.REACT_APP_BE_URL || "";

const handleUpload = async () => {
  const response = await fetch(
    `${API_BASE}/api/file/upload/${encodeURIComponent(fileName)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ content: text }),
    }
  );

  if (!response.ok) {
    alert(`Upload failed: ${response.status}`);
    return;
  }

  alert(`${fileName} updated`);

  const event = new CustomEvent("csvUpdated", { detail: { fileName } });
  window.dispatchEvent(event);
};

const handleDownload = () => {
  window.location.href =
    `${API_BASE}/api/file/${encodeURIComponent(fileName)}`;
};

  return (
    <div style={{ display: "flex", marginBottom: "10px" }}>
      {/* Left box (textarea) */}
      <div style={{ width: "700px", border: "1px solid black" }}>
        <textarea
          rows={3}
          placeholder={`Paste ${label} CSV here...`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            padding: "4px",
            fontFamily: "monospace",
            fontSize: "0.85rem",
          }}
        />
      </div>

      {/* Right box (buttons) */}
      <div style={{ width: "100px", display: "flex", flexDirection: "column" }}>
        <button
          onClick={handleUpload}
          style={{
            border: "2px solid black",
            marginBottom: "5px",
            padding: "8px",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          Upload
        </button>
        <button
          onClick={handleDownload}
          style={{
            border: "2px solid black",
            padding: "8px",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          Download File
        </button>
      </div>
    </div>
  );
}
