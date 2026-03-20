'use client';
import { useState } from 'react';
import Sentiment from 'sentiment';

const sentiment = new Sentiment();

export default function EmotionSuggest() {
  const [text, setText] = useState('');
  const [emotion, setEmotion] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const analyzeEmotion = () => {
    const result = sentiment.analyze(text);
    let mood = 'neutral';
    if (result.score > 1) mood = 'positive';
    else if (result.score < -1) mood = 'negative';

    setEmotion(mood);

    let suggest = [];
    if (mood === 'positive') {
      suggest = [
        'https://www.youtube.com/watch?v=KxGRhd_iWuE', // Motivational
        'https://www.google.com/search?q=how+to+stay+motivated',
      ];
    } else if (mood === 'negative') {
      suggest = [
        'https://www.youtube.com/watch?v=ZToicYcHIOU', // Meditation
        'https://www.google.com/search?q=ways+to+cheer+up',
      ];
    } else {
      suggest = [
        'https://www.youtube.com/results?search_query=learn+something+new+today',
        'https://www.google.com/search?q=interesting+topics+to+explore',
      ];
    }

    setSuggestions(suggest);
  };

  return (
    <div className="my-6 p-4 border rounded bg-yellow-50">
      <h2 className="text-xl font-semibold mb-2">🧠 Emotion Analyzer</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message or your current mood..."
        className="w-full p-2 border rounded"
        rows={3}
      />
      <button
        onClick={analyzeEmotion}
        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Analyze Emotion
      </button>

      {emotion && (
        <div className="mt-4">
          <p className="font-medium">Detected Emotion: <span className="italic">{emotion}</span></p>
          <ul className="list-disc list-inside mt-2 text-blue-700">
            {suggestions.map((link, i) => (
              <li key={i}>
                <a href={link} target="_blank" rel="noopener noreferrer" className="underline">
                  {link.includes('youtube') ? '🎥 YouTube Resource' : '🔍 Google Search'}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
