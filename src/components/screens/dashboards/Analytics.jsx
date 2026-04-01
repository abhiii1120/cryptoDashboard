import React from "react";import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
 
const movementData = [
  { month: "Jan", value: 2100 }, { month: "Feb", value: 1550 },
  { month: "Mar", value: 1700 }, { month: "Apr", value: 1850 },
  { month: "May", value: 1800 }, { month: "Jun", value: 2500 },
  { month: "Jul", value: 2550 }, { month: "Aug", value: 2600 },
  { month: "Sep", value: 2400 }, { month: "Oct", value: 3400 },
  { month: "Nov", value: 3000 }, { month: "Dec", value: 3350 },
];
 
const browserData = [
  { name: "Chrome", value: 4306, color: "#3B82F6", change: "+12%", positive: true },
  { name: "Firefox", value: 3801, color: "#F59E0B", change: "-3%", positive: false },
  { name: "Edge", value: 1689, color: "#EF4444", change: null },
  { name: "Other", value: 3251, color: "#1F2937", change: null },
];
 
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTH_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 
const worldDots = [
  { top: "48%", left: "22%" }, { top: "44%", left: "29%" },
  { top: "46%", left: "31%" }, { top: "38%", left: "48%" },
  { top: "42%", left: "52%" }, { top: "47%", left: "55%" },
  { top: "43%", left: "60%" }, { top: "48%", left: "64%" },
  { top: "51%", left: "67%" }, { top: "55%", left: "48%" },
  { top: "62%", left: "44%" },
];
 
function generateCalendar(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();
  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: daysInPrev - i, type: "prev" });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, type: "curr" });
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) cells.push({ day: d, type: "next" });
  return cells;
}
 
function DonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 70, cx = 90, cy = 90, stroke = 28;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  const slices = data.map((d) => {
    const pct = d.value / total;
    const dash = pct * circumference;
    const gap = circumference - dash;
    const slice = { ...d, dasharray: `${dash} ${gap}`, dashoffset: -offset };
    offset += dash;
    return slice;
  });
  return (
    <svg viewBox="0 0 180 180" width="160" height="160">
      {slices.map((s, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none"
          stroke={s.color} strokeWidth={stroke}
          strokeDasharray={s.dasharray} strokeDashoffset={s.dashoffset}
          style={{ transform: "rotate(-90deg)", transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
    </svg>
  );
}
 
const statCards = [
  {
    label: "Sales", value: "2.382", change: "-3.65%", positive: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <rect x="1" y="3" width="15" height="13" rx="2"/>
        <path d="M16 8h4l3 5v3h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
  {
    label: "Earnings", value: "$21.300", change: "6.65%", positive: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v2m0 8v2M9 9h4.5a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3H15"/>
      </svg>
    ),
  },
  {
    label: "Visitors", value: "14.212", change: "5.25%", positive: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
  },
  {
    label: "Orders", value: "64", change: "-2.25%", positive: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
      </svg>
    ),
  },
];
 
function StatCard({ card }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <span className="text-sm text-gray-500 font-medium">{card.label}</span>
        <span className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 flex-shrink-0">
          {card.icon}
        </span>
      </div>
      <div className="text-3xl font-bold text-gray-900 leading-none">{card.value}</div>
      <div className="flex items-center gap-2">
        <span className={`text-xs font-bold px-2 py-0.5 rounded ${card.positive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
          {card.change}
        </span>
        <span className="text-xs text-gray-400">Since last week</span>
      </div>
    </div>
  );
}

const Analytics = () => {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedMonth, setSelectedMonth] = useState("Jan");
  const [search, setSearch] = useState("");

  const calCells = generateCalendar(calYear, calMonth);

  const prevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else setCalMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else setCalMonth((m) => m + 1);
  };

  return (
   <div className="bg-slate-100 min-h-screen p-6 font-sans">
 
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-gray-900">
          Analytics <span className="font-normal">Dashboard</span>
        </h1>
        <div className="flex gap-2.5">
          <button className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition">
            Invite a Friend
          </button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">
            New Project
          </button>
        </div>
      </div>
 
      {/* Top Row: 2x2 stat cards + area chart */}
      <div className="grid grid-cols-3 gap-4 mb-4">
 
        {/* Stat Cards — col 1 */}
        <div className="grid grid-rows-2 gap-4">
          <StatCard card={statCards[0]} />
          <StatCard card={statCards[2]} />
        </div>
 
        {/* Stat Cards — col 2 */}
        <div className="grid grid-rows-2 gap-4">
          <StatCard card={statCards[1]} />
          <StatCard card={statCards[3]} />
        </div>
 
        {/* Area Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-800">Recent Movement</span>
            <div className="flex gap-2">
              <select
                value={selectedMonth}
                onChange={e => setSelectedMonth(e.target.value)}
                className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none cursor-pointer"
              >
                {MONTH_SHORT.map(m => <option key={m}>{m}</option>)}
              </select>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-600 bg-gray-50 focus:outline-none w-24"
              />
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={movementData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[1000, 4000]} ticks={[1000,2000,3000,4000]}/>
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: 12 }} cursor={{ stroke: "#3B82F6", strokeWidth: 1, strokeDasharray: "4 4" }}/>
              <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2.5} fill="url(#areaGrad)" dot={{ r: 3, fill: "#fff", stroke: "#3B82F6", strokeWidth: 2 }} activeDot={{ r: 5 }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
 
      {/* Bottom Row: Calendar + World Map + Browser Usage */}
      <div className="grid grid-cols-3 gap-4">
 
        {/* Calendar */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-800">Calendar</span>
            <span className="text-gray-400 cursor-pointer text-lg leading-none">···</span>
          </div>
 
          {/* Nav */}
          <div className="flex justify-between items-center mb-3">
            <button onClick={prevMonth} className="text-gray-500 hover:text-gray-800 text-lg px-1 bg-transparent border-none cursor-pointer">‹</button>
            <span className="text-sm font-semibold text-gray-800">{MONTHS[calMonth]} {calYear}</span>
            <button onClick={nextMonth} className="text-gray-500 hover:text-gray-800 text-lg px-1 bg-transparent border-none cursor-pointer">›</button>
          </div>
 
          {/* Day labels */}
          <div className="grid grid-cols-7 mb-1.5">
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs text-gray-400 font-medium py-1">{d}</div>
            ))}
          </div>
 
          {/* Date cells */}
          <div className="grid grid-cols-7 gap-y-0.5">
            {calCells.map((cell, i) => {
              const isToday = cell.type === "curr" && cell.day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
              return (
                <div key={i} className={`text-center py-1.5 text-xs rounded-md cursor-pointer transition
                  ${cell.type !== "curr" ? "text-gray-300" : isToday ? "bg-blue-600 text-white font-bold" : "text-gray-700 hover:bg-blue-50"}
                `}>
                  {cell.day}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-800">Browser Usage</span>
            <span className="text-gray-400 cursor-pointer text-lg leading-none">···</span>
          </div>
 
          <div className="flex justify-center mb-4">
            <DonutChart data={browserData} />
          </div>
 
          <div className="flex flex-col gap-3">
            {browserData.map((b) => (
              <div key={b.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: b.color }}/>
                  <span className="text-sm font-medium text-gray-700">{b.name}</span>
                  {b.change && (
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${b.positive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
                      {b.change}
                    </span>
                  )}
                </div>
                <span className="text-sm text-gray-500 font-medium">{b.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
