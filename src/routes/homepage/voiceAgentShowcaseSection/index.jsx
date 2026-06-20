import React from "react";
import customer from "../../../assets/images/customer.png";
import testAgent from "../../../assets/images/test-agent.png";
import support from "../../../assets/images/support.png";

export default function VoiceAgentShowcaseSection() {
  return (
    <div className="bg-black py-[90px] rounded-3xl h-full">
      <div className="max-w-1464px mx-auto px-5">
        <div className="pb-[60px]">
          <h2
            className="text-white text-center text-[55px] font-extrabold leading-[65px] font-outfit mb-5 animate__animated animate__fadeInUp wow"
            data-wow-offset="100"
          >
            Human - Like AI Voice Agents by CallIntel
          </h2>
          <p
            className="text-white text-center max-w-[911px] my-0 mx-auto text-[22px] font-medium leading-[34px] animate__animated animate__fadeInUp wow"
            data-wow-offset="100"
          >
            Replace your outdated IVR with our voice-AI assistant that operates
            without interruption. Our AI call center software automates calls,
            schedules appointments, answers customer questions, and much more.
          </p>
        </div>
        <div className="image-grid grid grid-cols-3 gap-25">
          <div
            className="img w-[408px] animate__animated animate__fadeInUp wow "
            data-wow-offset="100"
          >
            <img src={customer} alt="Customer" className="w-full block" />
          </div>
          <div
            className="img w-[408px] animate__animated animate__fadeInUp wow "
            data-wow-offset="200"
          >
            <img src={testAgent} alt="Test Agent" className="w-full block" />
          </div>
          <div
            className="img w-[408px] animate__animated animate__fadeInUp wow "
            data-wow-offset="300"
          >
            <img src={support} alt="Support" className="w-full block" />
          </div>
        </div>
      </div>
    </div>
  );
}
