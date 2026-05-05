import { useState } from "react";

const NUM = "01876247415";

export function DarkVault() {
  const [plan, setPlan] = useState<"monthly" | "lifetime" | null>(null);
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [step, setStep] = useState(1);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);

  function choosePlan(p: "monthly" | "lifetime") {
    setPlan(p);
    setStep(2);
  }
  function chooseMethod(m: "bKash" | "Nagad") {
    setMethod(m);
    setStep(3);
  }
  function copyNum() {
    navigator.clipboard.writeText(NUM);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  function activate() {
    if (!tg || !trx) { alert("সব তথ্য দিন"); return; }
    const msg = `💎 VIP Request\n👤 ${tg}\n📦 ${plan === "monthly" ? "Monthly ৳500" : "Lifetime ৳1000"}\n💳 ${method}\n📝 ${trx}`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="min-h-screen w-full bg-[#030308] text-white overflow-auto" style={{ fontFamily: "'Arial', sans-serif" }}>
      {/* Animated background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,100,255,0.12) 0%, transparent 70%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 80% 80%, rgba(0,175,240,0.06) 0%, transparent 60%)" }} />
        {/* Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00aff0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div className="relative z-10 px-5 pb-12">
        {/* Header */}
        <div className="pt-8 pb-6 text-center">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border" style={{ border: "1px solid rgba(0,175,240,0.3)", background: "rgba(0,175,240,0.08)", color: "#00aff0" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            345 Active Members
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tighter" style={{ textShadow: "0 0 30px rgba(0,175,240,0.4)" }}>
            Father Of <span style={{ color: "#00aff0" }}>Expose</span>
          </h1>
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">Premium Vault Portal</p>
        </div>

        {/* Vault banner */}
        <div className="mb-6 rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,175,240,0.2)", background: "linear-gradient(135deg, rgba(0,175,240,0.08) 0%, rgba(0,0,0,0) 100%)" }}>
          <div className="px-5 py-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">🔒 Vault Contents</span>
              <span className="text-[10px] px-2 py-0.5 rounded text-white font-bold" style={{ background: "#00aff0" }}>UNLOCKED</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3" style={{ background: "rgba(0,175,240,0.06)", border: "1px solid rgba(0,175,240,0.12)" }}>
                <p className="text-2xl font-black" style={{ color: "#00aff0" }}>45K+</p>
                <p className="text-[9px] text-gray-500 uppercase font-bold mt-0.5">𝙏𝘼𝙉𝙑𝙄𝙍 Videos</p>
              </div>
              <div className="rounded-xl p-3" style={{ background: "rgba(0,175,240,0.06)", border: "1px solid rgba(0,175,240,0.12)" }}>
                <p className="text-2xl font-black" style={{ color: "#00aff0" }}>76K+</p>
                <p className="text-[9px] text-gray-500 uppercase font-bold mt-0.5">N@ds Pics</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          {[1,2,3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300"
                style={{ background: step >= s ? "#00aff0" : "rgba(255,255,255,0.08)", color: step >= s ? "#000" : "#555", border: step >= s ? "none" : "1px solid #222" }}>
                {s}
              </div>
              {s < 3 && <div className="h-px flex-1" style={{ background: step > s ? "#00aff0" : "#1f1f1f" }} />}
            </div>
          ))}
        </div>

        {/* Step 1: Plan */}
        <div className="space-y-3 mb-5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">১. Plan বেছে নিন</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "monthly", label: "Monthly", price: "৳500", sub: "১ মাস" },
              { id: "lifetime", label: "Lifetime", price: "৳1000", sub: "আজীবন", popular: true },
            ].map(({ id, label, price, sub, popular }) => (
              <button key={id} onClick={() => choosePlan(id as "monthly" | "lifetime")}
                className="relative p-4 rounded-xl text-left transition-all duration-200 active:scale-95"
                style={{
                  background: plan === id ? "rgba(0,175,240,0.15)" : "rgba(255,255,255,0.03)",
                  border: plan === id ? "1px solid #00aff0" : "1px solid #1a1a1a",
                  boxShadow: plan === id ? "0 0 20px rgba(0,175,240,0.15)" : "none"
                }}>
                {popular && <span className="absolute -top-2 right-2 text-[8px] font-black px-2 py-0.5 rounded text-black uppercase" style={{ background: "#00aff0" }}>TOP</span>}
                <p className={`text-sm font-black ${id === "lifetime" ? "" : "text-white"}`} style={{ color: id === "lifetime" ? "#00aff0" : undefined }}>{label}</p>
                <p className="text-lg font-black text-white mt-1">{price}</p>
                <p className="text-[9px] text-gray-500 mt-0.5">{sub}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Payment method */}
        {step >= 2 && (
          <div className="space-y-3 mb-5">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">২. Payment Method</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "bKash", color: "#e2136e", emoji: "💗" },
                { id: "Nagad", color: "#f58220", emoji: "🟠" },
              ].map(({ id, color, emoji }) => (
                <button key={id} onClick={() => chooseMethod(id as "bKash" | "Nagad")}
                  className="py-3.5 rounded-xl font-bold text-sm transition-all duration-200 active:scale-95"
                  style={{
                    background: method === id ? color : "rgba(255,255,255,0.03)",
                    border: method === id ? `1px solid ${color}` : "1px solid #1a1a1a",
                    color: method === id ? "#fff" : "#888"
                  }}>
                  {emoji} {id}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Payment details */}
        {step >= 3 && method && (
          <div className="space-y-4">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">৩. Payment করুন</p>
            <div className="rounded-2xl p-4" style={{ background: "rgba(0,0,0,0.5)", border: "1px solid #1a1a1a" }}>
              <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: method === "bKash" ? "#e2136e" : "#f58220" }}>
                {method} Agent Number
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black tracking-wide">{NUM}</span>
                <button onClick={copyNum} className="text-sm px-3 py-1.5 rounded-lg font-bold transition-all active:scale-90"
                  style={{ background: "rgba(255,255,255,0.08)", color: copied ? "#22c55e" : "#aaa" }}>
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>
              <div className="mt-3 text-[9px] font-bold text-red-400 uppercase bg-red-500/10 rounded-lg py-2 px-3 border border-red-500/20">
                ⚠ Agent নাম্বার — শুধু Cash Out করুন
              </div>
            </div>

            <input value={tg} onChange={e => setTg(e.target.value)} placeholder="Telegram username (@username)"
              className="w-full px-4 py-3.5 rounded-xl text-white text-sm outline-none transition-all"
              style={{ background: "rgba(0,0,0,0.4)", border: "1px solid #1f1f1f", borderRadius: "12px" }}
              onFocus={e => e.target.style.borderColor = "#00aff0"}
              onBlur={e => e.target.style.borderColor = "#1f1f1f"}
            />
            <input value={trx} onChange={e => setTrx(e.target.value)} placeholder="Transaction ID (TrxID)"
              className="w-full px-4 py-3.5 rounded-xl text-white text-sm outline-none"
              style={{ background: "rgba(0,0,0,0.4)", border: "1px solid #1f1f1f", borderRadius: "12px" }}
              onFocus={e => e.target.style.borderColor = "#00aff0"}
              onBlur={e => e.target.style.borderColor = "#1f1f1f"}
            />
            <button onClick={activate} className="w-full py-4 rounded-full font-black uppercase text-sm tracking-wider transition-all active:scale-95"
              style={{ background: "linear-gradient(90deg, #00aff0, #0080cc)", color: "#fff", boxShadow: "0 8px 24px rgba(0,175,240,0.35)" }}>
              অ্যাক্টিভেট করুন →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
