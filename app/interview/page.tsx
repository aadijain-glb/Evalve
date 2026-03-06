"use client";

import { useState, useEffect } from "react";
import VoiceInterviewer from "@/components/Agent";
import Navbar from "@/components/Navbar";

export default function InterviewPage() {
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);

  useEffect(() => {
    document.body.style.overflowY = "hidden";
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen relative bg-[#f5f0e8] noise-bg" style={{ overflowY: "hidden", height: "100vh" }}>
      <Navbar />

      {/* Hero Text */}
      <div className="text-center space-y-3 px-16 pt-28 pb-4 max-w-7xl mx-auto relative z-10">
        <h1 className="text-6xl font-bold text-[#1a1a1a] tracking-tight">
          Practice. <span className="text-[#16a34a]">Improve.</span> Get Hired.
        </h1>
        <p className="text-[#6b6b6b] text-sm font-mono-accent">Voice-powered AI mock interview • Real-time feedback</p>
      </div>

      {/* Main Content */}
      <div className="px-40 pb-10 pt-6 max-w-7xl mx-auto relative z-10">
        <div className="max-w-6xl mx-auto mb-12">
          <VoiceInterviewer
            candidateName="Guest User"
            userId="guest"
            mode="generate"
            autoStart={isInterviewStarted}
          />
        </div>
      </div>
    </div>
  );
}
