import { useState, useEffect } from "react";
import { Route, Switch } from "wouter";
import Carousel from "./components/Carousel";
import AdminPanel from "./pages/AdminPanel";

interface SiteConfig {
  monthly_name: string;
  monthly_price: string;
  monthly_demo_image: string;
  lifetime_name: string;
  lifetime_price: string;
  lifetime_demo_image: string;
  special_name: string;
  special_price: string;
  special_demo_image: string;
  agent_number: string;
}

const DEFAULT_CONFIG: SiteConfig = {
  monthly_name: "Monthly Membership",
  monthly_price: "500",
  monthly_demo_image: "",
  lifetime_name: "Lifetime VIP",
  lifetime_price: "2000",
  lifetime_demo_image: "",
  special_name: "𝙏𝘼𝙉𝙑𝙄𝙍 DANK OFFER SPECIAL",
  special_price: "400",
  special_demo_image: "",
  agent_number: "01876247415",
};

function Portal() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [demoModal, setDemoModal] = useState<{ title: string; url: string } | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<"bKash" | "Nagad" | null>(null);
  const [telegramUser, setTelegramUser] = useState("");
  const [trxId, setTrxId] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    fetch("/api/config")
      .then((r) => r.json())
      .then((data: Partial<SiteConfig>) => setConfig({ ...DEFAULT_CONFIG, ...data }))
      .catch(() => {});
  }, []);

  function selectPlan(planKey: "monthly" | "lifetime" | "special") {
    const name =
      planKey === "monthly" ? config.monthly_name :
      planKey === "lifetime" ? config.lifetime_name :
      config.special_name;
    const price = Number(
      planKey === "monthly" ? config.monthly_price :
      planKey === "lifetime" ? config.lifetime_price :
      config.special_price
    );
    setSelectedPlan(name);
    setSelectedPrice(price);
    setPaymentMethod(null);
    setSubmitted(false);
    setSubmitError("");
    setTimeout(() => {
      document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function copyNum() {
    navigator.clipboard.writeText(config.agent_number).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function openDemo(planKey: "monthly" | "lifetime" | "special") {
    const url =
      planKey === "monthly" ? config.monthly_demo_image :
      planKey === "lifetime" ? config.lifetime_demo_image :
      config.special_demo_image;

    if (!url.trim()) {
      alert("এই প্ল্যানের ডেমো ইমেজ এখনো সেট করা হয়নি।");
      return;
    }

    const title =
      planKey === "monthly" ? config.monthly_name :
      planKey === "lifetime" ? config.lifetime_name :
      config.special_name;

    setDemoModal({ title, url: url.trim() });
  }

  async function submitPayment() {
    if (!telegramUser || !trxId || !selectedPlan || !paymentMethod) {
      alert("দয়া করে সব তথ্য পূরণ করুন।");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const resp = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          telegramUser,
          plan: selectedPlan,
          paymentMethod,
          trxId,
          amount: selectedPrice,
        }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error((err as { error?: string }).error || "Submission failed");
      }
      setSubmitted(true);
    } catch (e: unknown) {
      setSubmitError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setSubmitting(false);
    }
  }

  const isMonthlySelected = selectedPlan === config.monthly_name;
  const isLifetimeSelected = selectedPlan === config.lifetime_name;
  const isSpecialSelected = selectedPlan === config.special_name;

  return (
    <div className="min-h-screen bg-black text-white font-sans pb-20 relative" style={{ WebkitTapHighlightColor: "transparent" }}>
      <div
        className="fixed top-0 left-0 w-full h-full z-[-2]"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(100px) brightness(0.3)",
        }}
      />
      <div
        className="fixed top-0 left-0 w-full h-full z-[-1]"
        style={{ background: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9))" }}
      />

      <header className="p-6 text-center border-b border-[#111] sticky top-0 z-50" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
        <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
          𝙏𝘼𝙉𝙑𝙄𝙍 <span style={{ color: "#00aff0" }}>𝗠𝗔𝗚𝗡𝗘𝗧𝗢</span>
        </h1>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span
            className="text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider border"
            style={{ background: "rgba(0,175,240,0.2)", color: "#00aff0", borderColor: "rgba(0,175,240,0.3)" }}
          >
            3459 Members
          </span>
          <span className="w-1 h-1 bg-gray-600 rounded-full inline-block" />
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Premium Portal</p>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 mt-8">
        <Carousel />
        <div
          className="p-6 text-center space-y-4 mb-8"
          style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", border: "1px solid #1f1f1f", borderRadius: "16px" }}
        >
          <h2 className="text-lg font-black text-white tracking-tighter uppercase italic">🔒 VIP VAULT UNLOCKED</h2>
          <div className="grid grid-cols-2 gap-3 border-y border-white/5 py-4">
            <div className="text-center border-r border-white/5">
              <p className="font-black text-xl tracking-tighter" style={{ color: "#00aff0" }}>2,00,000+</p>
              <p className="text-[9px] text-gray-400 uppercase font-bold mt-1">𝙏𝘼𝙉𝙑𝙄𝙍 Leaked Video's</p>
            </div>
            <div className="text-center">
              <p className="font-black text-xl tracking-tighter" style={{ color: "#00aff0" }}>1,00,000+</p>
              <p className="text-[9px] text-gray-400 uppercase font-bold mt-1">N@ds Pictures</p>
            </div>
          </div>
        </div>

        <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1 mb-4">Select Membership Plan</h2>

        <div className="space-y-4">
          <div
            onClick={() => selectPlan("monthly")}
            className="p-6 cursor-pointer transition-all duration-300"
            style={{
              background: isMonthlySelected ? "rgba(0,175,240,0.15)" : "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
              border: isMonthlySelected ? "1px solid #00aff0" : "1px solid #1f1f1f",
              borderRadius: "16px",
            }}
          >
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold uppercase tracking-wide">{config.monthly_name}</p>
              <p className="text-lg font-bold" style={{ color: "#00aff0" }}>৳{Number(config.monthly_price).toLocaleString("bn-BD")}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                openDemo("monthly");
              }}
              className="mt-4 px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider"
              style={{ background: "rgba(0,175,240,0.12)", color: "#00aff0", border: "1px solid rgba(0,175,240,0.35)", cursor: "pointer" }}
            >
              ডেমো দেখুন
            </button>
            {isMonthlySelected && (
              <p className="text-[11px] text-gray-300 leading-relaxed italic mt-4 border-t border-white/5 pt-4">
                টোটাল ১ লাখ + কালেকশন ২০২২-২০২৬ পর্যন্ত যতো এক্সক্লুসিভ কনটেন্ট এসেছে সব পাবেন এখানে শুধু মাত্র ৫০০ টাকায় ১ মাস সাথে রেগুলার আপডেট তো আছেই...
              </p>
            )}
          </div>

          <div
            onClick={() => selectPlan("lifetime")}
            className="p-6 cursor-pointer transition-all duration-300 relative overflow-hidden"
            style={{
              background: isLifetimeSelected ? "rgba(0,175,240,0.15)" : "rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
              border: isLifetimeSelected ? "1px solid #00aff0" : "1px solid #1f1f1f",
              borderRadius: "16px",
            }}
          >
            <div
              className="absolute top-0 right-0 text-white text-[8px] font-black px-3 py-1"
              style={{ background: "#00aff0", borderBottomLeftRadius: "8px" }}
            >
              POPULAR
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold uppercase tracking-wide" style={{ color: "#00aff0" }}>{config.lifetime_name}</p>
              <p className="text-lg font-bold" style={{ color: "#00aff0" }}>৳{Number(config.lifetime_price).toLocaleString("bn-BD")}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                openDemo("lifetime");
              }}
              className="mt-4 px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider"
              style={{ background: "rgba(0,175,240,0.12)", color: "#00aff0", border: "1px solid rgba(0,175,240,0.35)", cursor: "pointer" }}
            >
              ডেমো দেখুন
            </button>
            {isLifetimeSelected && (
              <p className="text-[11px] text-gray-300 leading-relaxed italic mt-4 border-t border-white/5 pt-4">
                টোটাল ৩ লাখ + কালেকশন ২০২২-২০২৬ পর্যন্ত যতো এক্সক্লুসিভ কনটেন্ট এসেছে সব পাবেন এখানে শুধু মাত্র ২০০০ টাকায় লাইফটাইম মেয়াদ রেগুলার আপডেট তো আছেই যেকোন সময় যেকোন সমস্যা হলে সাথে সাথে সাপোর্ট দেওয়া হবে।
              </p>
            )}
          </div>

          <div
            onClick={() => selectPlan("special")}
            className="p-6 cursor-pointer transition-all duration-300 relative overflow-hidden"
            style={{
              background: isSpecialSelected
                ? "linear-gradient(135deg, rgba(239,68,68,0.18), rgba(0,175,240,0.15))"
                : "linear-gradient(135deg, rgba(239,68,68,0.08), rgba(255,255,255,0.05))",
              backdropFilter: "blur(10px)",
              border: isSpecialSelected ? "1px solid #ef4444" : "1px solid rgba(239,68,68,0.3)",
              borderRadius: "16px",
            }}
          >
            <div
              className="absolute top-0 right-0 text-white text-[8px] font-black px-3 py-1"
              style={{ background: "#ef4444", borderBottomLeftRadius: "8px" }}
            >
              🔥 LIMITED
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm font-black uppercase tracking-wide" style={{ color: "#ef4444" }}>
                {config.special_name}
              </p>
              <div className="text-right">
                {/* <p className="text-[9px] text-gray-500 line-through">৳{Number(config.lifetime_price).toLocaleString("bn-BD")}</p> */}
                <p className="text-lg font-black" style={{ color: "#ef4444" }}>৳{Number(config.special_price).toLocaleString("bn-BD")}</p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                openDemo("special");
              }}
              className="mt-4 px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider"
              style={{ background: "rgba(239,68,68,0.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.35)", cursor: "pointer" }}
            >
              ডেমো দেখুন
            </button>
            {isSpecialSelected && (
              <p className="text-[11px] text-gray-300 leading-relaxed italic mt-4 border-t border-white/5 pt-4">
                স্পেশাল ডিস্কাউন্ট অফার! লাইফটাইম মেম্বারশিপ মাত্র ৪০০ টাকায়। সম্পূর্ণ এক্সক্লুসিভ কালেকশন, রেগুলার আপডেট এবং প্রিমিয়াম সাপোর্ট - সবই থাকবে। সীমিত সময়ের জন্য।
              </p>
            )}
          </div>
        </div>

        {selectedPlan && !submitted && (
          <div id="checkout" className="mt-12 space-y-8">
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase italic block">১. আপনার টেলিগ্রাম ইউজারনেম</label>
              <input
                type="text"
                value={telegramUser}
                onChange={(e) => setTelegramUser(e.target.value)}
                placeholder="উদাহরণ: @𝙏𝘼𝙉𝙑𝙄𝙍_DANK"
                className="w-full outline-none text-white"
                style={{
                  background: "rgba(0,0,0,0.3)",
                  border: "1px solid #222",
                  backdropFilter: "blur(5px)",
                  padding: "16px",
                  borderRadius: "10px",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#00aff0")}
                onBlur={(e) => (e.target.style.borderColor = "#222")}
              />
            </div> 

            <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase italic block">২. পেমেন্ট মেথড সিলেক্ট করুন</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod("bKash")}
                  className="py-4 rounded-xl font-bold text-sm transition-all duration-200 border"
                  style={{
                    background: paymentMethod === "bKash" ? "#e2136e" : "#111",
                    color: "#fff",
                    border: paymentMethod === "bKash" ? "none" : "1px solid #222",
                  }}
                >
                  bKash
                </button>
                <button
                  onClick={() => setPaymentMethod("Nagad")}
                  className="py-4 rounded-xl font-bold text-sm transition-all duration-200 border"
                  style={{
                    background: paymentMethod === "Nagad" ? "#f58220" : "#111",
                    color: "#fff",
                    border: paymentMethod === "Nagad" ? "none" : "1px solid #222",
                  }}
                >
                  Nagad
                </button>
              </div>
            </div>

            {paymentMethod && (
              <div className="space-y-6">
                <div
                  className="p-8 text-center relative"
                  style={{
                    background: "linear-gradient(to bottom, #0f0f0f, #000)",
                    border: "1px solid #1f1f1f",
                    borderRadius: "16px",
                  }}
                >
                  <p
                    className="text-[10px] font-bold uppercase tracking-widest mb-2"
                    style={{ color: paymentMethod === "bKash" ? "#e2136e" : "#f58220" }}
                  >
                    {paymentMethod} Send Money
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-3xl font-black tracking-tighter">{config.agent_number}</span>
                    <button
                      onClick={copyNum}
                      className="p-2 rounded-full transition-all active:scale-90"
                      style={{ background: "rgba(255,255,255,0.1)" }}
                    >
                      {copied ? "✅" : "📋"}
                    </button>
                  </div>
                  <p
                    className="text-[10px] text-green-500 font-bold mt-4 uppercase italic py-2.5 rounded-lg border tracking-tighter"
                    style={{ background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.2)" }}
                  >
                    অ্যাকাউট নাম: MST RASHIDA BEGUM
                  </p>
                                    <p
                    className="text-[10px] text-red-500 font-bold mt-4 uppercase italic py-2.5 rounded-lg border tracking-tighter"
                    style={{ background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.2)" }}
                  >
                    পার্সোনাল নাম্বার - শুধুমাত্র সেন্ড/ক্যাশইন করুন
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase italic block">৩. ট্রানজ্যাকশন আইডি (TrxID)</label>
                  <input
                    type="text"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="উদাহরণ: 8N77XV2L9G"
                    className="w-full outline-none text-white"
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      border: "1px solid #222",
                      backdropFilter: "blur(5px)",
                      padding: "16px",
                      borderRadius: "10px",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#00aff0")}
                    onBlur={(e) => (e.target.style.borderColor = "#222")}
                  />
                </div>

                {submitError && (
                  <p className="text-red-400 text-xs text-center">{submitError}</p>
                )}

                <button
                  onClick={submitPayment}
                  disabled={submitting}
                  className="w-full font-bold uppercase"
                  style={{
                    background: submitting ? "#005f80" : "#00aff0",
                    color: "white",
                    padding: "18px",
                    borderRadius: "50px",
                    boxShadow: "0 5px 15px rgba(0,175,240,0.3)",
                    border: "none",
                    cursor: submitting ? "not-allowed" : "pointer",
                    fontSize: "14px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {submitting ? "পাঠানো হচ্ছে..." : "অ্যাক্টিভেট করুন"}
                </button>
              </div>
            )}
          </div>
        )}

        {submitted && (
          <div
            id="checkout"
            className="mt-12 p-8 text-center space-y-5"
            style={{
              background: "rgba(0,175,240,0.1)",
              border: "1px solid rgba(0,175,240,0.4)",
              borderRadius: "16px",
            }}
          >
            <div className="text-5xl">✅</div>
            <h3 className="text-lg font-black uppercase tracking-tight" style={{ color: "#00aff0" }}>
              রিকোয়েস্ট পাঠানো হয়েছে!
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              আপনার পেমেন্ট রিকোয়েস্ট সফলভাবে জমা হয়েছে। অ্যাডমিন ভেরিফাই করার পর আপনাকে টেলিগ্রামে অ্যাড করা হবে।
            </p>
            <p className="text-xs text-gray-500">TrxID: {trxId}</p>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-[11px] text-gray-400 uppercase tracking-wider font-bold">
                আমাদের অফিসিয়াল চ্যানেলে জয়েন করুন
              </p>
              <a
                href="https://t.me/𝙏𝘼𝙉𝙑𝙄𝙍_DANK"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full font-bold uppercase"
                style={{
                  background: "#229ED9",
                  color: "white",
                  padding: "14px",
                  borderRadius: "50px",
                  boxShadow: "0 5px 15px rgba(34,158,217,0.3)",
                  fontSize: "13px",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
                </svg>
                @𝙏𝘼𝙉𝙑𝙄𝙍_DANK
              </a>
            </div>
          </div>
        )}

        {demoModal && (
          <div
            className="fixed inset-0 z-100 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)" }}
            onClick={() => setDemoModal(null)}
          >
            <div
              className="w-full max-w-xl"
              style={{ background: "#070707", border: "1px solid #1f1f1f", borderRadius: "16px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f1f1f]">
                <p className="text-sm font-bold uppercase tracking-wide" style={{ color: "#00aff0" }}>
                  {demoModal.title} ডেমো
                </p>
                <button
                  onClick={() => setDemoModal(null)}
                  className="px-2 py-1 text-xs rounded"
                  style={{ border: "1px solid #333", background: "transparent", color: "#bbb", cursor: "pointer" }}
                >
                  ✕ বন্ধ
                </button>
              </div>
              <img
                src={demoModal.url}
                alt={`${demoModal.title} demo`}
                className="w-full max-h-[75vh] object-contain"
                style={{ background: "#000", borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px" }}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Switch>
      <Route path="/admin" component={AdminPanel} />
      <Route path="/admin/:rest*" component={AdminPanel} />
      <Route component={Portal} />
    </Switch>
  );
}
