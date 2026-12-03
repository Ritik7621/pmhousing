import path from "path";
import dotenv from "dotenv";

// Must be imported before anything that reads process.env (database connection, auth)
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const env = {
  port: Number(process.env.PORT ?? 4000),
  isProd: process.env.NODE_ENV === "production",
  jwtSecret: process.env.JWT_SECRET ?? "",
  // Only ONE person is the admin: role "admin" AND this exact email
  adminEmail: (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase(),
  frontendUrl: (process.env.FRONTEND_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  revalidateSecret: process.env.REVALIDATE_SECRET ?? "",
};
