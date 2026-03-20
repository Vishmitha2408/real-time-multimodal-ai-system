// components/Sidebar.tsx
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 h-full p-4 fixed left-0 top-16 overflow-y-auto">
      <nav className="flex flex-col gap-4">
        <Link href="/" className="hover:text-blue-400">💬 Chat</Link>
        <Link href="/pdf" className="hover:text-blue-400">📄 PDF to Text</Link>
        <Link href="/youtube" className="hover:text-blue-400">📹 Video Transcriber</Link>
        <Link href="/emotion" className="hover:text-blue-400">😊 Emotion Analyzer</Link>
      </nav>
    </aside>
  );
}
