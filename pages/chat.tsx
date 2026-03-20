"use client";

import ChatBox from "@/components/ChatBox";
import { FaRobot } from "react-icons/fa";
import Link from "next/link";

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-[#111418] text-white p-6">
      <div className="flex items-center justify-between border-b border-gray-600 pb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaRobot /> IntelliChat
        </h1>
        <Link href="/dashboard" className="text-sm underline">← Back to Dashboard</Link>
      </div>

      <div className="mt-6">
        <ChatBox />
      </div>
    </div>
  );
}
