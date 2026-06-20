import React from "react";
import callintelLogo from "../../assets/logos/callintelLogo.svg";

export default function Header() {
  return (
    <div className="max-w-[1464px] mx-auto px-4 ">
      <div className="header-nav flex justify-between items-center py-5">
        <div className="left-logo">
          <img
            src={callintelLogo}
            alt="CallIntel Logo"
            className="max-w-[140px] block cursor-pointer"
          />
        </div>
        <div className="font-jakarta  flex gap-[35px]  font-medium text-base border border-[#a93276] rounded-xl px-[20px] py-[14px]">
          <a href="#" className="text-[#64748b] hover:text-[#a93276]">
            Features
          </a>
          <a href="#" className="text-[#64748b] hover:text-[#a93276]">
            Use Cases
          </a>
          <a href="#" className="text-[#64748b] hover:text-[#a93276]">
            Pricing
          </a>
          <a href="#" className="text-[#64748b] hover:text-[#a93276]">
            Resources
          </a>
          <a href="#" className="text-[#64748b] hover:text-[#a93276]">
            Security
          </a>
          <a href="#" className="text-[#64748b] hover:text-[#a93276]">
            Contact us
          </a>
        </div>
        <div className="right-ele">
          <button
            aria-label="Get Started"
            className="font-jakarta border border-[#a93276] hover:bg-[#a93276] hover:text-white transition duration-400 ease-in-out rounded-xl py-[14px] px-[22px] text-[#a93276] text-base font-medium leading-4 cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
