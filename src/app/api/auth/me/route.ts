import { NextResponse } from "next/server";
import { publicUser, requireUser, route } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => NextResponse.json(publicUser(await requireUser(req))));
