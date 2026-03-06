import { redirect } from "next/navigation";

import VoiceInterviewer from "@/components/Agent";
import Navbar from "@/components/Navbar";
import { getSessionById } from "@/lib/actions/general.action";

const SessionDetails = async ({ params }: RouteParams) => {
  const { id } = await params;

  const sessionData = await getSessionById(id);
  if (!sessionData) redirect("/");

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
            sessionId={id}
            mode="interview"
            queryList={sessionData.queryList}
            setupContext={{
              targetRole: sessionData.targetRole,
              companyType: sessionData.companyType,
              interviewType: sessionData.interviewType,
              codingRound: sessionData.codingRound,
              difficulty: sessionData.difficulty,
              detectedSkills: sessionData.detectedSkills,
              keyTechnologies: sessionData.keyTechnologies,
              experienceLevel: sessionData.experienceLevel,
              resumeText: sessionData.resumeText,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SessionDetails;
