import React from "react";
import ConversationalAIAgentsbanner from "../../../assets/images/ConversationalAIAgentsbanner.png";
import callIcon from "../../../assets/svgs/callIcon.png";
import playBtnIcon from "../../../assets/svgs/play-button-arrowhead.png";
import usaFlag from "../../../assets/svgs/usaFlag.png";
import russiaFlag from "../../../assets/svgs/russiaFlag.png";
import indiaFlag from "../../../assets/svgs/indiaFlag.png";
import chinaFlag from "../../../assets/svgs/chinaFlag.png";
import arrowIcon from "../../../assets/svgs/arrowIcon.png";
import dropdownImg from "../../../assets/images/dropdown-img.png";
import social from "../../../assets/images/social.png";
import summary from "../../../assets/images/summary.png";
import sparkleIcon from "../../../assets/svgs/sparkler.png";
import shopifyIconImage from "../../../assets/images/shopify-icon-image.png";

import "./conversationalAIAgents.css";

export default function ConversationalAIAgents() {
  return (
    <div className="pt-[90px] pb-[200px] banner">
      <div className="max-w-[1464px] mx-auto px-5">
        <div className="pb-[60px]">
          <h2 className="font-outfit font-extrabold max-w-[1005px] text-[55px] text-center leading-[65px] mx-auto mb-5">
            Intelligent Conversational AI Agents Designed to Work for the Best
          </h2>
          <p className="font-jakarta text-[22px] text-[#64748b] max-w-[897px] mx-auto font-medium leading-[34px] text-center">
            CallIntel AI voice agents streamline calls, boost workflows, reduce
            costs, and help you capture more leads and close deals faster.
          </p>
        </div>
        <div className="cardsGrid grid grid-cols-3 gap-[23px]">
          <div className="cards col-span-2 px-[30px] py-10 bg-white flex flex-col gap-[2px] justify-between rounded-3xl hover:transform border border-white hover:border-[#a93276] hover:-translate-y-[5px] hover:scale-[1.03] transition duration-300 ease-in-out">
            <div className="bg-[#f2f4f7] rounded-[20px] py-[32px] px-[28px] min-h-[140px] border border-[#e6e8ea]">
              <div className="flex gap-[16px] mb-6">
                <div className="callIcon text-white flex justify-center items-center bg-white rounded-full w-[64px] h-[64px]">
                  <img
                    src={callIcon}
                    alt="callIcon"
                    className=" w-[32px] h-[32px]"
                  />
                </div>
                <div className="">
                  <h4 className="text-[#020817] font-medium font-jakarta text-[18px] mb-[6px]">
                    (123) 123-4578 called you
                  </h4>
                  <p className="text-[#64748b] text-[15px] font-medium font-jakarta">
                    21:52 min Ended at 3:21 pm
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="playbtn bg-[#a93276] text-white rounded-full flex justify-center items-center  p-4">
                  <img
                    src={playBtnIcon}
                    alt="playBtnIcon"
                    className="w-[12px] h-[12px]"
                  />
                </div>

                <div className="bg-[#e6e8ea] h-2 w-full"></div>
                <div className="timer">
                  <span className="text-[#64748b] font-medium font-jakarta text-[16px]">
                    0:00
                  </span>
                </div>
              </div>
            </div>
            <div className="">
              <h3 className="text-[22px] mb-[5px] text-[#020817] font-medium leading-normal font-jakarta ">
                Efficient Call Management
              </h3>
              <p className="text-[#64748b] text-[18px] max-w-[477px] font-jakarta font-medium leading-[28px] ">
                Review records of conversations to train the CallIntel AI
                agents, continually improving each time
              </p>
            </div>
          </div>
          <div className="cards bg-white border border-white rounded-3xl py-[40px] px-[30px] hover:border-[#a93276] hover:-translate-y-[5px] hover:scale-[1.03] transition duration-300 ease-in-out">
            <div className="country-numbers flex flex-col gap-3 cursor-pointer pb-2">
              <div className="flex gap-3 rounded-xl py-3 px-4 border border-[#e6e8ea] bg-[#f8f9fa]">
                <img src={usaFlag} alt="usaFlag" className="max-w-full" />
                <p className="text-[#020817] font-jakarta text-[15px] font-medium">
                  +1 (555) 123-4567
                </p>
              </div>
              <div className="flex gap-3 rounded-xl py-3 px-4 border border-[#e6e8ea] bg-[#f8f9fa]">
                <img src={usaFlag} alt="usaFlag" className="max-w-full" />
                <p className="text-[#020817] font-jakarta text-[15px] font-medium">
                  +1 (555) 123-4567
                </p>
              </div>
              <div className="flex gap-3 rounded-xl py-3 px-4 border border-[#e6e8ea] bg-[#f8f9fa]">
                <img src={usaFlag} alt="usaFlag" className="max-w-full" />
                <p className="text-[#020817] font-jakarta text-[15px] font-medium">
                  +1 (555) 123-4567
                </p>
              </div>
              <div className="flex gap-3 rounded-xl py-3 px-4 border border-[#e6e8ea] bg-[#f8f9fa]">
                <img src={usaFlag} alt="usaFlag" className="max-w-full" />
                <p className="text-[#020817] font-jakarta text-[15px] font-medium">
                  +1 (555) 123-4567
                </p>
              </div>
            </div>
            <h3 className="mb-[5px] text-[#020817] text-[22px] font-medium leading-normal font-jakarta ">
              Phone Numbers
            </h3>
            <div className="flex items-end gap-3 ">
              <p className="text-[#64748b] font-medium font-jakarta text-[18px] leading-7 ">
                Provision US, Canadian, North American toll-free numbers (and
                beyond) to accompany your global company.
              </p>
              <div className="bg-[#a93276] h-9 w-9 text-white rounded-full flex justify-center items-end">
                <img
                  src={arrowIcon}
                  alt="arrowIcon"
                  className="w-[24px] h-[24px] "
                />
              </div>
            </div>
          </div>
          <div className="cards py-[40px] px-[30px] bg-white border border-white rounded-3xl hover:border-[#a93276] hover:-translate-y-[5px] hover:scale-[1.03] transition duration-300 ease-in-out">
            <div className="img">
              <img src={dropdownImg} alt="dropdownImg" />
            </div>
            <h3 className="mb-[5px] text-[#020817] text-[22px] font-medium leading-normal font-jakarta">
              Multi-linguistic
            </h3>
            <div className="flex justify-between gap-3">
              <p className="text-[#64748b] font-medium font-jakarta text-[18px] leading-7 ">
                Deploy CallIntel agents in 100+ languages and more to support
                your markets.
              </p>
              <div className="bg-[#a93276] h-9 w-9 text-white rounded-full flex justify-center items-end">
                <img
                  src={arrowIcon}
                  alt="arrowIcon"
                  className="w-[24px] h-[24px] "
                />
              </div>
            </div>
          </div>
          <div className="cards py-[40px] px-[30px] bg-white border border-white rounded-3xl hover:border-[#a93276] hover:-translate-y-[5px] hover:scale-[1.03] transition duration-300 ease-in-out">
            <div className="">
              <img src={social} alt="social" />
            </div>
            <h3 className="mb-[5px] text-[#020817] text-[22px] font-medium leading-normal font-jakarta">
              Integrate
            </h3>
            <p className="text-[#64748b] font-medium font-jakarta text-[18px] leading-7 ">
              Link with tools you already use (CRM, messaging, help desk, Ticket
              system) for seamless workflows and insights
            </p>
          </div>
          <div className="cards py-[40px] px-[30px] bg-white border border-white rounded-3xl flex flex-col justify-between hover:border-[#a93276] hover:-translate-y-[5px] hover:scale-[1.03] transition duration-300 ease-in-out">
            <img src={summary} alt="summary" />
            <div>
              <h3 className="mb-[5px] text-[#020817] text-[22px] font-medium leading-normal font-jakarta">
                Transcribed Calls
              </h3>
              <p className="text-[#64748b] font-medium font-jakarta text-[18px] leading-7 ">
                All calls are timestamped and transcribed, enabling analysis of
                customer conversations to modify the approach
              </p>
            </div>
          </div>
          <div className="cards col-span-3 py-[40px] px-[30px] bg-white border border-white rounded-3xl hover:border-[#a93276] hover:-translate-y-[5px] hover:scale-[1.03] transition duration-300 ease-in-out">
            <div className="grid grid-cols-2 gap-8 p-8">
              <div className="">
                <h3 className="text-[#0f172a] font-bold leading-[1.2] font-outfit mb-6 text-[40px]">
                  Enhance Your Shopify Workflow with Automated Customer
                  Communication
                </h3>
                <p className="text-[#475569] mb-[32px] text-[18px] leading-[1.75] font-jakarta">
                  Connect CallIntel to your Shopify store and let AI handle
                  essential post-purchase customer interactions. Whenever a new
                  order is placed, our voice agent can automatically reach out
                  to the customer, manage the conversation, and sync the outcome
                  back into your Shopify orders—keeping your workflow smooth
                  without extra effort from your team.
                </p>

                <div className="lists flex flex-col gap-[16px]">
                  <div className="items flex gap-3">
                    <div className="bg-[rgb(252,231,243)] h-[24px] w-[24px] flex justify-center items-center rounded-full ">
                      <img
                        src={sparkleIcon}
                        alt="sparkleIcon"
                        className="w-4 h-4"
                      />
                    </div>
                    <p className="text-[#475569] font-medium font-jakarta">
                      Automatic customer outreach on new orders
                    </p>
                  </div>
                  <div className="items flex gap-3">
                    <div className="bg-[rgb(252,231,243)] h-[24px] w-[24px] flex justify-center items-center rounded-full ">
                      <img
                        src={sparkleIcon}
                        alt="sparkleIcon"
                        className="w-4 h-4"
                      />
                    </div>
                    <p className="text-[#475569] font-medium font-jakarta">
                      Real-time updates inside your Shopify dashboard
                    </p>
                  </div>
                  <div className="items flex gap-3">
                    <div className="bg-[rgb(252,231,243)] h-[24px] w-[24px] flex justify-center items-center rounded-full ">
                      <img
                        src={sparkleIcon}
                        alt="sparkleIcon"
                        className="w-4 h-4"
                      />
                    </div>
                    <p className="text-[#475569] font-medium font-jakarta">
                      Simple plugin setup in just a few clicks
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center items-center">
                <div className="max-w-[500px] p-[16px] w-full flex justify-center items-center">
                  <img
                    src={shopifyIconImage}
                    alt="shopifyIconImage"
                    className="max-w-[450px] w-full object-contain h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
