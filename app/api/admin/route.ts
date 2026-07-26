import { desc, sql } from "drizzle-orm";
import { getDb } from "../../../db";
import { attendance, prayerRequests } from "../../../db/schema";

async function getAdminKey() {
  const { env } = await import("cloudflare:workers");
  return env.ADMIN_KEY ?? "";
}

export async function GET(request: Request) {
  const suppliedKey = request.headers.get("x-admin-key") ?? "";
  const adminKey = await getAdminKey();
  if (!adminKey || suppliedKey !== adminKey) {
    return Response.json({ error: "密碼不正確" }, { status: 401 });
  }

  try {
    const db = await getDb();
    const [summary] = await db
      .select({
        registrations: sql<number>`count(*)`,
        people: sql<number>`coalesce(sum(${attendance.attendeeCount}), 0)`,
      })
      .from(attendance);
    const registrations = await db
      .select()
      .from(attendance)
      .orderBy(desc(attendance.createdAt))
      .limit(500);
    const prayers = await db
      .select()
      .from(prayerRequests)
      .orderBy(desc(prayerRequests.createdAt))
      .limit(200);

    return Response.json({
      summary: {
        registrations: Number(summary?.registrations ?? 0),
        people: Number(summary?.people ?? 0),
        prayerCount: prayers.length,
      },
      registrations,
      prayers,
    });
  } catch (error) {
    console.error("admin report failed", error);
    return Response.json({ error: "暫時未能讀取統計資料" }, { status: 500 });
  }
}
