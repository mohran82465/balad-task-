import React, { useState } from 'react'
import { assets } from './../assets/assets';
import { FiX } from "react-icons/fi";

const Header = () => {
  const [close, setClose] = useState(false);

  return (
    <>
      <div
        className={`w-full h-9 flex justify-around items-center bg-[#393977] px-4`}
        style={{ display: close ? "none" : "" }}
      >
        {/* Left Text */}
        <p className="text-white text-sm sm:text-base">
          Know all about <span className="font-bold">Countries !!</span>
        </p>

        {/* Buttons */}
        <div className="hidden sm:flex items-center">
          <button className="bg-[#F54337] px-5 text-white font-bold h-9">
            CHOOSE NOW
          </button>
          <button
            className="bg-[#2A2A55] px-4 text-white font-bold h-9 hover:bg-[#F54337] transition-all duration-700 flex items-center justify-center"
            onClick={() => setClose(true)}
          >
            <FiX />
          </button>
        </div>
      </div>

      {/* Logo Section */}
      <div className="w-full bg-slate-200 grid place-content-center h-[100px]">
        <img src={assets.logo} alt="Logo" />
      </div>
    </>
  );
};

export default Header;
