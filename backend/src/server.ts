import { env } from "./config/env"; // loads backend/.env first
import { connectDB } from "@pmhousing/database";
import { createApp } from "./app";

async function main() {
  await connectDB(); // fail fast if MongoDB is not reachable
  console.log("MongoDB connected");
  createApp().listen(env.port, () => console.log(`PMHousing API running on http://localhost:${env.port}`));
}

main().catch((e) => {
  console.error("Could not start the API:", e.message ?? e);
  process.exit(1);
});
