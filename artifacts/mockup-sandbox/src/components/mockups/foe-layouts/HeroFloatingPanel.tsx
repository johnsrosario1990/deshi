import { useState } from "react";

const NUM = "01876247415";

export function HeroFloatingPanel() {
  const [plan, setPlan] = useState<"Monthly" | "Lifetime" | null>(null);
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  function selectPlan(p: "Monthly" | "Lifetime") {
    setPlan(p);
    setExpanded(true);
  }
  function activate() {
    if (!tg || !trx || !plan || !method) { alert("সব তথ্য পূরণ করুন।"); return; }
    const msg = `💎 VIP Request\n👤 User: ${tg}\n📦 Plan: ${plan}\n💳 Method: ${method}\n📝 TrxID: ${trx}\nভেরিফাই করে অ্যাড দিন।`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden" style={{ fontFamily: "Arial, sans-serif" }}>

      {/* ══════ TOP HERO — takes upper portion ══════ */}
      <div className="relative flex-shrink-0 flex flex-col items-center justify-center text-center px-5"
        style={{
          height: expanded ? "32%" : "52%",
          transition: "height 0.4s cubic-bezier(0.4,0,0.2,1)",
          background: "radial-gradient(ellipse 100% 150% at 50% 0%, rgba(0,175,240,0.1) 0%, transparent 70%)",
        }}>
        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.04]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hgrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#00aff0" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hgrid)"/>
          </svg>
        </div>

        <div className="relative z-10">
          <p className="text-[8px] text-gray-600 uppercase tracking-widest font-bold mb-2">🔒 VIP VAULT UNLOCKED</p>
          <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">
            Father Of<br />
            <span style={{ color: "#00aff0", textShadow: "0 0 24px rgba(0,175,240,0.4)" }}>Expose</span>
          </h1>

          {/* Stats — large, prominent, centered */}
          <div className="flex items-center justify-center gap-5 mt-4">
            <div>
              <p className="text-xl font-black" style={{ color: "#00aff0" }}>45,467+</p>
              <p className="text-[8px] text-gray-500 uppercase font-bold">Videos</p>
            </div>
            <div className="w-px h-8" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div>
              <p className="text-xl font-black" style={{ color: "#00aff0" }}>76,754+</p>
              <p className="text-[8px] text-gray-500 uppercase font-bold">Pics</p>
            </div>
            <div className="w-px h-8" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div>
              <p className="text-xl font-black text-gray-400">345</p>
              <p className="text-[8px] text-gray-500 uppercase font-bold">Members</p>
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-6 overflow-hidden">
          <div className="absolute bottom-0 left-[-10%] right-[-10%] h-12 rounded-t-[50%]" style={{ background: "#0c0c0c" }} />
        </div>
      </div>

      {/* ══════ BOTTOM FLOATING PANEL — stacked vertically, scrollable ══════ */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ background: "#0c0c0c" }}>

        {/* Plan selection — large pill toggle */}
        <div>
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-wider mb-2">Membership Plan বেছে নিন</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "Monthly", price: "৳500", sub: "১ মাস" },
              { id: "Lifetime", price: "৳1000", sub: "আজীবন", popular: true },
            ].map(({ id, price, sub, popular }) => (
              <button key={id} onClick={() => selectPlan(id as "Monthly" | "Lifetime")}
                className="py-3 px-3 rounded-2xl text-left relative transition-all duration-200 active:scale-95"
                style={{
                  background: plan === id ? "rgba(0,175,240,0.12)" : "rgba(255,255,255,0.03)",
                  border: plan === id ? "1px solid #00aff0" : "1px solid #1a1a1a",
                  boxShadow: plan === id ? "0 0 16px rgba(0,175,240,0.1)" : "none",
                }}>
                {popular && (
                  <span className="absolute -top-2 right-2 text-[7px] font-black px-1.5 py-0.5 rounded text-black" style={{ background: "#00aff0" }}>HOT</span>
                )}
                <p className="text-xs font-bold" style={{ color: id === "Lifetime" ? "#00aff0" : "#ccc" }}>{id}</p>
                <p className="text-lg font-black text-white">{price}</p>
                <p className="text-[8px] text-gray-600 mt-0.5">{sub}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Payment + form — only shown after plan picked */}
        {expanded && (
          <>
            {/* Payment method */}
            <div>
              <p className="text-[9px] text-gray-600 uppercase font-bold tracking-wider mb-2">পেমেন্ট মেথড</p>
              <div className="grid grid-cols-2 gap-2">
                {[{ id: "bKash", color: "#e2136e" }, { id: "Nagad", color: "#f58220" }].map(({ id, color }) => (
                  <button key={id} onClick={() => setMethod(id as "bKash" | "Nagad")}
                    className="py-2.5 rounded-xl font-bold text-sm transition-all"
                    style={{ background: method === id ? color : "rgba(255,255,255,0.04)", color: "#fff", border: `1px solid ${method === id ? color : "#1a1a1a"}` }}>
                    {id}
                  </button>
                ))}
              </div>
            </div>

            {/* Agent number — full width horizontal strip */}
            {method && (
              <div className="flex items-center justify-between rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1a1a1a" }}>
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-widest" style={{ color: method === "bKash" ? "#e2136e" : "#f58220" }}>
                    {method} Agent
                  </p>
                  <p className="text-lg font-black mt-0.5">{NUM}</p>
                  <p className="text-[8px] text-red-400 font-bold mt-1">⚠ Cash Out Only</p>
                </div>
                <button onClick={() => { navigator.clipboard.writeText(NUM); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                  className="px-3 py-2 rounded-xl text-xs font-bold transition-all"
                  style={{ background: copied ? "rgba(0,175,240,0.15)" : "rgba(255,255,255,0.08)", color: copied ? "#00aff0" : "#888" }}>
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>
            )}

            {/* Inputs — Telegram above TrxID, full width */}
            <div className="space-y-2">
              <input value={tg} onChange={e => setTg(e.target.value)}
                placeholder="Telegram username (@username)"
                className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
                onFocus={e => e.target.style.borderColor = "#00aff0"}
                onBlur={e => e.target.style.borderColor = "#1f1f1f"}
              />
              <input value={trx} onChange={e => setTrx(e.target.value)}
                placeholder="Transaction ID (TrxID)"
                className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
                onFocus={e => e.target.style.borderColor = "#00aff0"}
                onBlur={e => e.target.style.borderColor = "#1f1f1f"}
              />
            </div>

            {/* Activate — anchored at bottom of panel */}
            <button onClick={activate}
              className="w-full py-4 rounded-full font-black uppercase text-sm tracking-wider transition-all active:scale-95"
              style={{ background: "#00aff0", color: "#fff", boxShadow: "0 6px 20px rgba(0,175,240,0.3)" }}>
              অ্যাক্টিভেট করুন
            </button>
          </>
        )}
      </div>
    </div>
  );
}
