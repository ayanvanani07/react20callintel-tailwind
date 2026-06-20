import React from "react";
import Marquee from "react-fast-marquee";
import heroBannerImage from "../../../assets/images/hero-img.png";
import phoneCallIcon from "../../../assets/svgs/phone-call.png";
import curveArrow from "../../../assets/svgs/curveArrow.svg";
import pipeDriveSvg from "../../../assets/svgs/pip.svg";
import hubspotsvg from "../../../assets/svgs/hubspot.svg";
import googleCloudsvg from "../../../assets/svgs/googlecloud.svg";
import zoomSvg from "../../../assets/svgs/zoom.svg";
import awsSvg from "../../../assets/svgs/aws.svg";
import AiIcon from "../../../assets/svgs/ai-icon.svg";
import lineIcon from "../../../assets/svgs/line-icon.png";
import startIcon from "../../../assets/svgs/star-icon.svg";
import voiceTimeline from "../../../assets/svgs/voice-timeline.svg";

export default function HeroSection() {
  return (
    <section className="relative">
      <div className="heroBanner pt-5 max-w-[1464px] mx-auto px-20px ">
        <div className="grid grid-cols-[680px_1fr] gap-5 items-center">
          <div className="content">
            <h1 className="text-outfit leading-[70px] text-[#020817] max-w-160 text-[60px] font-extrabold mb-5">
              Transform Every Call Into Revenue-Driving Intelligence
            </h1>
            <p className="text-[#64748b] text-[22px] font-medium leading-[34px] font-jakarta mb-[30px]">
              CallIntel's smart AI voice agents manage your inbound and outbound
              calls, qualify leads 24 hours a day, and expedite your sales cycle
              via advanced phone call automation software.
            </p>

            <div className="btns flex items-center mb-15 gap-5">
              <button
                className="rounded-xl font-base px-[22px] py-[14px] font-medium leading-4 cursor-pointer border border-[#a93276] bg-[#a93276] text-white hover:scale-105 transition duration-300 ease-in-out cursor-pointer tracking-[.4px]"
                aria-label="Book Demo"
              >
                <a href="#" className="font-jakarta">
                  Book Demo
                </a>
              </button>
              <button
                className="text-[#a93276] border border-[#a93276] rounded-xl font-base leading-4 py-[14px] px-[22px] font-medium cursor-pointer hover:scale-105 transition duration-300 ease-in-out tracking-[.4px] cursor-pointer"
                aria-label="Get started free"
              >
                <a href="#" className="font-jakarta">
                  Get started free
                </a>
              </button>
            </div>
          </div>
          <div className="imageContent relative">
            <div className="w-full">
              <img
                src={heroBannerImage}
                alt="heroBannerImage "
                className="block max-w-full"
              />
            </div>

            <img
              src={AiIcon}
              alt="AiIcon"
              className="absolute top-43 right-25 animate-ai-icon  max-w-[60px] "
            />

            <img
              src={lineIcon}
              alt="lineIcon"
              className="absolute top-5 right-15 animate-lineBar"
            />

            <img
              src={startIcon}
              alt="startIcon"
              className="absolute right-15 animate-sparkIcon top-[50%]"
            />
            <img
              src={voiceTimeline}
              alt="voiceTimeline"
              className="opacity-50 absolute bottom-[20%] left-[10%] animate-voiceTimeline "
            />
            <div className="absolute top-[20%] left-[8%] ">
              <p className="text-[#742853] font-jakarta text-[18px] font-medium ">
                Experience <br /> Voice AI Agents
              </p>
            </div>
            <img
              src={curveArrow}
              alt="curveArrow"
              className="absolute top-[22%] left-[22%] max-w-[120px]"
            />

            <button
              className="button"
              className="absolute top-[42%] left-[28%] bg-[#a93276] rounded-full flex text-[18px] font-medium font-jakarta py-[14px] px-[24px] border border-solid border-[#a93276] gap-[10px] animate-callNowIconBtn"
            >
              <img
                src={phoneCallIcon}
                alt="phoneCallIcon"
                className="w-[24px] h-[24px] animate-callIcon"
              />
              <span className="text-[#fff] ">Call Now</span>
            </button>
          </div>
        </div>
        <div className="absolute bottom-11 animate-ai3 max-w-[622px] overflow-hidden">
          <div className="flex gap-12 animate-marquee">
            <img
              src={pipeDriveSvg}
              alt="pipeDriveSvg"
              className="w-full h-full"
            />
            <img src={hubspotsvg} alt="hubspotsvg" className="w-full h-full" />
            <img
              src={googleCloudsvg}
              alt="googleCloudsvg"
              className="w-full h-full"
            />
            <img src={zoomSvg} alt="zoomSvg" className="w-full h-full" />
            <img src={awsSvg} alt="awsSvg" className="w-full h-full" />
            <img
              src={pipeDriveSvg}
              alt="pipeDriveSvg"
              className="w-full h-full"
            />
            <img src={hubspotsvg} alt="hubspotsvg" className="w-full h-full" />
            <img
              src={googleCloudsvg}
              alt="googleCloudsvg"
              className="w-full h-full"
            />
            <img src={zoomSvg} alt="zoomSvg" className="w-full h-full" />
            <img src={awsSvg} alt="awsSvg" className="w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
