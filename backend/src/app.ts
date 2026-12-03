import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import { env } from "./config/env";
import { errorHandler, notFound } from "./middleware/errors";
import { cacheFor } from "./middleware/cache";
import { authRouter } from "./routes/auth";
import { contactRouter, newsletterRouter } from "./routes/forms";
import { eligibilityRouter } from "./routes/eligibility";
import { contentRouter } from "./routes/content";
import { propertiesRouter, propertyRouter } from "./routes/property";
import { adminRouter } from "./routes/admin";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(compression()); // smaller responses, faster pages
  app.use(cors({ origin: env.frontendUrl, credentials: true }));
  app.use(express.json({ limit: "200kb" }));
  app.use(cookieParser());

  app.get("/", (_req, res) => {
    res.json({
      name: "PMHousing API",
      status: "running",
      try: ["/api/health", "/api/schemes", "/api/categories", "/api/states", "/api/properties"],
    });
  });
  app.get("/api/health", (_req, res) => { res.json({ ok: true }); });

  app.use("/api/auth", authRouter);
  app.use("/api/contact", contactRouter);
  app.use("/api/newsletter", newsletterRouter);
  app.use("/api/eligibility", eligibilityRouter);
  app.use("/api/property", propertyRouter);
  app.use("/api/properties", cacheFor(60), propertiesRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api", cacheFor(60), contentRouter); // categories, states, schemes, articles, updates, search, sitemap

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
