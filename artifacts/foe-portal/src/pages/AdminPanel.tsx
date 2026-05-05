import { useState, useEffect, useCallback } from "react";

const API_BASE = "/api/admin";

interface PaymentRequest {
  id: number;
  telegramUser: string;
  plan: string;
  paymentMethod: string;
  trxId: string;
  amount: number;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

interface Member {
  id: number;
  telegramUser: string;
  plan: string;
  approvedAt: string;
}

interface CarouselImage {
  id: number;
  url: string;
  label: string;
  order: number;
}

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

type Tab = "payments" | "members" | "carousel" | "config";

function useAdminToken() {
  return localStorage.getItem("admin_token") || "";
}

function adminHeaders(token: string) {
  return { "Content-Type": "application/json", "x-admin-token": token };
}

export default function AdminPanel() {
  const [token, setToken] = useState(localStorage.getItem("admin_token") || "");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [tab, setTab] = useState<Tab>("payments");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const resp = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: loginPassword }),
      });
      if (!resp.ok) {
        const payload = await resp.json().catch(() => ({} as { error?: string }));
        setLoginError(
          payload.error === "Admin password not configured"
            ? "অ্যাডমিন পাসওয়ার্ড সার্ভারে সেট করা নেই।"
            : "ভুল পাসওয়ার্ড। আবার চেষ্টা করুন।",
        );
        return;
      }
      const data = await resp.json() as { token: string };
      localStorage.setItem("admin_token", data.token);
      setToken(data.token);
    } catch {
      setLoginError("লগইন করতে সমস্যা হয়েছে।");
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("admin_token");
    setToken("");
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div
          className="w-full max-w-sm p-8 space-y-6"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #1f1f1f", borderRadius: "16px" }}
        >
          <div className="text-center">
            <h1 className="text-xl font-black uppercase text-white tracking-tight">
              Admin <span style={{ color: "#00aff0" }}>Panel</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1">Father Of Expose VIP Portal</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="পাসওয়ার্ড"
              className="w-full outline-none text-white bg-transparent"
              style={{
                border: "1px solid #333",
                padding: "14px 16px",
                borderRadius: "10px",
                fontSize: "14px",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#00aff0")}
              onBlur={(e) => (e.target.style.borderColor = "#333")}
            />
            {loginError && <p className="text-red-400 text-xs">{loginError}</p>}
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full font-bold text-sm uppercase"
              style={{
                background: "#00aff0",
                color: "white",
                padding: "14px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {loggingIn ? "লগইন হচ্ছে..." : "লগইন করুন"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header
        className="px-6 py-4 flex items-center justify-between sticky top-0 z-50"
        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)", borderBottom: "1px solid #1a1a1a" }}
      >
        <div>
          <h1 className="font-black uppercase tracking-tight text-base">
            FOE <span style={{ color: "#00aff0" }}>Admin</span>
          </h1>
          <p className="text-[10px] text-gray-500">Manage VIP Portal</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs text-gray-400 hover:text-white px-3 py-1 rounded"
          style={{ border: "1px solid #333" }}
        >
          লগআউট
        </button>
      </header>

      <nav className="flex overflow-x-auto border-b border-[#1a1a1a]" style={{ background: "rgba(0,0,0,0.5)" }}>
        {(["payments", "members", "carousel", "config"] as Tab[]).map((t) => {
          const labels: Record<Tab, string> = {
            payments: "💳 Payments",
            members: "👥 Members",
            carousel: "🖼 Carousel",
            config: "⚙️ Plans & Pricing",
          };
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-5 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer bg-transparent"
              style={{
                color: tab === t ? "#00aff0" : "#666",
                outline: "none",
                boxShadow: tab === t ? "inset 0 -2px 0 #00aff0" : "inset 0 -2px 0 transparent",
              }}
            >
              {labels[t]}
            </button>
          );
        })}
      </nav>

      <main className="max-w-4xl mx-auto p-4">
        {tab === "payments" && <PaymentsTab token={token} />}
        {tab === "members" && <MembersTab token={token} />}
        {tab === "carousel" && <CarouselTab token={token} />}
        {tab === "config" && <ConfigTab token={token} />}
      </main>
    </div>
  );
}

function PaymentsTab({ token }: { token: string }) {
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/payments`, { headers: adminHeaders(token) });
      const data = await resp.json() as PaymentRequest[];
      setPayments(data);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  async function updateStatus(id: number, status: "approved" | "rejected") {
    await fetch(`${API_BASE}/payments/${id}`, {
      method: "PATCH",
      headers: adminHeaders(token),
      body: JSON.stringify({ status }),
    });
    await load();
  }

  const filtered = filter === "all" ? payments : payments.filter((p) => p.status === filter);

  const counts = {
    all: payments.length,
    pending: payments.filter((p) => p.status === "pending").length,
    approved: payments.filter((p) => p.status === "approved").length,
    rejected: payments.filter((p) => p.status === "rejected").length,
  };

  return (
    <div className="space-y-4 mt-4">
      <div className="flex gap-2 flex-wrap">
        {(["all", "pending", "approved", "rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-3 py-1 rounded-full text-xs font-bold uppercase transition-all"
            style={{
              background: filter === f ? "#00aff0" : "rgba(255,255,255,0.07)",
              color: filter === f ? "#000" : "#888",
              border: "none",
              cursor: "pointer",
            }}
          >
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500 text-sm text-center py-8">লোড হচ্ছে...</p>
      ) : filtered.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-8">কোনো রেকর্ড নেই</p>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm" style={{ color: "#00aff0" }}>{p.telegramUser}</span>
                    <StatusBadge status={p.status} />
                  </div>
                  <div className="text-xs text-gray-400 space-y-0.5">
                    <p>📦 {p.plan} · 💰 ৳{p.amount} · 💳 {p.paymentMethod}</p>
                    <p>📝 TrxID: <span className="text-gray-300 font-mono">{p.trxId}</span></p>
                    <p>🕐 {new Date(p.createdAt).toLocaleString("bn-BD")}</p>
                  </div>
                </div>
                {p.status === "pending" && (
                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => updateStatus(p.id, "approved")}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-black"
                      style={{ background: "#22c55e", border: "none", cursor: "pointer" }}
                    >
                      ✓ Approve
                    </button>
                    <button
                      onClick={() => updateStatus(p.id, "rejected")}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold"
                      style={{ background: "rgba(239,68,68,0.2)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.3)", cursor: "pointer" }}
                    >
                      ✕ Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; color: string; label: string }> = {
    pending: { bg: "rgba(234,179,8,0.15)", color: "#eab308", label: "Pending" },
    approved: { bg: "rgba(34,197,94,0.15)", color: "#22c55e", label: "Approved" },
    rejected: { bg: "rgba(239,68,68,0.15)", color: "#ef4444", label: "Rejected" },
  };
  const s = styles[status] ?? styles.pending;
  return (
    <span
      className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
      style={{ background: s.bg, color: s.color }}
    >
      {s.label}
    </span>
  );
}

function MembersTab({ token }: { token: string }) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/members`, { headers: adminHeaders(token) });
      const data = await resp.json() as Member[];
      setMembers(data);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  async function removeMember(id: number) {
    if (!confirm("এই মেম্বার রিমুভ করবেন?")) return;
    await fetch(`${API_BASE}/members/${id}`, { method: "DELETE", headers: adminHeaders(token) });
    await load();
  }

  return (
    <div className="space-y-4 mt-4">
      <p className="text-xs text-gray-500">মোট মেম্বার: <span className="text-white font-bold">{members.length}</span></p>
      {loading ? (
        <p className="text-gray-500 text-sm text-center py-8">লোড হচ্ছে...</p>
      ) : members.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-8">কোনো মেম্বার নেই</p>
      ) : (
        <div className="space-y-2">
          {members.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-xl flex items-center justify-between gap-3"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
            >
              <div>
                <p className="font-bold text-sm" style={{ color: "#00aff0" }}>{m.telegramUser}</p>
                <p className="text-xs text-gray-400">{m.plan} · {new Date(m.approvedAt).toLocaleDateString("bn-BD")}</p>
              </div>
              <button
                onClick={() => removeMember(m.id)}
                className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded"
                style={{ border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.07)", cursor: "pointer" }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CarouselTab({ token }: { token: string }) {
  const [images, setImages] = useState<CarouselImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [newUrl, setNewUrl] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [adding, setAdding] = useState(false);
  const [dragId, setDragId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/carousel`, { headers: adminHeaders(token) });
      const data = await resp.json() as CarouselImage[];
      setImages(data);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  async function addImage() {
    if (!newUrl.trim()) return;
    setAdding(true);
    try {
      await fetch(`${API_BASE}/carousel`, {
        method: "POST",
        headers: adminHeaders(token),
        body: JSON.stringify({ url: newUrl.trim(), label: newLabel.trim() || "Slide", order: images.length }),
      });
      setNewUrl("");
      setNewLabel("");
      await load();
    } finally {
      setAdding(false);
    }
  }

  async function deleteImage(id: number) {
    if (!confirm("এই ছবি ডিলিট করবেন?")) return;
    await fetch(`${API_BASE}/carousel/${id}`, { method: "DELETE", headers: adminHeaders(token) });
    await load();
  }

  function handleDragStart(id: number) {
    setDragId(id);
  }

  async function handleDrop(targetId: number) {
    if (dragId === null || dragId === targetId) return;
    const sourceIndex = images.findIndex((i) => i.id === dragId);
    const targetIndex = images.findIndex((i) => i.id === targetId);
    const newImages = [...images];
    const [moved] = newImages.splice(sourceIndex, 1);
    newImages.splice(targetIndex, 0, moved);
    const reordered = newImages.map((img, idx) => ({ ...img, order: idx }));
    setImages(reordered);
    setDragId(null);

    await fetch(`${API_BASE}/carousel/reorder`, {
      method: "PUT",
      headers: adminHeaders(token),
      body: JSON.stringify({ order: reordered.map((i) => ({ id: i.id, order: i.order })) }),
    });
  }

  return (
    <div className="space-y-6 mt-4">
      <div
        className="p-4 rounded-xl space-y-3"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1f1f1f" }}
      >
        <p className="text-xs font-bold uppercase text-gray-400 tracking-wider">নতুন ছবি যোগ করুন</p>
        <input
          type="url"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="Image URL (https://...)"
          className="w-full outline-none text-white bg-transparent text-sm"
          style={{ border: "1px solid #333", padding: "10px 14px", borderRadius: "8px" }}
          onFocus={(e) => (e.target.style.borderColor = "#00aff0")}
          onBlur={(e) => (e.target.style.borderColor = "#333")}
        />
        <input
          type="text"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="Label (optional)"
          className="w-full outline-none text-white bg-transparent text-sm"
          style={{ border: "1px solid #333", padding: "10px 14px", borderRadius: "8px" }}
          onFocus={(e) => (e.target.style.borderColor = "#00aff0")}
          onBlur={(e) => (e.target.style.borderColor = "#333")}
        />
        <button
          onClick={addImage}
          disabled={adding || !newUrl.trim()}
          className="w-full py-2 rounded-lg text-sm font-bold text-black"
          style={{ background: adding || !newUrl.trim() ? "#005f80" : "#00aff0", border: "none", cursor: "pointer" }}
        >
          {adding ? "যোগ হচ্ছে..." : "যোগ করুন"}
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500 text-sm text-center py-8">লোড হচ্ছে...</p>
      ) : images.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-8">কোনো ছবি নেই</p>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-gray-500">ড্র্যাগ করে ক্রম পরিবর্তন করুন</p>
          {images.map((img) => (
            <div
              key={img.id}
              draggable
              onDragStart={() => handleDragStart(img.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(img.id)}
              className="flex items-center gap-3 p-3 rounded-xl cursor-grab active:cursor-grabbing"
              style={{
                background: dragId === img.id ? "rgba(0,175,240,0.1)" : "rgba(255,255,255,0.04)",
                border: "1px solid #1f1f1f",
              }}
            >
              <div className="text-gray-600 text-lg select-none">⠿</div>
              <img
                src={img.url}
                alt={img.label}
                className="w-16 h-10 object-cover rounded"
                style={{ border: "1px solid #333" }}
                onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='40'><rect fill='%23222'/></svg>"; }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{img.label}</p>
                <p className="text-[10px] text-gray-500 truncate">{img.url}</p>
              </div>
              <button
                onClick={() => deleteImage(img.id)}
                className="text-xs text-red-400 px-2 py-1 rounded shrink-0"
                style={{ border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.07)", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ConfigTab({ token }: { token: string }) {
  const [config, setConfig] = useState<SiteConfig>({
    monthly_name: "",
    monthly_price: "",
    monthly_demo_image: "",
    lifetime_name: "",
    lifetime_price: "",
    lifetime_demo_image: "",
    special_name: "",
    special_price: "",
    special_demo_image: "",
    agent_number: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/config`, { headers: adminHeaders(token) });
      const data = await resp.json() as SiteConfig;
      setConfig(data);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  async function saveConfig(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await fetch(`${API_BASE}/config`, {
        method: "PUT",
        headers: adminHeaders(token),
        body: JSON.stringify(config),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-gray-500 text-sm text-center py-8 mt-4">লোড হচ্ছে...</p>;

  const fields: { key: keyof SiteConfig; label: string; type?: string }[] = [
    { key: "monthly_name", label: "Monthly Plan নাম" },
    { key: "monthly_price", label: "Monthly Plan মূল্য (৳)", type: "number" },
    { key: "monthly_demo_image", label: "Monthly Plan Demo Image URL", type: "url" },
    { key: "lifetime_name", label: "Lifetime Plan নাম" },
    { key: "lifetime_price", label: "Lifetime Plan মূল্য (৳)", type: "number" },
    { key: "lifetime_demo_image", label: "Lifetime Plan Demo Image URL", type: "url" },
    { key: "special_name", label: "Special Offer Plan নাম" },
    { key: "special_price", label: "Special Offer মূল্য (৳)", type: "number" },
    { key: "special_demo_image", label: "Special Offer Demo Image URL", type: "url" },
    { key: "agent_number", label: "পেমেন্ট এজেন্ট নম্বর" },
  ];

  return (
    <div className="mt-4">
      <form onSubmit={saveConfig} className="space-y-4">
        {fields.map((f) => (
          <div key={f.key} className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{f.label}</label>
            <input
              type={f.type || "text"}
              value={config[f.key]}
              onChange={(e) => setConfig((prev) => ({ ...prev, [f.key]: e.target.value }))}
              className="w-full outline-none text-white bg-transparent text-sm"
              style={{ border: "1px solid #333", padding: "12px 14px", borderRadius: "8px" }}
              onFocus={(e) => (e.target.style.borderColor = "#00aff0")}
              onBlur={(e) => (e.target.style.borderColor = "#333")}
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 rounded-xl text-sm font-bold text-black mt-2"
          style={{ background: saving ? "#005f80" : "#00aff0", border: "none", cursor: "pointer" }}
        >
          {saving ? "সেভ হচ্ছে..." : saved ? "✅ সেভ হয়েছে!" : "সেভ করুন"}
        </button>
      </form>
    </div>
  );
}
