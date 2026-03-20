'use client';

import { useState } from 'react';
import { FaVolumeUp } from 'react-icons/fa';
import Link from 'next/link';

export default function VideoTranscriber() {
  const [url, setUrl] = useState('');
  const [task, setTask] = useState<'translate' | 'transcribe'>('translate');
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const handleTranscribe = async () => {
    if (!url.trim()) return alert('Please enter a YouTube URL');
    setTranscript('');
    setLoading(true);

    try {
      const res = await fetch('/api/transcribe-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, task }),
      });

      const data = await res.json();
      if (!res.ok) {
        setTranscript('Error: ' + data.error);
        return;
      }

      setTranscript(data.text);
    } catch (err) {
      console.error('Fetch error:', err);
      setTranscript('Error: Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  const speakText = () => {
    if (!transcript) return;
    const utterance = new SpeechSynthesisUtterance(transcript);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-[#121417] text-white p-6 font-sans">
      <div className="flex justify-between items-center border-b border-gray-700 pb-4 mb-6">
        <h1 className="text-xl font-bold">🎬 YouTube Video Transcriber</h1>
        <Link href="/" className="text-sm underline text-blue-300">← Back</Link>
      </div>

      <div className="bg-[#1e242b] rounded-xl p-6 max-w-3xl mx-auto shadow-md">
        <label className="block text-sm mb-2 font-semibold">Enter YouTube Video URL:</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          className="w-full p-3 rounded bg-[#2a2f36] text-white border border-gray-600 focus:outline-none mb-4"
        />

        <div className="flex gap-4 mb-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" value="translate" checked={task === 'translate'} onChange={() => setTask('translate')} />
            Translate to English
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" value="transcribe" checked={task === 'transcribe'} onChange={() => setTask('transcribe')} />
            Original Language
          </label>
        </div>

        <button
          onClick={handleTranscribe}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-bold transition"
        >
          {loading ? 'Transcribing...' : 'Transcribe'}
        </button>

        {transcript && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">Transcript:</h2>
              <button
                onClick={speakText}
                disabled={speaking}
                className="flex items-center gap-2 text-sm bg-[#d2e2f3] text-[#121417] px-3 py-1 rounded-full hover:opacity-90 transition"
              >
                <FaVolumeUp /> {speaking ? 'Speaking...' : 'Read Aloud'}
              </button>
            </div>
            <div className="bg-[#141c27] p-4 rounded border border-[#293542] whitespace-pre-wrap text-sm max-h-[400px] overflow-y-auto">
              {transcript}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
