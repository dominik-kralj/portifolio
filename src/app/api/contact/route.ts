import { Resend } from "resend";

export async function POST(request: Request) {
	if (!process.env.RESEND_API_KEY) {
		return Response.json(
			{ error: "Email service not configured" },
			{ status: 500 },
		);
	}

	const { name, email, message } = await request.json();

	if (!name || !email || !message) {
		return Response.json({ error: "Missing fields" }, { status: 400 });
	}

	const resend = new Resend(process.env.RESEND_API_KEY);

	const { error } = await resend.emails.send({
		from: "Portfolio Contact <onboarding@resend.dev>",
		to: "kraljdominik97@gmail.com",
		replyTo: email,
		subject: `New message from ${name}`,
		text: `From: ${name} <${email}>\n\n${message}`,
	});

	if (error) {
		console.error("Resend error:", error);
		return Response.json({ error: "Failed to send" }, { status: 500 });
	}

	return Response.json({ ok: true });
}
