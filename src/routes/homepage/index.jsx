import React from "react";
import HeroSection from "./heroSection";
import ConversationalAIAgents from "./conversationalAIAgents";
import UseCasesByIndustry from "./useCasesByIndustry";
import VoiceAgentShowcaseSection from "./voiceAgentShowcaseSection";
import CalculatorRoi from "./calculatorRoi";
import TrustSecurityCenter from "./trustSecurityCenter";

export default function Homepage() {
  return (
    <div>
      <HeroSection />
      <VoiceAgentShowcaseSection />
      <UseCasesByIndustry />
      <ConversationalAIAgents />
      <CalculatorRoi/>
      <TrustSecurityCenter/>
    </div>
  );
}
