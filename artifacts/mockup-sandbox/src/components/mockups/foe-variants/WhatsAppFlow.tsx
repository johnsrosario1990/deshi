import { useState } from "react";

const NUM = "01876247415";

type Message = { from: "bot" | "user"; text: string; time: string };

function timeNow() {
  const d = new Date();
  return d.getHours().toString().padStart(2,"0") + ":" + d.getMinutes().toString().padStart(2,"0");
}

export function WhatsAppFlow() {
  const [phase, setPhase] = useState<"welcome" | "plan" | "method" | "number" | "form" | "done">("welcome");
  const [plan, setPlan] = useState<"Monthly ৳500" | "Lifetime ৳1000" | null>(null);
  const [method, setMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [tg, setTg] = useState("");
  const [trx, setTrx] = useState("");
  const [copied, setCopied] = useState(false);
  const [msgs, setMsgs] = useState<Message[]>([
    { from: "bot", text: "👋 স্বাগতম! Father Of Expose VIP-তে আপনাকে স্বাগত জানাই। কোন plan নিতে চান?", time: timeNow() }
  ]);

  function addMsg(from: "bot" | "user", text: string) {
    setMsgs(prev => [...prev, { from, text, time: timeNow() }]);
  }

  function selectPlan(p: "Monthly ৳500" | "Lifetime ৳1000") {
    setPlan(p);
    addMsg("user", p);
    setTimeout(() => {
      addMsg("bot", `চমৎকার! ${p} plan। এখন payment method বেছে নিন:`);
      setPhase("method");
    }, 400);
  }

  function selectMethod(m: "bKash" | "Nagad") {
    setMethod(m);
    addMsg("user", m);
    setTimeout(() => {
      addMsg("bot", `${m} এজেন্ট নাম্বারে Cash Out করুন: ${NUM}\n\n⚠️ শুধুমাত্র Cash Out করুন।`);
      setPhase("number");
    }, 400);
  }

  function confirmPayment() {
    addMsg("user", "পেমেন্ট করা হয়েছে");
    setTimeout(() => {
      addMsg("bot", "আপনার Telegram username ও TrxID দিন:");
      setPhase("form");
    }, 400);
  }

  function submit() {
    if (!tg || !trx) { alert("সব দিন"); return; }
    const msg = `💎 VIP\n👤 ${tg}\n📦 ${plan}\n💳 ${method}\n📝 ${trx}`;
    window.open(`https://wa.me/8801316596799?text=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ECE5DD", fontFamily: "'Arial', sans-serif" }}>
      {/* WhatsApp header */}
      <div className="sticky top-0 z-10 px-3 py-2.5 flex items-center gap-3" style={{ background: "#075E54" }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-black" style={{ background: "#128C7E" }}>
          FE
        </div>
        <div>
          <p className="text-white text-sm font-bold">Father Of Expose VIP</p>
          <p className="text-[10px]" style={{ color: "#25D366" }}>● Online</p>
        </div>
        <div className="ml-auto flex gap-3 text-white opacity-60">
          <span className="text-lg">📹</span>
          <span className="text-lg">📞</span>
          <span className="text-lg">⋮</span>
        </div>
      </div>

      {/* Stats banner */}
      <div className="mx-3 mt-3 p-3 rounded-xl text-center" style={{ background: "rgba(7,94,84,0.08)" }}>
        <p className="text-[10px] font-bold text-gray-600 uppercase">🔒 VIP Vault</p>
        <p className="text-xs text-gray-700 mt-0.5">45,467 Videos • 76,754 Pics • 345 Members</p>
      </div>

      {/* Messages */}
      <div className="flex-1 px-3 py-4 space-y-3 overflow-auto">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
            <div className="max-w-[80%] px-3 py-2 rounded-xl relative"
              style={{
                background: m.from === "user" ? "#DCF8C6" : "#fff",
                borderRadius: m.from === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
              }}>
              <p className="text-sm text-gray-800 whitespace-pre-line leading-relaxed">{m.text}</p>
              <p className="text-[9px] text-gray-400 text-right mt-1">{m.time} {m.from === "user" ? "✓✓" : ""}</p>
            </div>
          </div>
        ))}

        {/* Action buttons */}
        {phase === "welcome" && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl p-3 shadow-sm space-y-2 w-[85%]">
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Plan বেছে নিন</p>
              {(["Monthly ৳500", "Lifetime ৳1000"] as const).map(p => (
                <button key={p} onClick={() => { selectPlan(p); setPhase("plan"); }}
                  className="w-full py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 text-left px-3"
                  style={{ background: p.includes("1000") ? "#075E54" : "#f0f0f0", color: p.includes("1000") ? "#fff" : "#333", border: "none" }}>
                  {p.includes("1000") ? "⭐ " : ""}{p}
                  {p.includes("1000") && <span className="text-[9px] ml-2 opacity-70">POPULAR</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === "method" && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl p-3 shadow-sm space-y-2 w-[85%]">
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Payment Method</p>
              {(["bKash", "Nagad"] as const).map(m => (
                <button key={m} onClick={() => selectMethod(m)}
                  className="w-full py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95"
                  style={{ background: m === "bKash" ? "#e2136e" : "#f58220", color: "#fff" }}>
                  {m === "bKash" ? "💗" : "🟠"} {m}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === "number" && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl p-3 shadow-sm w-[85%]">
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">{method} Agent Number</p>
              <div className="flex items-center justify-between mb-3 p-2 rounded-lg" style={{ background: "#f5f5f5" }}>
                <span className="text-base font-black text-gray-800">{NUM}</span>
                <button onClick={() => { navigator.clipboard.writeText(NUM); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                  className="text-[9px] font-bold px-2 py-1 rounded"
                  style={{ background: copied ? "#25D366" : "#075E54", color: "#fff" }}>
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <button onClick={confirmPayment}
                className="w-full py-2.5 rounded-xl text-sm font-bold"
                style={{ background: "#25D366", color: "#fff" }}>
                পেমেন্ট করেছি ✓
              </button>
            </div>
          </div>
        )}

        {phase === "form" && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl p-3 shadow-sm w-[85%] space-y-2">
              <p className="text-[10px] text-gray-400 uppercase font-bold">তথ্য দিন</p>
              <input value={tg} onChange={e => setTg(e.target.value)}
                placeholder="Telegram username"
                className="w-full px-3 py-2 text-sm rounded-lg outline-none text-gray-800"
                style={{ background: "#f5f5f5", border: "1px solid #eee" }} />
              <input value={trx} onChange={e => setTrx(e.target.value)}
                placeholder="TrxID"
                className="w-full px-3 py-2 text-sm rounded-lg outline-none text-gray-800"
                style={{ background: "#f5f5f5", border: "1px solid #eee" }} />
              <button onClick={submit}
                className="w-full py-2.5 rounded-xl text-sm font-bold"
                style={{ background: "#075E54", color: "#fff" }}>
                অ্যাক্টিভেট করুন →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
