import { NextResponse } from "next/server";
import { sendPurchaseEmail } from "@/lib/send-purchase-email";

export async function POST(request: Request) {
  const adminSecret = process.env.ADMIN_SECRET;
  if (!adminSecret) {
    return NextResponse.json(
      { error: "ADMIN_SECRET is not configured on the server." },
      { status: 503 }
    );
  }

  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${adminSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const result = await sendPurchaseEmail({
      clientEmail: body.clientEmail,
      clientName: body.clientName,
      packageId: body.packageId,
      clientCompany: body.clientCompany,
      clientPhone: body.clientPhone,
      clientCountry: body.clientCountry,
      clientWebsite: body.clientWebsite,
      notes: body.notes,
      customMessage: body.customMessage,
      notifyCompany: body.notifyCompany,
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to send email";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
