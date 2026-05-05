# 𝙏𝘼𝙉𝙑𝙄𝙍 𝗠𝗔𝗚𝗡𝗘𝗧𝗢 — Vercel Deployment Guide

## ১. Postgres Database তৈরি করুন (Neon recommended)

1. https://neon.tech এ গিয়ে free account খুলুন (GitHub দিয়ে signup সবচেয়ে সহজ)
2. "Create Project" → name: `𝙏𝘼𝙉𝙑𝙄𝙍-𝗠𝗔𝗚𝗡𝗘𝗧𝗢` → region: Singapore বা যেটা কাছে
3. Project তৈরি হলে dashboard এ **Connection String** দেখাবে। এমন হবে:
   ```
   postgresql://user:password@ep-xxxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
4. এই পুরো string টা copy করে রাখুন — Vercel এ লাগবে।

## ২. কোড GitHub এ push করুন

Vercel deploy এর জন্য GitHub repository দরকার।
- Replit থেকে এই project এর সব code GitHub এ push করুন (Replit এ Git tab ব্যবহার করতে পারেন)

## ৩. Vercel এ Project Import করুন

1. https://vercel.com এ GitHub দিয়ে login করুন
2. "Add New Project" → আপনার GitHub repo select করুন
3. **Framework Preset:** Other (auto-detect হবে)
4. **Root Directory:** `./` (default)
5. Build settings এ কিছু change করতে হবে না — `vercel.json` সব configure করে দিয়েছে

## ৪. Environment Variables Set করুন

Vercel project Settings → Environment Variables এ এই দুইটা যোগ করুন:

| Name | Value |
|------|-------|
| `DATABASE_URL` | Neon থেকে পাওয়া connection string |
| `ADMIN_PASSWORD` | যেকোনো শক্ত password (Admin Panel এ login হবে এটা দিয়ে) |

তিনটে environment-এ (Production, Preview, Development) সবগুলোতে save করুন।

## ৫. Deploy করুন

"Deploy" button এ click করুন। ~২-৩ মিনিটে build হয়ে যাবে।

## ৬. Database Tables তৈরি করুন (এক বার)

Deploy সফল হলে DB তে tables তৈরি করতে হবে। আপনার laptop এ terminal থেকে:

```bash
git clone <your-repo-url>
cd <repo>
pnpm install
DATABASE_URL="<আপনার Neon connection string>" pnpm --filter @workspace/db run push
```

`[✓] Changes applied` দেখালে success।

## ৭. Test করুন

Vercel আপনাকে একটা URL দেবে (যেমন `𝙏𝘼𝙉𝙑𝙄𝙍-𝗠𝗔𝗚𝗡𝗘𝗧𝗢.vercel.app`):

- `https://your-app.vercel.app/` — মেইন portal
- `https://your-app.vercel.app/admin` — Admin Panel (ADMIN_PASSWORD দিয়ে login)

---

## পরবর্তী Deploy

GitHub এ push করলেই Vercel automatically নতুন version deploy করবে। কোনো কিছু manually করতে হবে না।

## Custom Domain যোগ করতে চাইলে

Vercel project Settings → Domains → আপনার domain (যেমন `𝙏𝘼𝙉𝙑𝙄𝙍𝗠𝗔𝗚𝗡𝗘𝗧𝗢.com`) যোগ করুন। Vercel DNS configuration step-by-step দেখাবে।

---

## Troubleshooting

**Build fail হলে:** Vercel দেখাবে কী error। সাধারণত Node version বা environment variable missing হলে হয়।

**API 500 error দিলে:** Vercel dashboard → Deployments → Functions logs দেখুন। সাধারণত DATABASE_URL ভুল হলে হয়।

**Cold start slow:** Free tier এ প্রথম request এ ১-৩ সেকেন্ড দেরি হতে পারে। Pro plan এ এটা থাকে না।
