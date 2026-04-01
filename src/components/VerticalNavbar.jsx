import React from "react";
import {
  RiAlignLeft,
  RiArrowDownSLine,
  RiExpandLeftLine,
  RiSearchLine,
} from "react-icons/ri";

const VerticalNavbar = () => {
  return (
    <div className=" h-16 bg-white p-4 flex justify-between">
      <div className="flex gap-4">
        <RiAlignLeft size={38} />
        <div className="flex relative">
          <input
            type="text"
            className="p-1.5 bg-[#F3F6FA] h-fit w-64 rounded-4xl px-4 border-none active:border-none"
            placeholder="Search..."
          />
          <RiSearchLine
            size={22}
            className="absolute right-5 -top-0.75 -translate-[-50%]"
          />
        </div>
        <div className="flex gap-4 items-center">
          Mega Menu <RiArrowDownSLine />
        </div>
        <div className="flex gap-4 items-center">
          Resources <RiArrowDownSLine />
        </div>
      </div>
    </div>
  );
};

export default VerticalNavbar;
