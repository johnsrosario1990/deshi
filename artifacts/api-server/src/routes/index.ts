import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import healthRouter from "./health";
import slidesRouter from "./slides";
import {
  db,
  paymentRequestsTable,
  membersTable,
  carouselImagesTable,
  siteConfigTable,
  insertPaymentRequestSchema,
  insertCarouselImageSchema,
} from "@workspace/db";
import { eq } from "drizzle-orm";

function adminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.headers["x-admin-token"] as string | undefined;
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    res.status(500).json({ error: "Admin password not configured" });
    return;
  }
  const normalizedPassword = password.trim();
  const normalizedToken = token?.trim();
  if (!normalizedToken || normalizedToken !== normalizedPassword) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

const router: IRouter = Router();

router.use(healthRouter);
router.use(slidesRouter);

const DEFAULT_CONFIG: Record<string, string> = {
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

async function getConfig(): Promise<Record<string, string>> {
  const rows = await db.select().from(siteConfigTable);
  const config: Record<string, string> = { ...DEFAULT_CONFIG };
  for (const row of rows) {
    config[row.key] = row.value;
  }
  return config;
}


router.get("/config", async (_req: Request, res: Response) => {
  const config = await getConfig();
  res.json(config);
});

router.get("/carousel", async (_req: Request, res: Response) => {
  const rows = await db.select().from(carouselImagesTable).orderBy(carouselImagesTable.order);
  res.json(rows);
});

router.post("/payments", async (req: Request, res: Response) => {
  const parsed = insertPaymentRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
    return;
  }
  const data = parsed.data;
  const [record] = await db.insert(paymentRequestsTable).values(data).returning();
  res.status(201).json(record);
});

router.post("/admin/login", (req: Request, res: Response) => {
  const { password } = req.body as { password?: string };
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    res.status(500).json({ error: "Admin password not configured" });
    return;
  }
  const normalizedPassword = password?.trim();
  const normalizedAdminPassword = adminPassword.trim();
  if (!normalizedPassword || normalizedPassword !== normalizedAdminPassword) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }
  res.json({ token: normalizedAdminPassword });
});

const adminRouter = Router();
adminRouter.use(adminAuth);

adminRouter.get("/payments", async (_req: Request, res: Response) => {
  const rows = await db.select().from(paymentRequestsTable).orderBy(paymentRequestsTable.createdAt);
  res.json(rows.reverse());
});

adminRouter.patch("/payments/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { status } = req.body as { status: "approved" | "rejected" };
  if (!["approved", "rejected"].includes(status)) {
    res.status(400).json({ error: "status must be approved or rejected" });
    return;
  }
  const [updated] = await db
    .update(paymentRequestsTable)
    .set({ status })
    .where(eq(paymentRequestsTable.id, id))
    .returning();
  if (!updated) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  if (status === "approved") {
    const existing = await db.select().from(membersTable).where(eq(membersTable.telegramUser, updated.telegramUser));
    if (existing.length === 0) {
      await db.insert(membersTable).values({ telegramUser: updated.telegramUser, plan: updated.plan });
    }
  }
  res.json(updated);
});

adminRouter.get("/members", async (_req: Request, res: Response) => {
  const rows = await db.select().from(membersTable).orderBy(membersTable.approvedAt);
  res.json(rows.reverse());
});

adminRouter.delete("/members/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const [deleted] = await db.delete(membersTable).where(eq(membersTable.id, id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ success: true });
});

adminRouter.get("/carousel", async (_req: Request, res: Response) => {
  const rows = await db.select().from(carouselImagesTable).orderBy(carouselImagesTable.order);
  res.json(rows);
});

adminRouter.post("/carousel", async (req: Request, res: Response) => {
  const parsed = insertCarouselImageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const [record] = await db.insert(carouselImagesTable).values(parsed.data).returning();
  res.status(201).json(record);
});

adminRouter.patch("/carousel/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { url, label, order } = req.body as { url?: string; label?: string; order?: number };
  const updateData: Partial<{ url: string; label: string; order: number }> = {};
  if (url !== undefined) updateData.url = url;
  if (label !== undefined) updateData.label = label;
  if (order !== undefined) updateData.order = order;
  const [updated] = await db.update(carouselImagesTable).set(updateData).where(eq(carouselImagesTable.id, id)).returning();
  if (!updated) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(updated);
});

adminRouter.put("/carousel/reorder", async (req: Request, res: Response) => {
  const { order } = req.body as { order: { id: number; order: number }[] };
  if (!Array.isArray(order)) {
    res.status(400).json({ error: "order must be an array" });
    return;
  }
  await Promise.all(
    order.map(({ id, order: o }) =>
      db.update(carouselImagesTable).set({ order: o }).where(eq(carouselImagesTable.id, id))
    )
  );
  res.json({ success: true });
});

adminRouter.delete("/carousel/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const [deleted] = await db.delete(carouselImagesTable).where(eq(carouselImagesTable.id, id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ success: true });
});

adminRouter.get("/config", async (_req: Request, res: Response) => {
  const config = await getConfig();
  res.json(config);
});

adminRouter.put("/config", async (req: Request, res: Response) => {
  const updates = req.body as Record<string, string>;
  const allowed = Object.keys(DEFAULT_CONFIG);
  for (const key of Object.keys(updates)) {
    if (!allowed.includes(key)) {
      res.status(400).json({ error: `Unknown config key: ${key}` });
      return;
    }
  }
  await Promise.all(
    Object.entries(updates).map(([key, value]) =>
      db
        .insert(siteConfigTable)
        .values({ key, value })
        .onConflictDoUpdate({ target: siteConfigTable.key, set: { value } })
    )
  );
  const config = await getConfig();
  res.json(config);
});

router.use("/admin", adminRouter);

export default router;
