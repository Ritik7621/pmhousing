import { env } from "../config/env";
import { clearCache } from "../middleware/cache";

// The frontend caches public data for ~2 minutes. After an admin change we tell it to drop that cache
// so visitors see the change at once. Best effort: if the frontend is down, nothing breaks.
export async function revalidateFrontend() {
  clearCache(); // the backend's own cache first, so the frontend re-reads fresh data
  if (!env.revalidateSecret) return;
  try {
    await fetch(`${env.frontendUrl}/internal/revalidate`, {
      method: "POST",
      headers: { "x-revalidate-secret": env.revalidateSecret },
      signal: AbortSignal.timeout(3000),
    });
  } catch (e) {
    console.warn("Could not refresh the frontend cache:", (e as Error).message);
  }
}
