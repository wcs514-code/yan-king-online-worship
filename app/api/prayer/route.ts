import { getDb } from "../../../db";
import { prayerRequests } from "../../../db/schema";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string; contact?: string; request?: string; privacy?: string;
    };
    const prayer = body.request?.trim().slice(0, 2000) ?? "";
    if (!prayer) return Response.json({ error: "請填寫代禱事項" }, { status: 400 });
    const privacy = body.privacy === "prayer-team" ? "prayer-team" : "pastoral";
    const db = await getDb();
    await db.insert(prayerRequests).values({
      name: body.name?.trim().slice(0, 60) ?? "",
      contact: body.contact?.trim().slice(0, 100) ?? "",
      request: prayer,
      privacy,
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("prayer submission failed", error);
    return Response.json({ error: "暫時未能儲存代禱事項" }, { status: 500 });
  }
}
