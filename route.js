import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { role } = await req.json();
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) return NextResponse.json({ error: "Not logged in" });

  // Save role in Kinde user metadata
  await fetch(`${process.env.KINDE_ISSUER_URL}/api/v1/users/${user.id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${process.env.KINDE_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      metadata: { role },
    }),
  });

  return NextResponse.json({ success: true });
}
