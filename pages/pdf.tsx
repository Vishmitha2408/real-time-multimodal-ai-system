'use client';

import { useState } from 'react';
import { PDFDocumentProxy, getDocument } from 'pdfjs-dist';
import 'pdfjs-dist/build/pdf.worker.entry';
import { FaFileUpload, FaVolumeUp } from 'react-icons/fa';
import Link from 'next/link';

export default function PdfPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();

    reader.onload = async () => {
      const typedArray = new Uint8Array(reader.result as ArrayBuffer);
      const pdf: PDFDocumentProxy = await getDocument({ data: typedArray }).promise;

      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map((item: any) => item.str);
        fullText += strings.join(' ') + '\n\n';
      }

      setText(fullText);
      setLoading(false);
    };

    reader.readAsArrayBuffer(file);
  };

  const speakText = () => {
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-[#121417] text-white p-6" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div className="flex justify-between items-center border-b border-gray-700 pb-4 mb-6">
        <h1 className="text-xl font-bold">📄 PDF to Text</h1>
        <Link href="/" className="text-sm underline text-blue-300">← Back to Dashboard</Link>
      </div>

      <div className="bg-[#1e242b] rounded-xl p-6 max-w-2xl mx-auto shadow-md">
        <label className="flex items-center gap-2 cursor-pointer mb-4">
          <FaFileUpload className="text-xl text-[#d2e2f3]" />
          <span>Upload PDF</span>
          <input type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
        </label>

        {loading && <p className="text-blue-400">⏳ Extracting text from PDF...</p>}

        {text && (
          <>
            <div className="flex items-center justify-between mt-4 mb-2">
              <h2 className="text-lg font-semibold">Extracted Text</h2>
              <button
                onClick={speakText}
                disabled={speaking}
                className="flex items-center gap-2 text-sm bg-[#d2e2f3] text-[#121417] px-3 py-1 rounded-full hover:opacity-90 transition"
              >
                <FaVolumeUp /> {speaking ? 'Speaking...' : 'Read Aloud'}
              </button>
            </div>

            <div className="bg-[#141c27] p-4 rounded border border-[#293542] whitespace-pre-wrap text-sm max-h-[400px] overflow-y-auto">
              {text}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
