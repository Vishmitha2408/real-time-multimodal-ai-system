'use client';

import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function EmotionPage() {
  const [user, setUser] = useState<any>(null);
  const [emotion, setEmotion] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [googleUrl, setGoogleUrl] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) setUser(user);
    });
    return () => unsub();
  }, []);

  const handleEmotionSubmit = () => {
    if (!emotion.trim()) return;
    const query = encodeURIComponent(`${emotion} motivation video`);
    setYoutubeUrl(`https://www.youtube.com/results?search_query=${query}`);
    setGoogleUrl(`https://www.google.com/search?q=${query}`);
  };

  if (!user) return <div className="text-center pt-20 text-white">🔒 Checking authentication...</div>;

  return (
    <div className="bg-[#121417] text-white min-h-screen" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <Header user={user} />
      <Sidebar />

      <main className="ml-64 pt-24 px-6">
        <h2 className="text-center text-4xl font-bold text-blue-400 mb-2">🎭 Emotion Analyzer</h2>
        <p className="text-center text-sm text-gray-400 mb-4">
          Feeling something? Type your emotion and let me help you find support.
        </p>

        <div className="bg-gray-800 p-6 rounded shadow text-center max-w-xl mx-auto mb-12">
          <input
            type="text"
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            placeholder="e.g. sad, happy, anxious"
            className="w-full p-3 rounded bg-[#2a2f36] text-white border border-gray-600 focus:outline-none mb-4"
          />
          <button
            onClick={handleEmotionSubmit}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold"
          >
            Show Me Resources
          </button>

          {youtubeUrl && (
            <div className="mt-6 space-y-2">
              <p className="text-sm text-gray-400">Here are some helpful links:</p>
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline block">
                🔗 YouTube Results
              </a>
              <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline block">
                🔗 Google Search
              </a>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
