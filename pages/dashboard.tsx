'use client';

import Link from "next/link";
import { useEffect, useState, ReactNode } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { FaFilePdf, FaVideo, FaSmile, FaRobot } from "react-icons/fa";
import { auth as firebaseAuth } from "@/lib/firebase";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  //  Redirect to login if not logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
      if (!user) {
        router.push('/login'); // 👈 Redirect if not authenticated
      } else {
        setUser(user);
      }
    });
    return () => unsubscribe();
  }, [router]);

  //  Logout and redirect to login
  const handleLogout = async () => {
    try {
      await signOut(firebaseAuth);
      router.push('/login'); // 👈 Redirect after logout
    } catch (error: any) {
      alert("Logout failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#111418] text-white font-[Manrope] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#111418] flex items-center justify-between px-6 py-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">IntelliSolution</h1>
        <button onClick={handleLogout} className="text-sm underline">Logout</button>
      </header>

      {/* Welcome Text */}
      <div className="text-center mt-6 mb-4">
        <h2 className="text-2xl font-semibold">Welcome to IntelliSolution</h2>
        <p className="text-gray-400">Choose one of the services below</p>
      </div>

      {/* Enlarged Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-6 pb-16">
        <FeatureCard
          icon={<FaFilePdf className="text-6xl text-white mb-6" />}
          title="PDF to Text"
          desc="Upload a PDF and extract the content as readable text with speech."
          href="/pdf"
          className="bg-red-700"
        />
        <FeatureCard
          icon={<FaVideo className="text-6xl text-white mb-6" />}
          title="Video Transcription"
          desc="Paste a video URL and get its audio transcribed to text."
          href="/videochat"
          className="bg-indigo-700"
        />
        <FeatureCard
          icon={<FaSmile className="text-6xl text-white mb-6" />}
          title="Emotion Detection"
          desc="Talk to the AI and it will detect your emotion from your voice."
          href="/emotion"
          className="bg-teal-700"
        />
        <FeatureCard
          icon={<FaRobot className="text-6xl text-white mb-6" />}
          title="AI Chatbot"
          desc="Ask anything, get answers instantly using IntelliChat."
          href="/chat"
          className="bg-purple-700"
        />
      </div>

      {/* XXL Suggestion Strip */}
      <div className="overflow-hidden bg-[#1a1f24] py-10 group mt-10">
        <div className="flex animate-slide gap-8 w-max group-hover:[animation-play-state:paused] px-8">
          {[
            "Plan a ‘mental health day’ to help me relax",
            "I want a noise-canceling headset for long flights",
            "Help me pick an outfit that will look good on camera",
            "Write an email to request a quote from local plumbers",
            "Explain nostalgia to a kindergartener",
            "Plan a trip to experience Seoul like a local",
            "Create a content calendar for a TikTok account",
            "Test my knowledge on ancient civilizations",
            "How are oil prices impacting global energy markets",
            "Help me study vocabulary for a college entrance exam",
          ].map((text, idx) => (
            <div
              key={idx}
              className="min-w-[600px] max-w-[620px] bg-[#2b2f34] text-white px-8 py-10 rounded-3xl shadow-2xl text-xl font-bold hover:bg-[#3a3e45] transition-all cursor-pointer"
            >
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-gray-700 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} IntelliSolution. Built with ❤️ by Vishmitha R K.
      </footer>
    </div>
  );
}

// Enlarged Feature Card
function FeatureCard({
  icon,
  title,
  desc,
  href,
  className,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
  href: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl p-10 h-[320px] w-full flex flex-col items-center text-center shadow-2xl transition-transform hover:scale-105 ${className}`}
    >
      {icon}
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-white/90 mb-6 text-base">{desc}</p>
      <Link
        href={href}
        className="bg-white text-black font-semibold py-2 px-6 rounded-full"
      >
        Go
      </Link>
    </div>
  );
}
