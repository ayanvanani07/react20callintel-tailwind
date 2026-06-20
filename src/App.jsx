import React from "react";
import whatsappIcon from "./assets/svgs/whatsappIcon.svg";
import "./App.css";
import 'animate.css';
import Header from "./components/header";
import Homepage from "./routes/homepage";

function App() {
  return (
    <>
      <div className="">
        <div className="fixed right-[25px] bottom-[25px] bg-[#25d366] rounded-full p-3 h-[52px] w-[52px] flex items-center justify-center cursor-pointer z-50">
          <img
            src={whatsappIcon}
            alt="WhatsApp Icon"
            className="w-full h-full object-contain"
          />
        </div>

        <Header />
        <Homepage />
      </div>
    </>
  );
}

export default App;
