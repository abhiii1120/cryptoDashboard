import React from 'react'
import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
 
const revenueData = [
  { month: "Jan", value: 2100 }, { month: "Feb", value: 1550 },
  { month: "Mar", value: 1700 }, { month: "Apr", value: 1850 },
  { month: "May", value: 2550 }, { month: "Jun", value: 2600 },
  { month: "Jul", value: 2550 }, { month: "Aug", value: 3000 },
  { month: "Sep", value: 3400 }, { month: "Oct", value: 3450 },
  { month: "Nov", value: 2850 }, { month: "Dec", value: 3300 },
];
 
const barData = [
  { month: "Jan", value: 52 }, { month: "Feb", value: 65 },
  { month: "Mar", value: 50 }, { month: "Apr", value: 60 },
  { month: "May", value: 53 }, { month: "Jun", value: 59 },
  { month: "Jul", value: 65 }, { month: "Aug", value: 72 },
  { month: "Sep", value: 62 }, { month: "Oct", value: 75 },
  { month: "Nov", value: 48 }, { month: "Dec", value: 78 },
];
 
const products = [
  { name: "Aurora", type: "UI Kit", company: "Lechters", industry: "Real Estate", assigned: "Vanessa Tucker", stack: "HTML, JS, React", orders: 520, status: "In progress", color: "#F97316" },
  { name: "Bender", type: "Dashboard", company: "Cellophane Transportation", industry: "Transportation", assigned: "William Harris", stack: "HTML, JS, Vue", orders: 240, status: "Paused", color: "#EC4899" },
  { name: "Camelot", type: "Dashboard", company: "Clemens", industry: "Insurance", assigned: "Darwin", stack: "HTML, JS, Laravel", orders: 180, status: "In progress", color: "#3B82F6" },
  { name: "Edison", type: "UI Kit", company: "Affinity Investment Group", industry: "Finance", assigned: "Vanessa Tucker", stack: "HTML, JS, React", orders: 410, status: "Cancelled", color: "#22C55E" },
  { name: "Fusion", type: "Dashboard", company: "Konsili", industry: "Retail", assigned: "Christina Mason", stack: "HTML, JS, Vue", orders: 250, status: "Paused", color: "#A855F7" },
];
 
const statusStyle = {
  "In progress": "bg-green-100 text-green-700",
  "Paused": "bg-yellow-100 text-yellow-700",
  "Cancelled": "bg-red-100 text-red-700",
};
 
// US state dots
const usDots = [
  { top: "34%", left: "10%" },  // West coast
  { top: "52%", left: "17%" },  // SW
  { top: "42%", left: "31%" },  // Midwest
  { top: "30%", left: "68%" },  // NE
  { top: "62%", left: "55%" },  // SE
];
 
function ProductAvatar({ name, color }) {
  return (
    <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: color }}>
      {name[0]}
    </div>
  );
}

const E_Commerce = () => {
  const [revenueMonth, setRevenueMonth] = useState("Jan");
  const [mapMonth, setMapMonth] = useState("Jan");
  const [revenueSearch, setRevenueSearch] = useState("");
  const [mapSearch, setMapSearch] = useState("");
 
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 
  return (
    <div className="bg-slate-100 min-h-screen p-6 font-sans">
 
      {/* Row 1: Total Revenue + Sales by State */}
      <div className="grid grid-cols-3 gap-4 mb-4">
 
        {/* Total Revenue — spans 2 cols */}
        <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-800">Total Revenue</h2>
            <div className="flex gap-2">
              <select
                value={revenueMonth}
                onChange={e => setRevenueMonth(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none cursor-pointer"
              >
                {months.map(m => <option key={m}>{m}</option>)}
              </select>
              <input
                value={revenueSearch}
                onChange={e => setRevenueSearch(e.target.value)}
                placeholder="Search..."
                className="border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none w-28"
              />
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[1000, 4000]} ticks={[1000,2000,3000,4000]}/>
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: 12 }} cursor={{ stroke: "#3B82F6", strokeWidth: 1, strokeDasharray: "4 4" }}/>
              <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2.5} fill="url(#revGrad)" dot={{ r: 3, fill: "#fff", stroke: "#3B82F6", strokeWidth: 2 }} activeDot={{ r: 5 }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
 
        {/* Sales by State */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-800">Sales by State</h2>
            <div className="flex gap-2">
              <select
                value={mapMonth}
                onChange={e => setMapMonth(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none cursor-pointer"
              >
                {months.map(m => <option key={m}>{m}</option>)}
              </select>
              <input
                value={mapSearch}
                onChange={e => setMapSearch(e.target.value)}
                placeholder="Search..."
                className="border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none w-24"
              />
            </div>
          </div>
 
          {/* US Map SVG */}
          <div className="relative w-full" style={{ paddingBottom: "60%" }}>
            <div className="absolute inset-0">
              <svg viewBox="0 0 800 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <g fill="#E2E8F0" stroke="#F8FAFC" strokeWidth="2">
                  {/* Very simplified US outline regions */}
                  {/* Pacific NW */}
                  <path d="M60,60 L130,50 L140,90 L120,130 L80,140 L55,120 Z"/>
                  {/* California */}
                  <path d="M55,130 L120,130 L115,200 L95,240 L60,250 L45,200 Z"/>
                  {/* Mountain West */}
                  <path d="M130,55 L220,50 L230,180 L130,185 L120,130 L140,90 Z"/>
                  {/* Southwest */}
                  <path d="M95,240 L220,240 L225,310 L150,320 L95,300 Z"/>
                  {/* Plains */}
                  <path d="M225,55 L360,50 L365,200 L230,205 Z"/>
                  {/* South Central */}
                  <path d="M230,205 L365,200 L370,300 L290,320 L225,310 Z"/>
                  {/* Great Lakes */}
                  <path d="M365,50 L500,45 L505,170 L370,175 Z"/>
                  {/* Southeast */}
                  <path d="M370,175 L505,170 L510,290 L440,320 L370,300 Z"/>
                  {/* Florida */}
                  <path d="M440,320 L480,320 L490,390 L450,400 L425,370 Z"/>
                  {/* Northeast */}
                  <path d="M500,45 L620,40 L625,160 L505,165 Z"/>
                  {/* Mid-Atlantic */}
                  <path d="M505,165 L625,160 L620,250 L510,255 Z"/>
                  {/* Alaska (small) */}
                  <path d="M40,380 L120,370 L130,430 L80,440 L35,420 Z"/>
                  {/* Hawaii (tiny) */}
                  <path d="M160,430 L200,425 L205,450 L165,455 Z"/>
                </g>
              </svg>
 
              {/* Location dots */}
              {usDots.map((dot, i) => (
                <div key={i} className="absolute" style={{ top: dot.top, left: dot.left }}>
                  <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow" style={{ boxShadow: "0 0 0 3px rgba(59,130,246,0.25)" }}/>
                </div>
              ))}
 
              {/* Zoom controls */}
              <div className="absolute top-2 left-2 flex flex-col gap-0.5">
                {["+","−"].map(sym => (
                  <button key={sym} className="w-5 h-5 bg-gray-800 text-white text-xs font-bold rounded flex items-center justify-center leading-none hover:bg-gray-700">
                    {sym}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
 
      {/* Row 2: Bar Chart + Top Selling Products Table */}
      <div className="grid grid-cols-3 gap-4">
 
        {/* Sales/Revenue Bar Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-800">Sales/Revenue</h2>
            <span className="text-gray-400 cursor-pointer text-lg leading-none">···</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} angle={-40} textAnchor="end" height={40}/>
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[40, 80]} ticks={[40,60,80]}/>
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: 12 }} cursor={{ fill: "rgba(59,130,246,0.05)" }}/>
              <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
 
        {/* Top Selling Products Table — spans 2 cols */}
        <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-gray-800">Top Selling Products</h2>
            <span className="text-gray-400 cursor-pointer text-lg leading-none">···</span>
          </div>
 
          {/* Table Header */}
          <div className="grid grid-cols-12 text-xs font-semibold text-gray-400 uppercase tracking-wide pb-3 border-b border-gray-100">
            <div className="col-span-3">Name</div>
            <div className="col-span-3">Company</div>
            <div className="col-span-3">Assigned</div>
            <div className="col-span-1 text-right">Orders</div>
            <div className="col-span-2 text-right">Status</div>
          </div>
 
          {/* Rows */}
          <div className="divide-y divide-gray-50">
            {products.map((p) => (
              <div key={p.name} className="grid grid-cols-12 items-center py-3.5">
                {/* Name */}
                <div className="col-span-3 flex items-center gap-3">
                  <ProductAvatar name={p.name} color={p.color}/>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.type}</div>
                  </div>
                </div>
                {/* Company */}
                <div className="col-span-3">
                  <div className="text-sm font-medium text-gray-700">{p.company}</div>
                  <div className="text-xs text-gray-400">{p.industry}</div>
                </div>
                {/* Assigned */}
                <div className="col-span-3">
                  <div className="text-sm font-medium text-gray-700">{p.assigned}</div>
                  <div className="text-xs text-gray-400">{p.stack}</div>
                </div>
                {/* Orders */}
                <div className="col-span-1 text-sm font-semibold text-gray-700 text-right">{p.orders}</div>
                {/* Status */}
                <div className="col-span-2 flex justify-end">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${statusStyle[p.status]}`}>
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default E_Commerce