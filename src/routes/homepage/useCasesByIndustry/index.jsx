import React from "react";
import RestaurantIcon from "../../../assets/svgs/restaurantIcon.png";
import HealthcareIcon from "../../../assets/svgs/healthcareIcon.png";
import EcommerceIcon from "../../../assets/svgs/ecommerceIcon.png";
import OthersIcon from "../../../assets/svgs/othersIcon.png";
import restaurantGraphic from "../../../assets/images/restaurantGraphic.png";
import sparkleIcon from "../../../assets/svgs/sparkler.png";

export default function UseCasesByIndustry() {
  return (
    <div className="py-[90px]">
      <div className="max-w-[1464px] px-5 mx-auto">
        <div className="pb-[70px]">
          <h2 className="text-[#020817] text-center text-[55px] font-extrabold leading-[65px] font-outfit mb-[15px]">
            CallIntel - 100+ Use Cases Operating Across 20+ Industries
          </h2>
          <p className="text-center text-[22px] font-medium text-[#64748b] font-jakarta leading-[34px]">
            CallIntel's AI voice agents operate 24/7 to automate calls,
            streamline operations, and improve customer experiences for everyone
            from receptionists to call centers. Our automatic phone call
            software and AI call center software save businesses time, cut
            costs, and improve efficiency across different industries.
          </p>
        </div>

        <div className="grid grid-cols-[190px_400px_1fr] gap-20 ">
          <div className="h-100 top-30 sticky">
            <div className="border-b border-dashed grid grid-cols-[24px_1fr] items-center gap-3 py-[20px] border-[#020817]">
              <img
                src={RestaurantIcon}
                alt="RestaurantIcon"
                className="max-w-full block"
              />
              <span className="font-jakarta text-[20px] leading-[30px] block text-[#64748b] hover:text-[#a93276] transition duration-300 ease-in-out">
                Restaurant
              </span>
            </div>
            <div className="border-b border-dashed grid grid-cols-[24px_1fr] items-center gap-3 py-[20px] border-[#020817]">
              <img
                src={HealthcareIcon}
                alt="HealthcareIcon"
                className="max-w-full block"
              />
              <span className="font-jakarta text-[20px] leading-[30px] block text-[#64748b] hover:text-[#a93276] transition duration-300 ease-in-out">
                HealthCare
              </span>
            </div>
            <div className="border-b border-dashed grid grid-cols-[24px_1fr] items-center gap-3 py-[20px] border-[#020817]">
              <img
                src={EcommerceIcon}
                alt="EcommerceIcon"
                className="max-w-full block"
              />
              <span className="font-jakarta text-[20px] leading-[30px] block text-[#64748b] hover:text-[#a93276] transition duration-300 ease-in-out">
                Ecommerce
              </span>
            </div>
            <div className="border-b border-dashed grid grid-cols-[24px_1fr] items-center gap-3 py-[20px] border-[#020817]">
              <img
                src={OthersIcon}
                alt="OthersIcon"
                className="max-w-full block"
              />
              <span className="font-jakarta text-[20px] leading-[30px] block text-[#64748b] hover:text-[#a93276] transition duration-300 ease-in-out">
                Others
              </span>
            </div>
          </div>
          <div className="graphic h-100 sticky top-25">
            <img
              src={restaurantGraphic}
              alt="restaurantGraphic"
              className="max-w-full block"
            />
          </div>
          <div className="">
            <div className="bg-[#f2f4f7] mb-[30px] px-[30px] py-[35px] rounded-lg">
              <h3 className="text-[#020817] font-outfit leading-normal font-semibold text-[38px] mb-3">
                Restaurant AI Voice Agents
              </h3>
              <p className="text-[#64748b] font-jakarta text-[20px] leading-[34px] mb-[10px]">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div className="1px dashed #64748b">
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b]">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#f2f4f7] mb-[30px] px-[30px] py-[35px] rounded-lg">
              <h3 className="text-[#020817] font-outfit leading-normal font-semibold text-[38px] mb-3">
                Restaurant AI Voice Agents
              </h3>
              <p className="text-[#64748b] font-jakarta text-[20px] leading-[34px] mb-[10px]">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div className="1px dashed #64748b">
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b]">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#f2f4f7] mb-[30px] px-[30px] py-[35px] rounded-lg">
              <h3 className="text-[#020817] font-outfit leading-normal font-semibold text-[38px] mb-3">
                Restaurant AI Voice Agents
              </h3>
              <p className="text-[#64748b] font-jakarta text-[20px] leading-[34px] mb-[10px]">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div className="1px dashed #64748b">
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b]">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#f2f4f7] mb-[30px] px-[30px] py-[35px] rounded-lg">
              <h3 className="text-[#020817] font-outfit leading-normal font-semibold text-[38px] mb-3">
                Restaurant AI Voice Agents
              </h3>
              <p className="text-[#64748b] font-jakarta text-[20px] leading-[34px] mb-[10px]">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div className="1px dashed #64748b">
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b]">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
                <div className="grid grid-cols-[24px_1fr] gap-[13px] items-center py-5 border-dashed border-b border-[#64748b] ">
                  <img src={sparkleIcon} alt="sparkleIcon" />
                  <p className="text-[#64748b] font-jakarta text-[18px] ">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
