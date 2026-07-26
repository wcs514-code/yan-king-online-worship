import { getDb } from "../../../db";
import { attendance } from "../../../db/schema";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; group?: string; count?: string };
    const name = body.name?.trim().slice(0, 60) ?? "";
    const count = Math.min(20, Math.max(1, Number.parseInt(body.count ?? "1", 10) || 1));
    if (!name) return Response.json({ error: "請填寫姓名" }, { status: 400 });
    const db = await getDb();
    await db.insert(attendance).values({
      name,
      groupName: body.group?.trim().slice(0, 60) ?? "",
      attendeeCount: count,
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("attendance submission failed", error);
    return Response.json({ error: "暫時未能儲存報到" }, { status: 500 });
  }
}
