// Fast mode: backend + a production build of the website (much quicker than `npm run dev`).
// Usage: npm run fast
import { spawn } from "node:child_process";

const sh = (cmd) => spawn(cmd, { stdio: "inherit", shell: true });
const done = (p) => new Promise((resolve, reject) => p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`stopped with code ${code}`)))));

const backend = sh("npm run start -w @pmhousing/backend");
let frontend;
const stop = () => { backend.kill(); frontend?.kill(); };
process.on("SIGINT", () => { stop(); process.exit(0); });
backend.on("exit", (code) => { if (!frontend) { console.error("Backend stopped early. Check backend/.env and MongoDB."); process.exit(code ?? 1); } });

async function waitForBackend() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch("http://localhost:4000/api/health")).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("Backend did not start within 60 seconds");
}

try {
  await waitForBackend();
  console.log("\nBackend is ready. Building the website (takes about a minute)...\n");
  await done(sh("npm run build -w @pmhousing/frontend"));
  frontend = sh("npm run start -w @pmhousing/frontend");
  console.log("\nOpen http://localhost:3000 (Ctrl + C to stop)\n");
} catch (e) {
  console.error(e.message);
  stop();
  process.exit(1);
}
