import { useState } from "react";

const NUM = "01876247415";

export function DenseSingleScreen() {
  const [plan, setPlan] = useState<"Monthly" | "Lifetime">("Lifetime");
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);

  function activate() {
    if (!tg || !trx || !method) { alert("সব পূরণ করুন।"); return; }
    const msg = `💎 VIP Request\n👤 User: ${tg}\n📦 Plan: ${plan}\n💳 Method: ${method}\n📝 TrxID: ${trx}\nভেরিফাই করে অ্যাড দিন।`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden px-4 py-3"
      style={{ fontFamily: "Arial, sans-serif", gap: "10px" }}>

      {/* ── ROW 1: Brand + stats inline ── */}
      <div className="flex items-center justify-between flex-shrink-0 pb-2 border-b" style={{ borderColor: "#111" }}>
        <div className="flex items-center gap-3">
          <h1 className="text-base font-black uppercase tracking-tight">
            Father Of <span style={{ color: "#00aff0" }}>Expose</span>
          </h1>
          <span className="text-[8px] px-1.5 py-0.5 rounded font-black uppercase" style={{ background: "rgba(0,175,240,0.15)", color: "#00aff0", border: "1px solid rgba(0,175,240,0.3)" }}>
            VIP
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] font-black" style={{ color: "#00aff0" }}>45K+</p>
            <p className="text-[7px] text-gray-600 uppercase">Videos</p>
          </div>
          <div className="w-px h-6" style={{ background: "#1a1a1a" }} />
          <div className="text-right">
            <p className="text-[10px] font-black" style={{ color: "#00aff0" }}>76K+</p>
            <p className="text-[7px] text-gray-600 uppercase">Pics</p>
          </div>
          <div className="w-px h-6" style={{ background: "#1a1a1a" }} />
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-400">345</p>
            <p className="text-[7px] text-gray-600 uppercase">Members</p>
          </div>
        </div>
      </div>

      {/* ── ROW 2: Plan toggle pill ── */}
      <div className="flex-shrink-0">
        <p className="text-[8px] text-gray-600 uppercase font-bold tracking-wider mb-1.5">Membership Plan</p>
        <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid #1a1a1a" }}>
          {[
            { id: "Monthly", price: "৳500", sub: "১ মাস" },
            { id: "Lifetime", price: "৳1000", sub: "আজীবন • POPULAR" },
          ].map(({ id, price, sub }) => (
            <button key={id} onClick={() => setPlan(id as "Monthly" | "Lifetime")}
              className="flex-1 py-2 text-center transition-all duration-200"
              style={{
                background: plan === id ? "rgba(0,175,240,0.12)" : "transparent",
                borderRight: id === "Monthly" ? "1px solid #1a1a1a" : "none",
              }}>
              <p className="text-[9px] font-bold uppercase" style={{ color: plan === id ? "#00aff0" : "#444" }}>{id}</p>
              <p className="text-sm font-black text-white leading-tight">{price}</p>
              <p className="text-[7px] text-gray-600 mt-0.5">{sub}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── ROW 3: Description — condensed single line ── */}
      <div className="flex-shrink-0 px-3 py-2 rounded-lg text-[9px] text-gray-500 italic leading-relaxed" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #111" }}>
        {plan === "Monthly"
          ? "১ লাখ+ কালেকশন ২০২২-২০২৬ | ৫০০ টাকায় ১ মাস | রেগুলার আপডেট"
          : "১ লাখ+ কালেকশন ২০২২-২০২৬ | ১০০০ টাকায় লাইফটাইম | VIP সাপোর্ট + আপডেট"}
      </div>

      {/* ── ROW 4: Telegram + TrxID side by side ── */}
      <div className="flex gap-2 flex-shrink-0">
        <div className="flex-1">
          <p className="text-[8px] text-gray-600 uppercase font-bold mb-1">১. Telegram</p>
          <input value={tg} onChange={e => setTg(e.target.value)}
            placeholder="@username"
            className="w-full px-3 py-2 rounded-lg text-white text-xs outline-none"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
            onFocus={e => e.target.style.borderColor = "#00aff0"}
            onBlur={e => e.target.style.borderColor = "#1f1f1f"}
          />
        </div>
        <div className="flex-1">
          <p className="text-[8px] text-gray-600 uppercase font-bold mb-1">৩. TrxID</p>
          <input value={trx} onChange={e => setTrx(e.target.value)}
            placeholder="8N77XV2L9G"
            className="w-full px-3 py-2 rounded-lg text-white text-xs outline-none"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
            onFocus={e => e.target.style.borderColor = "#00aff0"}
            onBlur={e => e.target.style.borderColor = "#1f1f1f"}
          />
        </div>
      </div>

      {/* ── ROW 5: Payment method ── */}
      <div className="flex-shrink-0">
        <p className="text-[8px] text-gray-600 uppercase font-bold mb-1.5">২. পেমেন্ট মেথড</p>
        <div className="flex gap-2">
          {[
            { id: "bKash", color: "#e2136e" },
            { id: "Nagad", color: "#f58220" },
          ].map(({ id, color }) => (
            <button key={id} onClick={() => setMethod(id as "bKash" | "Nagad")}
              className="flex-1 py-2 rounded-lg font-bold text-xs transition-all"
              style={{ background: method === id ? color : "rgba(255,255,255,0.04)", color: "#fff", border: `1px solid ${method === id ? color : "#1a1a1a"}` }}>
              {id}
            </button>
          ))}
        </div>
      </div>

      {/* ── ROW 6: Payment number (compact horizontal) ── */}
      {method && (
        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl flex-shrink-0" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1a1a1a" }}>
          <div>
            <p className="text-[7px] font-bold uppercase tracking-widest" style={{ color: method === "bKash" ? "#e2136e" : "#f58220" }}>
              {method} Agent
            </p>
            <p className="text-base font-black tracking-wide mt-0.5">{NUM}</p>
          </div>
          <div className="text-right">
            <button onClick={() => { navigator.clipboard.writeText(NUM); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all block"
              style={{ background: copied ? "rgba(0,175,240,0.2)" : "rgba(255,255,255,0.08)", color: copied ? "#00aff0" : "#888" }}>
              {copied ? "✓" : "Copy"}
            </button>
            <p className="text-[7px] text-red-400 font-bold mt-1">Cash Out Only</p>
          </div>
        </div>
      )}

      {/* ── ROW 7: Activate — always visible at bottom ── */}
      <div className="flex-1 flex items-end">
        <button onClick={activate}
          className="w-full py-3.5 rounded-full font-black uppercase text-sm tracking-wider transition-all active:scale-95"
          style={{ background: "#00aff0", color: "#fff", boxShadow: "0 4px 16px rgba(0,175,240,0.3)" }}>
          অ্যাক্টিভেট করুন
        </button>
      </div>
    </div>
  );
}
