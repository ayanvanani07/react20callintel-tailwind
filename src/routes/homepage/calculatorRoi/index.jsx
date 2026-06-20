import React from "react";
import blackBanner from "../../../assets/images/black-banner.png";

export default function CalculatorRoi() {
  return (
    <section className="CalculatorRoi">
      <div className="max-w-[1464px] mx-auto px-5 bg-[#010000] rounded-3xl py-[40px] px-[50px] relative border border-[#e6e8ea4d]">
        <div className="cal-content flex justify-between items-center">
          <div>
            <h2 className="text-white text-[36px] font-bold leading-normal font-outfit ml-10px">
              ROI & TCO Calculator
            </h2>
            <p className="text-white text-[20px] font-medium leading-normal font-jakarta">
              {" "}
              See how much you could save and earn by implementing CallIntel
            </p>
          </div>

          <button className="cursor-pointer border-none rounded-xl py-[15px] px-[40px] text-[16px] font-jakarta bg-white leading-4 font-medium tracking-[.4px]  " aria-label=" Try Now">
            Try Now
          </button>
        </div>
      </div>
    </section>
  );
}
