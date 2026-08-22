import { Resend } from "resend";

const LIMITS = { name: 100, email: 254, message: 5000 } as const;

// Deliberately permissive: reject what is obviously not an address, without
// pretending to fully validate email (RFC 5322 is not worth reimplementing).
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Single-line field: strip CR/LF so crafted input can't corrupt the subject. */
function oneLine(value: unknown, max: number): string {
	if (typeof value !== "string") return "";
	return value.replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

/** Multi-line field: keep newlines, just bound the length. */
function multiLine(value: unknown, max: number): string {
	if (typeof value !== "string") return "";
	return value.trim().slice(0, max);
}

export async function POST(request: Request) {
	if (!process.env.RESEND_API_KEY) {
		return Response.json(
			{ error: "Email service not configured" },
			{ status: 500 },
		);
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "Invalid JSON" }, { status: 400 });
	}

	const fields = (body ?? {}) as Record<string, unknown>;

	// Honeypot. The field is hidden from real users, so anything in it is a bot.
	// Report success so the bot doesn't retry with a different shape.
	if (oneLine(fields.website, 100)) {
		return Response.json({ ok: true });
	}

	const name = oneLine(fields.name, LIMITS.name);
	const email = oneLine(fields.email, LIMITS.email);
	const message = multiLine(fields.message, LIMITS.message);

	if (!name || !email || !message) {
		return Response.json({ error: "Missing fields" }, { status: 400 });
	}

	if (!EMAIL_PATTERN.test(email)) {
		return Response.json({ error: "Invalid email address" }, { status: 400 });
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
