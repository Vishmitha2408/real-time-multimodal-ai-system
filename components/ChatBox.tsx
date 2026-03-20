"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

type Message = {
  text: string;
  sender: "user" | "bot";
  time: string;
};

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll on new message
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const speak = (text: string) => {
    if (!voiceEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  const sendMessage = async (messageToSend: string) => {
    if (!messageToSend.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [
      ...prev,
      { text: messageToSend, sender: "user", time },
    ]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: messageToSend }),
      });

      const data = await res.json();
      const reply = data.answer || "No response from server.";

      setMessages((prev) => [
        ...prev,
        { text: reply, sender: "bot", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
      speak(reply);
    } catch (err) {
      console.error("Error communicating with server:", err);
      const errorMsg = "Failed to get response.";
      setMessages((prev) => [
        ...prev,
        { text: errorMsg, sender: "bot", time },
      ]);
      speak(errorMsg);
    }

    setLoading(false);
    setInput("");
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser doesn't support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);

    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      sendMessage(transcript);
    };

    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognition.start();
    recognitionRef.current = recognition;
  };

  const handleTextSend = () => sendMessage(input);
  const toggleVoice = () => setVoiceEnabled((prev) => !prev);

  return (
    <div className="max-w-xl mx-auto p-4">
      {/* Message list */}
      <div className="bg-gray-100 text-black p-4 rounded-md h-96 overflow-y-auto mb-4 flex flex-col space-y-2">
        {messages.map((msg, idx) => {
          const alignment = msg.sender === "bot" ? "self-start" : "self-end";
          const bgColor = msg.sender === "bot" ? "bg-gray-200" : "bg-blue-100";

          return (
            <div
              key={idx}
              className={`max-w-[75%] ${alignment} px-4 py-2 rounded-lg text-sm ${bgColor} animate-fadeIn transition-all duration-300`}
            >
              <p>{msg.sender === "bot" ? "🤖" : "🧑"}: {msg.text}</p>
              <p className="text-xs text-gray-500 text-right mt-1">{msg.time}</p>
            </div>
          );
        })}

        {/* Typing animation */}
        {loading && (
          <div className="self-start animate-pulse text-sm bg-gray-200 text-black px-4 py-2 rounded-lg max-w-[75%]">
            <div className="flex gap-1 text-lg">
              <span className="animate-bounce">.</span>
              <span className="animate-bounce delay-75">.</span>
              <span className="animate-bounce delay-150">.</span>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Text input and send */}
      <div className="flex gap-2 mb-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="bg-white text-black placeholder:text-gray-500"
        />
        <Button onClick={handleTextSend}>Send</Button>
      </div>

      {/* Voice controls */}
      <div className="flex gap-2">
        <Button
          onClick={startListening}
          className={isRecording ? "bg-red-500 text-white" : ""}
        >
          🎙️ {isRecording ? "Listening..." : "Speak"}
        </Button>
        <Button variant="secondary" onClick={toggleVoice}>
          {voiceEnabled ? "🔊 Voice On" : "🔇 Voice Off"}
        </Button>
      </div>
    </div>
  );
}
