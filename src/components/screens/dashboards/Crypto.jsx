import React from 'react'
import { useState, useRef, useEffect } from "react";
 
// --- Data ---
const marketData = [
  { coin: "ETH", price: "0.02309756", volume: "427.563", change: +1.91, starred: true },
  { coin: "XRP", price: "0.00002205", volume: "132.691", change: +0.64, starred: true },
  { coin: "ETC", price: "0.00077779", volume: "32.982", change: -6.71, starred: true },
  { coin: "LTC", price: "0.00485685", volume: "31.268", change: +1.88, starred: true },
  { coin: "XMR", price: "0.00700518", volume: "28.567", change: -1.26, starred: true },
  { coin: "BSC", price: "0.02105473", volume: "25.960", change: +0.10, starred: false },
  { coin: "ABC", price: "0.02613303", volume: "21.597", change: -3.20, starred: false },
  { coin: "TRX", price: "0.00000165", volume: "14.106", change: -0.61, starred: false },
  { coin: "SC",  price: "0.00000026", volume: "9.531",  change: +13.04, starred: false },
  { coin: "OMG", price: "0.00019483", volume: "8.820",  change: +3.67, starred: false },
  { coin: "CHR", price: "0.00000223", volume: "7.428",  change: -4.21, starred: false },
  { coin: "AVA", price: "0.00003667", volume: "6.863",  change: +13.60, starred: false },
  { coin: "DASH",price: "0.00825500", volume: "6.693",  change: -1.51, starred: false },
  { coin: "LINK",price: "0.00043873", volume: "6.290",  change: +2.44, starred: false },
  { coin: "EOS", price: "0.00028505", volume: "6.144",  change: -1.62, starred: false },
];
 
// Generate fake candlestick data
function generateCandles(count, startPrice, startTime) {
  const candles = [];
  let price = startPrice;
  let time = startTime;
  for (let i = 0; i < count; i++) {
    const open = price + (Math.random() - 0.48) * 2;
    const close = open + (Math.random() - 0.48) * 3;
    const high = Math.max(open, close) + Math.random() * 1.5;
    const low = Math.min(open, close) - Math.random() * 1.5;
    candles.push({ time, open, close, high, low });
    price = close;
    time += 1000 * 60 * 60 * 24 * 30; // ~1 month
  }
  return candles;
}
 
const candles = generateCandles(60, 52, new Date("2016-01-01").getTime());
 
const timeLabels = ["Jul '16", "2017", "Jul '17", "2018", "Jul '18"];
 
// --- Candlestick Canvas Chart ---
function CandlestickChart({ candles }) {
  const canvasRef = useRef(null);
 
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const padL = 55, padR = 16, padT = 16, padB = 36;
 
    ctx.clearRect(0, 0, W, H);
 
    const prices = candles.flatMap(c => [c.high, c.low]);
    const minP = Math.min(...prices) - 1;
    const maxP = Math.max(...prices) + 1;
 
    const toY = p => padT + ((maxP - p) / (maxP - minP)) * (H - padT - padB);
    const chartW = W - padL - padR;
    const candleW = Math.max(2, chartW / candles.length - 2);
 
    // Grid lines
    const gridVals = [45, 50, 55, 60, 65];
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    gridVals.forEach(v => {
      const y = toY(v);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillStyle = "#9CA3AF";
      ctx.font = "11px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(v.toFixed(2), padL - 6, y + 4);
    });
 
    // Candles
    candles.forEach((c, i) => {
      const x = padL + (i / candles.length) * chartW + candleW / 2;
      const openY = toY(c.open);
      const closeY = toY(c.close);
      const highY = toY(c.high);
      const lowY = toY(c.low);
      const bull = c.close >= c.open;
      const color = bull ? "#22C55E" : "#EF4444";
 
      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, highY); ctx.lineTo(x, lowY);
      ctx.stroke();
 
      // Body
      ctx.fillStyle = color;
      const bodyTop = Math.min(openY, closeY);
      const bodyH = Math.max(2, Math.abs(closeY - openY));
      ctx.fillRect(x - candleW / 2, bodyTop, candleW, bodyH);
    });
 
    // X-axis labels
    ctx.fillStyle = "#9CA3AF";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    const labelPositions = [5, 17, 29, 41, 53];
    timeLabels.forEach((label, i) => {
      const idx = labelPositions[i];
      if (idx >= candles.length) return;
      const x = padL + (idx / candles.length) * chartW + candleW / 2;
      ctx.fillText(label, x, H - 8);
    });
  }, [candles]);
 
  return <canvas ref={canvasRef} width={900} height={380} className="w-full h-full" />;
}
 
// --- Stat Card ---
function StatCard({ label, main, sub, volume, icon, iconBg }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col gap-2 min-w-0">
      <div className="flex justify-between items-start">
        <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</span>
        <span className={`w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0 text-base font-bold ${iconBg}`}>
          {icon}
        </span>
      </div>
      <div className="text-xl font-bold text-gray-900 leading-tight truncate">{main}
        {sub && <span className="text-gray-400 font-normal text-base ml-1">{sub}</span>}
      </div>
      {volume && <div className="text-xs text-gray-400">{volume}</div>}
    </div>
  );
}
const Crypto = () => {
 const [activeInterval, setActiveInterval] = useState("5m");
  const [markets, setMarkets] = useState(marketData);
  const intervals = ["1m", "5m", "30m", "1h", "1d"];
 
  const toggleStar = (coin) => {
    setMarkets(m => m.map(r => r.coin === coin ? { ...r, starred: !r.starred } : r));
  };
 
  return (
    <div className="bg-slate-100 min-h-screen p-6 font-sans">
 
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-xl font-bold text-gray-900">Crypto <span className="font-normal">Dashboard</span></h1>
        <div className="flex gap-2.5">
          <button className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition">Invite a Friend</button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">New Project</button>
        </div>
      </div>
 
      {/* Stat Cards */}
      <div className="grid grid-cols-5 gap-3 mb-4">
        <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Total balance</span>
            <span className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-base font-bold">$</span>
          </div>
          <div className="text-xl font-bold text-gray-900">$53,252 <span className="text-gray-400 font-normal text-base">2.30 BTC</span></div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-green-100 text-green-600">+6.15%</span>
            <span className="text-xs text-gray-400">Since last week</span>
          </div>
        </div>
 
        <StatCard label="USD/BTC" main="$23,077,05" sub="€22,617,47" volume="Volume: 132,691 BTC" icon="₿" iconBg="bg-orange-400" />
        <StatCard label="LTC/BTC" main="0.00256" sub="$59.02" volume="Volume: 31,268 BTC" icon="Ł" iconBg="bg-blue-600" />
        <StatCard label="ETH/BTC" main="0.07334" sub="$1,691.76" volume="Volume: 32,982 BTC" icon="Ξ" iconBg="bg-indigo-500" />
        <StatCard label="XMR/BTC" main="0.006854" sub="$157.68" volume="Volume: 28,567 BTC" icon="ɱ" iconBg="bg-orange-500" />
      </div>
 
      {/* Main Content: Chart + Markets */}
      <div className="grid grid-cols-3 gap-4">
 
        {/* Candlestick Chart */}
        <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-gray-800">LTC/BTC</span>
            <div className="flex gap-1">
              {intervals.map(iv => (
                <button key={iv} onClick={() => setActiveInterval(iv)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${activeInterval === iv ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
                  {iv}
                </button>
              ))}
            </div>
          </div>
 
          {/* Toolbar icons */}
          <div className="flex justify-end gap-3 mb-2 text-gray-400">
            {["⊕","⊖","🔍","✋","⌂","≡"].map((ic, i) => (
              <button key={i} className="text-base hover:text-gray-600 transition">{ic}</button>
            ))}
          </div>
 
          <div className="w-full" style={{ height: 380 }}>
            <CandlestickChart candles={candles} />
          </div>
        </div>
 
        {/* Markets Table */}
        <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-800">Markets</span>
            <span className="text-gray-400 cursor-pointer text-lg leading-none">···</span>
          </div>
 
          {/* Table header */}
          <div className="grid grid-cols-12 text-xs font-semibold text-gray-400 uppercase tracking-wide pb-2 border-b border-gray-100">
            <div className="col-span-1"></div>
            <div className="col-span-2">Coin</div>
            <div className="col-span-4 text-right">Price</div>
            <div className="col-span-3 text-right">Volume</div>
            <div className="col-span-2 text-right">Change</div>
          </div>
 
          {/* Rows */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50 mt-1">
            {markets.map((row) => (
              <div key={row.coin} className="grid grid-cols-12 items-center py-2 hover:bg-gray-50 rounded-lg transition">
                <div className="col-span-1">
                  <button onClick={() => toggleStar(row.coin)} className="text-sm leading-none">
                    {row.starred
                      ? <span className="text-yellow-400">★</span>
                      : <span className="text-gray-300 hover:text-yellow-400 transition">☆</span>}
                  </button>
                </div>
                <div className="col-span-2 text-sm font-semibold text-gray-800">{row.coin}</div>
                <div className="col-span-4 text-xs text-gray-600 text-right font-mono">{row.price}</div>
                <div className="col-span-3 text-xs text-gray-500 text-right">{row.volume}</div>
                <div className={`col-span-2 text-xs font-bold text-right ${row.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                  {row.change >= 0 ? "+" : ""}{row.change.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Crypto