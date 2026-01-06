export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }

    // In a real deployment, forward to email/CRM here.
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ ok: false, error: "Failed to send" }, { status: 500 });
  }
}

