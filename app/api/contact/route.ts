import { NextResponse } from 'next/server';
import { Resend } from 'resend';

function parseContactPayload(body: unknown): {
  name: string;
  email: string;
  message: string;
  projectType: string | undefined;
} | null {
  if (body === null || typeof body !== 'object') return null;
  const o = body as Record<string, unknown>;
  const name = o.name;
  const email = o.email;
  const message = o.message;
  const projectType = o.projectType;

  if (typeof name !== 'string' || !name.trim()) return null;
  if (typeof email !== 'string' || !email.trim()) return null;
  if (typeof message !== 'string' || !message.trim()) return null;

  let pt: string | undefined;
  if (typeof projectType === 'string' && projectType.trim()) {
    pt = projectType.trim();
  }

  return {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    projectType: pt,
  };
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || typeof apiKey !== 'string') {
    console.error('RESEND_API_KEY is missing or invalid.');
    return NextResponse.json({ error: 'Email service not configured.' }, { status: 503 });
  }

  try {
    let raw: unknown;
    try {
      raw = await req.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
    }

    const parsed = parseContactPayload(raw);
    if (!parsed) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const { name, email, message, projectType } = parsed;

    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: 'Kolob Prime Digital <onboarding@resend.dev>',
      to: ['hello@kolobprime.digital'],
      replyTo: email,
      subject: `New enquiry from ${name} — ${projectType ?? 'General'}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${projectType ?? 'Not specified'}\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
  }
}
