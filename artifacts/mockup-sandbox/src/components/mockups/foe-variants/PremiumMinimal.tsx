import { useState } from "react";

const NUM = "01876247415";

export function PremiumMinimal() {
  const [plan, setPlan] = useState<"monthly" | "lifetime" | null>(null);
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);

  function copyNum() {
    navigator.clipboard.writeText(NUM);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  function activate() {
    if (!tg || !trx || !plan || !method) { alert("সব তথ্য পূরণ করুন"); return; }
    const msg = `💎 VIP Request\n👤 ${tg}\n📦 ${plan}\n💳 ${method}\n📝 ${trx}`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8] overflow-auto" style={{ fontFamily: "'Georgia', serif" }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-5 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-black tracking-tight text-gray-900">
              Father <span style={{ color: "#00aff0" }}>Expose</span>
            </h1>
            <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">Premium Membership</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-gray-900">345</p>
            <p className="text-[9px] text-gray-400">Members</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-5">
        {/* Content summary */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-3">Vault Contents</p>
          <div className="flex gap-4">
            <div className="flex-1 text-center py-3 rounded-xl" style={{ background: "#f0fafe" }}>
              <p className="text-xl font-black" style={{ color: "#00aff0" }}>45K+</p>
              <p className="text-[9px] text-gray-400 mt-0.5 font-bold">Videos</p>
            </div>
            <div className="flex-1 text-center py-3 rounded-xl" style={{ background: "#f0fafe" }}>
              <p className="text-xl font-black" style={{ color: "#00aff0" }}>76K+</p>
              <p className="text-[9px] text-gray-400 mt-0.5 font-bold">Pictures</p>
            </div>
            <div className="flex-1 text-center py-3 rounded-xl" style={{ background: "#f0fafe" }}>
              <p className="text-xl font-black" style={{ color: "#00aff0" }}>4yr</p>
              <p className="text-[9px] text-gray-400 mt-0.5 font-bold">Archive</p>
            </div>
          </div>
        </div>

        {/* Plan comparison */}
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-3 px-1">Choose Plan</p>
          <div className="space-y-2">
            {[
              {
                id: "monthly",
                name: "Monthly",
                price: "৳500",
                duration: "১ মাস",
                features: ["সব কনটেন্ট", "রেগুলার আপডেট", "বেসিক সাপোর্ট"],
              },
              {
                id: "lifetime",
                name: "Lifetime VIP",
                price: "৳1,000",
                duration: "আজীবন",
                features: ["সব কনটেন্ট", "রেগুলার আপডেট", "প্রাইমারি সাপোর্ট", "নতুন যোগ হওয়া সব"],
                popular: true,
              },
            ].map(({ id, name, price, duration, features, popular }) => (
              <button key={id} onClick={() => setPlan(id as "monthly" | "lifetime")}
                className="w-full text-left rounded-2xl p-4 transition-all duration-200 relative"
                style={{
                  background: plan === id ? "#fff" : "#fff",
                  border: plan === id ? "2px solid #00aff0" : "2px solid #f0f0f0",
                  boxShadow: plan === id ? "0 4px 16px rgba(0,175,240,0.12)" : "none"
                }}>
                {popular && (
                  <span className="absolute top-3 right-3 text-[8px] font-black px-2 py-0.5 rounded-full text-white uppercase" style={{ background: "#00aff0" }}>
                    BEST VALUE
                  </span>
                )}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-black text-gray-900">{name}</p>
                    <p className="text-[9px] text-gray-400 mt-0.5">{duration}</p>
                  </div>
                  <p className="text-xl font-black" style={{ color: "#00aff0" }}>{price}</p>
                </div>
                <div className="space-y-1 mt-3 pt-3 border-t border-gray-50">
                  {features.map(f => (
                    <div key={f} className="flex items-center gap-1.5">
                      <span className="text-[10px]" style={{ color: "#00aff0" }}>✓</span>
                      <p className="text-[10px] text-gray-500">{f}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all"
                    style={{ borderColor: plan === id ? "#00aff0" : "#ddd", background: plan === id ? "#00aff0" : "transparent" }}>
                    {plan === id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                  <p className="text-[10px] font-bold text-gray-400">{plan === id ? "Selected" : "Select"}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Payment method */}
        {plan && (
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-3 px-1">Payment Method</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "bKash", label: "bKash", color: "#e2136e" },
                { id: "Nagad", label: "Nagad", color: "#f58220" },
              ].map(({ id, label, color }) => (
                <button key={id} onClick={() => setMethod(id as "bKash" | "Nagad")}
                  className="py-3 rounded-xl font-bold text-sm transition-all duration-200"
                  style={{
                    background: method === id ? color : "#fff",
                    border: `2px solid ${method === id ? color : "#f0f0f0"}`,
                    color: method === id ? "#fff" : "#333"
                  }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Number + form */}
        {plan && method && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-2">
                {method} Agent Number
              </p>
              <div className="flex items-center justify-between">
                <p className="text-xl font-black text-gray-900 tracking-wide">{NUM}</p>
                <button onClick={copyNum}
                  className="text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all"
                  style={{ background: copied ? "rgba(0,175,240,0.1)" : "#f5f5f5", color: copied ? "#00aff0" : "#555" }}>
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>
              <p className="text-[9px] text-red-400 font-bold mt-2 uppercase">⚠ Agent Number — Cash Out Only</p>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-3">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">তথ্য পূরণ করুন</p>
              <div>
                <label className="text-[9px] font-bold text-gray-400 block mb-1">Telegram Username</label>
                <input value={tg} onChange={e => setTg(e.target.value)}
                  placeholder="@username"
                  className="w-full px-3 py-2.5 text-sm rounded-xl outline-none text-gray-800 border border-gray-100 transition-all"
                  style={{ background: "#f8f8f8" }}
                  onFocus={e => e.target.style.borderColor = "#00aff0"}
                  onBlur={e => e.target.style.borderColor = "#f0f0f0"}
                />
              </div>
              <div>
                <label className="text-[9px] font-bold text-gray-400 block mb-1">Transaction ID (TrxID)</label>
                <input value={trx} onChange={e => setTrx(e.target.value)}
                  placeholder="e.g. 8N77XV2L9G"
                  className="w-full px-3 py-2.5 text-sm rounded-xl outline-none text-gray-800 border border-gray-100 transition-all"
                  style={{ background: "#f8f8f8" }}
                  onFocus={e => e.target.style.borderColor = "#00aff0"}
                  onBlur={e => e.target.style.borderColor = "#f0f0f0"}
                />
              </div>
              <button onClick={activate}
                className="w-full py-3.5 rounded-xl font-black text-sm transition-all active:scale-95"
                style={{ background: "#00aff0", color: "#fff" }}>
                অ্যাক্টিভেট করুন
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
