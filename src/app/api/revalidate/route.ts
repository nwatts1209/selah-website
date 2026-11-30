import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

// Called by the Selah Portal after website content or blog posts are saved, so changes show immediately.
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const auth = req.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) return NextResponse.json({ ok: false }, { status: 401 });
  revalidateTag("content");
  revalidateTag("blog");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}
