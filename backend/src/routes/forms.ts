// Public forms: contact message and newsletter signup
import { Router } from "express";
import { z } from "zod";
import { connectDB, ContactMessage, NewsletterSubscriber } from "@pmhousing/database";
import { clientIp, rateLimit } from "../middleware/rateLimit";

export const contactRouter = Router();
export const newsletterRouter = Router();

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  topic: z.enum(["general", "correction", "partnership", "other"]).default("general"),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please tick the box so we can reply to you" }) }),
});

contactRouter.post("/", async (req, res) => {
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000)) return res.status(429).json({ error: "Too many messages. Please try again in a few minutes." });
  const body = req.body;
  if (!body || typeof body !== "object") return res.status(400).json({ error: "Invalid request." });
  // Honeypot: real people never fill this hidden field. Pretend success so bots learn nothing.
  if (typeof body.website === "string" && body.website.length > 0) return res.json({ ok: true });
  const p = contactSchema.safeParse(body);
  if (!p.success) return res.status(400).json({ error: p.error.issues[0].message });
  try {
    await connectDB();
    await ContactMessage.create({ name: p.data.name, email: p.data.email, topic: p.data.topic, message: p.data.message, consent: true });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "We could not save your message right now. Please email us instead." });
  }
});

const newsletterSchema = z.object({ email: z.string().email().max(120), consent: z.literal(true) });

newsletterRouter.post("/", async (req, res) => {
  if (!rateLimit(`nl:${clientIp(req)}`, 5)) return res.status(429).json({ error: "Too many requests." });
  const p = newsletterSchema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Enter a valid email and tick the consent box." });
  await connectDB();
  await NewsletterSubscriber.updateOne({ email: p.data.email.toLowerCase() }, { $setOnInsert: { consent: true, consentAt: new Date() } }, { upsert: true });
  res.json({ ok: true });
});
