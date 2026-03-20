"use client";

import { useState } from "react";
import { FaFilePdf } from "react-icons/fa";
import { Button } from "./ui/button";

export default function PdfToText() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleExtractText = async () => {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("pdf", file);

    try {
      const response = await fetch("http://localhost:5002/api/extract-text", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setText(data.text || "No text found in PDF");

      const utterance = new SpeechSynthesisUtterance(data.text);
      speechSynthesis.speak(utterance);
    } catch (error) {
      console.error("PDF Extraction Error:", error);
      setText("Failed to extract text.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#111418] text-white p-6" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <FaFilePdf className="text-3xl text-[#d2e2f3]" />
          <h2 className="text-2xl font-bold">PDF to Text</h2>
        </div>

        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="mb-4 bg-[#1e242b] p-2 rounded w-full"
        />

        <Button
          onClick={handleExtractText}
          disabled={loading || !file}
          className="bg-[#d2e2f3] text-[#121417] font-semibold py-2 px-4 rounded mb-6"
        >
          {loading ? "Extracting..." : "Extract Text & Speak"}
        </Button>

        {text && (
          <div className="bg-[#1e242b] p-4 rounded text-sm whitespace-pre-wrap border border-gray-600">
            {text}
          </div>
        )}
      </div>
    </div>
  );
}
