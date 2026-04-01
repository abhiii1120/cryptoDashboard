import React from "react";
import { useNavigate } from "react-router";
import Pro from "./utils/ProContainer";
import {
  RiArrowDownSLine,
  RiBillLine,
  RiCalendarLine,
  RiDashboardLine,
  RiGroupLine,
  RiLayout3Line,
  RiListCheck,
} from "react-icons/ri";
import Tree from "./utils/tree/Tree";
import { BiUser } from "react-icons/bi";

const NavBar = () => {
  let navigate = useNavigate();

  const pages = [
    {
      parentName: "Dashboards",
      icon: <RiDashboardLine size={18} />,
      children: [
        { childName: "Analytics", isPro: false, click: "/" },
        { childName: "E-Commerce", isPro: true, click: "/e-commerce" },
        { childName: "Crypto", isPro: true, click: "/crypto" },
      ],
    },
    {
      parentName: "Pages",
      icon: <RiLayout3Line size={18} />,
      children: [
        { childName: "Settings", isPro: false, click: "/settings" },
        { childName: "Projects", isPro: true, click: "/projects" },
        { childName: "Clients", isPro: true, click: "/clients" },
        { childName: "Orders", isPro: true, click: "/orders" },
        { childName: "Pricing", isPro: true, click: "/pricing" },
        { childName: "Chat", isPro: true, click: "/chat" },
        { childName: "Blank Page", isPro: false, click: "/blank-page" },
      ],
    },
    {
      parentName: "Profile",
      icon: <BiUser size={18} />,
      children: [],
    },
    {
      parentName: "Invoice",
      icon: <RiBillLine size={18} />,
      children: [],
    },
    {
      parentName: "Tasks",
      icon: <RiListCheck size={18} />,
      children: [],
      isPro: true,
    },
    {
      parentName: "Calendar",
      icon: <RiCalendarLine size={18} />,
      children: [],
      isPro: true,
    },
    {
      parentName: "Auth",
      icon: <RiGroupLine size={18} />,
      children: [
        { childName: "Sign In", isPro: false, click: "/sign-in" },
        { childName: "Sign Up", isPro: false, click: "/sign-up" },
        { childName: "Reset Password", isPro: true, click: "/reset-password" },
        { childName: "404 Page", isPro: true, click: "/404" },
        { childName: "500 Page", isPro: true, click: "/500" },
      ],
    },
  ];

  const components = [
    {
      parentName: "UI Elements",
      icon: <RiDashboardLine size={18} />,
      children: [
        { childName: "Alerts", isPro: true, click: "/alerts" },
        { childName: "Buttons", isPro: true, click: "/buttons" },
        { childName: "Cards", isPro: true, click: "/cards" },
      ],
    },
    {
      parentName: "Icons",
      icon: <RiLayout3Line size={18} />,
      isPro: true,
      children: [],
    },
    {
      parentName: "Forms",
      icon: <BiUser size={18} />,
      children: [
        { childName: "Alerts", isPro: true, click: "/alerts" },
        { childName: "Buttons", isPro: true, click: "/buttons" },
      ],
    },
    {
      parentName: "Tables",
      icon: <RiBillLine size={18} />,
      children: [],
    },
  ];

  const plugins = [
    {
      parentName: "Form Plugins",
      icon: <RiDashboardLine size={18} />,
      children: [
        { childName: "Alerts", isPro: true, click: "/alerts" },
        { childName: "Buttons", isPro: true, click: "/buttons" },
        { childName: "Cards", isPro: true, click: "/cards" },
      ],
    },
    {
      parentName: "DataTables",
      icon: <RiLayout3Line size={18} />,
      isPro: true,
      children: [],
    },
    {
      parentName: "Charts",
      icon: <BiUser size={18} />,
      children: [
        { childName: "Alerts", isPro: true, click: "/alerts" },
        { childName: "Buttons", isPro: true, click: "/buttons" },
      ],
    },
    {
      parentName: "Notifications",
      icon: <RiBillLine size={18} />,
      children: [],
    },
    {
      parentName: "Maps",
      icon: <RiBillLine size={18} />,
      children: [],
    },
    {
      parentName: "Multi Level",
      icon: <RiBillLine size={18} />,
      children: [],
    },
  ];

  return (
    <>
      <div className="flex flex-col h-full w-1/7  bg-[#222E3C]  text-[#E9ECEF]">
        <div className="font-semibold p-6 tracking-tight text-xl flex items-start gap-2">
          AdminKit <Pro />{" "}
        </div>
        <div className="flex gap-4 px-6 py-2 items-center">
          <img
            className="w-10 rounded-md"
            src="https://demo.adminkit.io/img/avatars/avatar.jpg"
            alt=""
          />
          <div className="flex flex-col">
            <p className="flex gap-1 items-center text-white">
              Devendra Bhaiyaa <RiArrowDownSLine />{" "}
            </p>
            <p className="flex gap-1 items-center text-[#ADB5BD]">Goat </p>
          </div>
        </div>
        <div className="flex flex-col text-sm  py-2 text-[#CED4DA] gap-4">
          <p className="px-6"> Pages</p>
          <Tree data={pages} />
          <p className="px-6">Components</p>
          <Tree data={components} />
          <p className="px-6">Plugins & Addons</p>
          <Tree data={plugins} />
        </div>
      </div>
    </>
  );
};

export default NavBar;
