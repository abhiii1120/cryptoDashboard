import React, { useState, useRef, useEffect } from "react";
import {
  RiArrowDownSLine,
  RiArrowRightLongLine,
  RiArrowUpSLine,
} from "react-icons/ri";
import Pro from "../ProContainer";
import { NavLink, useLocation } from "react-router";

const TreeItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);
  const location = useLocation();

  const isParentActive = item.children.some(
    (child) => child.click === location.pathname,
  );

  useEffect(() => {
    if (contentRef.current) {
      setHeight(open ? contentRef.current.scrollHeight : 0);
    }
  }, [open]);

  return (
    <div className="">
      <div
        onClick={() => setOpen((prev) => !prev)}
        className={`flex px-6 items-center py-3.5 cursor-pointer justify-between w-full ${
          isParentActive
            ? "border-l-4 font-bold border-[#3B7DDD] bg-[linear-gradient(90deg,rgba(59,125,221,0.1),rgba(59,125,221,0.088)_50%,transparent)]"
            : "text-[#e9ecef80]"
        }`}
      >
        <div className="gap-4 flex items-center text-sm">
          {item.icon}
          <span>{item.parentName}</span>
        </div>
        <div>
          {item.children.length > 0 ? (
            open ? (
              <RiArrowUpSLine className="transition-transform duration-300" />
            ) : (
              <RiArrowDownSLine className="transition-transform duration-300" />
            )
          ) : (
            ""
          )}
          {item.isPro ? <Pro /> : ""}
        </div>
      </div>

      <div
        ref={contentRef}
        style={{ height, overflow: "hidden", transition: "height 300ms ease" }}
      >
        <div className="ml-1 mt-0.5">
          {item.children.map((child, index) => (
            <NavLink
              key={index}
              to={child.click}
              className={({ isActive }) =>
                `flex gap-2 text-xs px-6 p-2.5 justify-between cursor-pointer ${
                  isActive ? "text-[#518BE1]" : "text-[#e9ecef80]"
                }`
              }
            >
              <div className="flex gap-4 items-center">
                <RiArrowRightLongLine />
                {child.childName}
              </div>
              {child.isPro && <Pro className="!p-0.25 !px-0.5 text-[10px]" />}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TreeItem;
