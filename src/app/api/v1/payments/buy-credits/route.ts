import { NextResponse } from "next/server";
import { badRequest, rateLimit, readJson, requireUser, route } from "@/lib/server/http";
import { CREDIT_PACKS, createOrder, type PackId } from "@/lib/server/payments";

export const POST = route(async (req) => {
  const user = await requireUser(req);
  await rateLimit(`order:${user.id}`, 10, 60 * 60_000);
  const { packType, pack } = await readJson(req);
  const id = String(packType || pack || "").toUpperCase() as PackId;
  if (!(id in CREDIT_PACKS)) throw badRequest("Unknown credit pack");
  const order = await createOrder(user.id, id);
  return NextResponse.json({ ...order, prefill: { name: user.name, email: user.email } });
});
