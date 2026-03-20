'use client';

import { useEffect, useState } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

interface ChatEntry {
  question: string;
  answer: string;
  timestamp?: any;
}

export default function ChatHistory() {
  const [history, setHistory] = useState<ChatEntry[]>([]);

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    const q = query(
      collection(db, 'chatHistory'),
      where('uid', '==', uid),
      orderBy('timestamp', 'desc')
    );

    // 👇 Realtime listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data() as ChatEntry);
      setHistory(data);
    });

    // Cleanup on unmount
    return () => unsubscribe();
  }, []);

  return (
    <div className="my-6 p-4 border rounded bg-gray-100">
      <h2 className="text-lg font-semibold mb-2">📜 Chat History</h2>
      <ul className="text-sm space-y-2 max-h-48 overflow-y-auto">
        {history.map((item, i) => (
          <li key={i}>
            <strong>🧑: </strong>{item.question}<br />
            <strong>🤖: </strong>{item.answer}
          </li>
        ))}
      </ul>
    </div>
  );
}
