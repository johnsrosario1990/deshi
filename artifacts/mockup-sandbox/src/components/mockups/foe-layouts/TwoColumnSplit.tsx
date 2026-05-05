import { useState } from "react";

const NUM = "01876247415";

export function TwoColumnSplit() {
  const [plan, setPlan] = useState<"Monthly" | "Lifetime" | null>(null);
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);

  function activate() {
    if (!tg || !trx || !plan || !method) { alert("সব তথ্য পূরণ করুন।"); return; }
    const msg = `💎 VIP Request\n━━━━━━━━━━━━━━\n👤 User: ${tg}\n📦 Plan: ${plan}\n💳 Method: ${method}\n📝 TrxID: ${trx}\n━━━━━━━━━━━━━━\nভেরিফাই করে অ্যাড দিন।`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="h-screen bg-black text-white flex overflow-hidden" style={{ fontFamily: "Arial, sans-serif" }}>
      {/* ── LEFT PANEL (narrow, sticky) ── */}
      <div className="w-[240px] flex-shrink-0 flex flex-col border-r" style={{ borderColor: "#111", background: "rgba(255,255,255,0.02)" }}>
        {/* Brand */}
        <div className="px-5 pt-6 pb-5 border-b" style={{ borderColor: "#111" }}>
          <h1 className="text-base font-black uppercase tracking-tight leading-tight">
            Father Of<br />
            <span style={{ color: "#00aff0" }}>Expose</span>
          </h1>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">345 Members</p>
          </div>
        </div>

        {/* Vault stats — stacked vertically in left column */}
        <div className="px-4 py-4 border-b space-y-3" style={{ borderColor: "#111" }}>
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-wider">🔒 Vault</p>
          <div>
            <p className="text-2xl font-black" style={{ color: "#00aff0" }}>45,467+</p>
            <p className="text-[9px] text-gray-500 uppercase font-bold">𝙏𝘼𝙉𝙑𝙄𝙍 Videos</p>
          </div>
          <div>
            <p className="text-2xl font-black" style={{ color: "#00aff0" }}>76,754+</p>
            <p className="text-[9px] text-gray-500 uppercase font-bold">N@ds Pics</p>
          </div>
        </div>

        {/* Plan selector — in left column */}
        <div className="px-4 py-4 flex-1">
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-wider mb-3">Plan</p>
          <div className="space-y-2">
            {[
              { id: "Monthly", price: "৳500", sub: "১ মাস" },
              { id: "Lifetime", price: "৳1000", sub: "আজীবন", popular: true },
            ].map(({ id, price, sub, popular }) => (
              <button key={id} onClick={() => setPlan(id as "Monthly" | "Lifetime")}
                className="w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 relative"
                style={{
                  background: plan === id ? "rgba(0,175,240,0.12)" : "rgba(255,255,255,0.03)",
                  border: plan === id ? "1px solid #00aff0" : "1px solid #1a1a1a",
                }}>
                {popular && <span className="absolute -top-1.5 right-2 text-[7px] font-black px-1.5 py-0.5 rounded text-black" style={{ background: "#00aff0" }}>HOT</span>}
                <p className="text-xs font-bold" style={{ color: id === "Lifetime" ? "#00aff0" : "#fff" }}>{id}</p>
                <p className="text-base font-black text-white">{price}</p>
                <p className="text-[8px] text-gray-500">{sub}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom badge */}
        <div className="px-4 pb-4">
          <p className="text-[8px] text-gray-700 text-center">Premium Portal</p>
        </div>
      </div>

      {/* ── RIGHT PANEL (wide, scrollable checkout) ── */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Right header bar */}
        <div className="px-6 py-4 border-b flex items-center justify-between sticky top-0 z-10" style={{ borderColor: "#111", background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Checkout</p>
            {plan
              ? <p className="text-sm font-black text-white mt-0.5">{plan} — {plan === "Monthly" ? "৳500" : "৳1000"}</p>
              : <p className="text-sm text-gray-600 mt-0.5">← Plan বেছে নিন</p>}
          </div>
          {plan && (
            <span className="text-[9px] font-black px-2 py-1 rounded-full" style={{ background: "rgba(0,175,240,0.15)", color: "#00aff0", border: "1px solid rgba(0,175,240,0.3)" }}>
              {plan} ✓
            </span>
          )}
        </div>

        <div className="px-6 py-6 space-y-6 flex-1">
          {/* ① Telegram */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase italic block">১. টেলিগ্রাম ইউজারনেম</label>
            <input value={tg} onChange={e => setTg(e.target.value)}
              placeholder="উদাহরণ: @𝙏𝘼𝙉𝙑𝙄𝙍_DANK"
              className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
              onFocus={e => e.target.style.borderColor = "#00aff0"}
              onBlur={e => e.target.style.borderColor = "#1f1f1f"}
            />
          </div>

          {/* ② Payment method — horizontal row */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase italic block">২. পেমেন্ট মেথড</label>
            <div className="flex gap-3">
              {[
                { id: "bKash", color: "#e2136e" },
                { id: "Nagad", color: "#f58220" },
              ].map(({ id, color }) => (
                <button key={id} onClick={() => setMethod(id as "bKash" | "Nagad")}
                  className="flex-1 py-3 rounded-xl font-bold text-sm transition-all"
                  style={{ background: method === id ? color : "rgba(255,255,255,0.04)", color: "#fff", border: `1px solid ${method === id ? color : "#1f1f1f"}` }}>
                  {id}
                </button>
              ))}
            </div>
          </div>

          {/* ③ Number box — full width horizontal */}
          {method && (
            <div className="rounded-2xl p-4 space-y-2" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1a1a1a" }}>
              <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: method === "bKash" ? "#e2136e" : "#f58220" }}>
                {method} Agent Number
              </p>
              <div className="flex items-center justify-between">
                <p className="text-xl font-black tracking-wide">{NUM}</p>
                <button onClick={() => { navigator.clipboard.writeText(NUM); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                  style={{ background: copied ? "rgba(0,175,240,0.2)" : "rgba(255,255,255,0.08)", color: copied ? "#00aff0" : "#888" }}>
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>
              <p className="text-[9px] text-red-400 font-bold uppercase border-t border-white/5 pt-2">⚠ এজেন্ট নাম্বার — শুধু Cash Out করুন</p>
            </div>
          )}

          {/* ④ TrxID */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase italic block">৩. ট্রানজ্যাকশন আইডি (TrxID)</label>
            <input value={trx} onChange={e => setTrx(e.target.value)}
              placeholder="উদাহরণ: 8N77XV2L9G"
              className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
              onFocus={e => e.target.style.borderColor = "#00aff0"}
              onBlur={e => e.target.style.borderColor = "#1f1f1f"}
            />
          </div>

          {/* Activate */}
          <button onClick={activate}
            className="w-full py-4 rounded-full font-black uppercase text-sm tracking-wider transition-all active:scale-95"
            style={{ background: "#00aff0", color: "#fff", boxShadow: "0 6px 20px rgba(0,175,240,0.3)" }}>
            অ্যাক্টিভেট করুন
          </button>
        </div>
      </div>
    </div>
  );
}
