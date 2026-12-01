/**
 * Run work after the response has been sent.
 * On Vercel this hooks into the platform's `waitUntil` (the same mechanism
 * @vercel/functions uses) so the function stays alive until the promise
 * settles; on a long-running Node server the promise simply keeps running.
 */
export function runInBackground(task: () => Promise<unknown>) {
  const promise = task().catch((err) => console.error("[background] task failed:", err));
  const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
  if (ctx?.waitUntil) ctx.waitUntil(promise);
  return promise;
}
