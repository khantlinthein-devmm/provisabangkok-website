export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = (searchParams.get("date") ?? "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json({ ok: false, message: "Valid date (YYYY-MM-DD) is required" }, { status: 400 });
  }

  const crmUrl = (
    process.env.CRM_API_URL ||
    process.env.NEXT_PUBLIC_CRM_URL ||
    "https://crm.provisabangkok.com"
  ).replace(/\/+$/, "");

  try {
    const res = await fetch(`${crmUrl}/api/public/bookings/slots?date=${encodeURIComponent(date)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return Response.json({ ok: false, slots: [] }, { status: 502 });
    }
    const data = await res.json();
    return Response.json({
      ok: Boolean(data?.ok),
      date,
      slots: Array.isArray(data?.slots) ? data.slots : [],
    });
  } catch (err) {
    console.warn("CRM slots lookup warning:", err instanceof Error ? err.message : err);
    return Response.json({ ok: false, slots: [] }, { status: 502 });
  }
}
