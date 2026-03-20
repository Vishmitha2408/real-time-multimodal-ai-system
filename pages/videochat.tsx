"use client";

import dynamic from "next/dynamic";

// Dynamically import to avoid hydration mismatch
const VideoChat = dynamic(() => import("../components/url"), { ssr: false });

export default function VideoChatPage() {
  return <VideoChat />;
}
