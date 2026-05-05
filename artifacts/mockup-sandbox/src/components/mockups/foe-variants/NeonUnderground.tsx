import { useState } from "react";

const NUM = "01876247415";

export function NeonUnderground() {
  const [plan, setPlan] = useState<"monthly" | "lifetime">("lifetime");
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  function copyNum() {
    navigator.clipboard.writeText(NUM);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  function activate() {
    if (!tg || !trx || !method) { alert("সব পূরণ করুন"); return; }
    const msg = `💎 VIP Request\n👤 ${tg}\n📦 ${plan}\n💳 ${method}\n📝 ${trx}`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-auto" style={{ fontFamily: "monospace" }}>
      {/* Scanline + noise overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 4px)"
      }} />
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        background: "radial-gradient(ellipse at 50% 0%, rgba(0,255,136,0.08) 0%, transparent 60%)"
      }} />

      <div className="relative z-10 px-4 pb-10">
        {/* Header */}
        <div className="py-6 border-b" style={{ borderColor: "rgba(0,255,136,0.2)" }}>
          <div className="flex items-center justify-between mb-1">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "#00ff88" }}>// SYSTEM ACCESS</p>
              <h1 className="text-xl font-black uppercase tracking-tighter mt-0.5">
                FATHER.OF.<span style={{ color: "#00ff88", textShadow: "0 0 10px rgba(0,255,136,0.5)" }}>EXPOSE</span>
              </h1>
            </div>
            <div className="text-right">
              <p className="text-[9px]" style={{ color: "#00ff88" }}>345 USERS</p>
              <p className="text-[8px] text-gray-600">ONLINE</p>
            </div>
          </div>
        </div>

        {/* Stats: terminal style */}
        <div className="my-5 p-4 rounded-lg" style={{ background: "rgba(0,255,136,0.04)", border: "1px solid rgba(0,255,136,0.15)" }}>
          <p className="text-[9px] mb-3" style={{ color: "#00ff88" }}>$ ls -la /vault/content</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-xs text-gray-500">videos/</p>
              <p className="text-xl font-black" style={{ color: "#00ff88" }}>45,467</p>
              <p className="text-[8px] text-gray-600">𝙏𝘼𝙉𝙑𝙄𝙍_leaked/</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">images/</p>
              <p className="text-xl font-black" style={{ color: "#00ff88" }}>76,754</p>
              <p className="text-[8px] text-gray-600">nudes_pack/</p>
            </div>
          </div>
        </div>

        {/* Plan toggle - pill style */}
        <div className="mb-5">
          <p className="text-[9px] font-bold text-gray-600 uppercase mb-2">// SELECT_TIER</p>
          <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid rgba(0,255,136,0.2)" }}>
            {[
              { id: "monthly", label: "MONTHLY", price: "৳500" },
              { id: "lifetime", label: "LIFETIME", price: "৳1000" },
            ].map(({ id, label, price }) => (
              <button key={id} onClick={() => setPlan(id as "monthly" | "lifetime")}
                className="flex-1 py-3 text-center transition-all duration-200"
                style={{
                  background: plan === id ? "rgba(0,255,136,0.15)" : "transparent",
                  borderRight: id === "monthly" ? "1px solid rgba(0,255,136,0.2)" : "none",
                }}>
                <p className="text-[9px] font-bold uppercase" style={{ color: plan === id ? "#00ff88" : "#444" }}>{label}</p>
                <p className="text-base font-black mt-0.5" style={{ color: plan === id ? "#fff" : "#333" }}>{price}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-5 p-3 rounded" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #111" }}>
          <p className="text-[10px] text-gray-500 leading-relaxed">
            {plan === "monthly"
              ? "> ১ লাখ+ কালেকশন | ২০২২-২০২৬ | ৫০০ টাকায় ১ মাস | রেগুলার আপডেট"
              : "> ১ লাখ+ কালেকশন | ২০২২-২০২৬ | ১০০০ টাকায় লাইফটাইম | VIP সাপোর্ট"}
          </p>
        </div>

        {/* Payment Method */}
        <div className="mb-5">
          <p className="text-[9px] font-bold text-gray-600 uppercase mb-2">// PAYMENT_GATEWAY</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "bKash", color: "#e2136e", tag: "BKASH" },
              { id: "Nagad", color: "#f58220", tag: "NAGAD" },
            ].map(({ id, color, tag }) => (
              <button key={id} onClick={() => { setMethod(id as "bKash" | "Nagad"); setShowPayment(true); }}
                className="py-3 rounded font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95"
                style={{
                  background: method === id ? color : "rgba(255,255,255,0.03)",
                  border: `1px solid ${method === id ? color : "#1a1a1a"}`,
                  color: method === id ? "#fff" : "#333"
                }}>
                [{tag}]
              </button>
            ))}
          </div>
        </div>

        {/* Payment box */}
        {showPayment && method && (
          <div className="space-y-3 animate-in fade-in duration-300">
            <div className="p-4 rounded-lg" style={{ background: "#0a0a0a", border: `1px solid ${method === "bKash" ? "#e2136e44" : "#f5822044"}` }}>
              <p className="text-[8px] font-bold uppercase tracking-widest mb-1.5" style={{ color: method === "bKash" ? "#e2136e" : "#f58220" }}>
                {method} AGENT NUMBER
              </p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-black tracking-widest">{NUM}</span>
                <button onClick={copyNum} className="text-[9px] font-bold px-2 py-1 rounded uppercase transition-all"
                  style={{ background: copied ? "rgba(0,255,136,0.2)" : "rgba(255,255,255,0.08)", color: copied ? "#00ff88" : "#555" }}>
                  {copied ? "COPIED" : "COPY"}
                </button>
              </div>
              <p className="mt-2 text-[8px] uppercase font-bold text-red-500">⚠ AGENT — CASH OUT ONLY</p>
            </div>

            <input value={tg} onChange={e => setTg(e.target.value)}
              placeholder="TELEGRAM_USERNAME"
              className="w-full px-3 py-3 text-xs text-white bg-black outline-none rounded"
              style={{ border: "1px solid #1a1a1a", letterSpacing: "0.05em" }}
              onFocus={e => e.target.style.borderColor = "#00ff88"}
              onBlur={e => e.target.style.borderColor = "#1a1a1a"}
            />
            <input value={trx} onChange={e => setTrx(e.target.value)}
              placeholder="TRANSACTION_ID"
              className="w-full px-3 py-3 text-xs text-white bg-black outline-none rounded"
              style={{ border: "1px solid #1a1a1a", letterSpacing: "0.05em" }}
              onFocus={e => e.target.style.borderColor = "#00ff88"}
              onBlur={e => e.target.style.borderColor = "#1a1a1a"}
            />

            <button onClick={activate} className="w-full py-4 rounded font-black text-sm uppercase tracking-widest transition-all active:scale-95"
              style={{ background: "rgba(0,255,136,0.12)", border: "1px solid rgba(0,255,136,0.4)", color: "#00ff88" }}>
              EXECUTE_ACTIVATION →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
