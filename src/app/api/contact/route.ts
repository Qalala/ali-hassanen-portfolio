import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const maxDuration = 30;

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();
const recent = new Map<string, number>();

function clientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function limited(ip: string) {
  const now = Date.now();
  const stamps = (hits.get(ip) || []).filter((stamp) => now - stamp < WINDOW_MS);
  if (stamps.length >= MAX_REQUESTS) {
    hits.set(ip, stamps);
    return true;
  }
  stamps.push(now);
  hits.set(ip, stamps);
  return false;
}

function smtpConfig() {
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const user = process.env.SMTP_USER || "alimohamedhassan22@gmail.com";
  const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
  const to = process.env.CONTACT_TO_EMAIL || "alimohamedhassan22@gmail.com";
  const from = process.env.SMTP_FROM || user;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  return { host, user, pass, to, from, port, secure };
}

async function sendContactMail(input: { name: string; email: string; message: string }) {
  const { host, user, pass, to, from, port, secure } = smtpConfig();
  if (!pass) {
    throw new Error("SMTP_PASS is not configured");
  }

  const attempts = [
    { port, secure },
    ...(port === 465 ? [] : [{ port: 465, secure: true }]),
  ];

  let lastError: unknown;
  for (const attempt of attempts) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port: attempt.port,
        secure: attempt.secure,
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 12000,
      });
      await transporter.sendMail({
        from,
        to,
        replyTo: input.email,
        subject: `Portfolio message from ${input.name}`,
        text: `${input.name} <${input.email}>\n\n${input.message}`,
      });
      return;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request);
    if (limited(ip)) {
      return NextResponse.json(
        { error: "Too many messages from this connection. Wait and try again." },
        { status: 429 },
      );
    }

    const body = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
      company?: string;
    };

    if (body.company) {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json({ error: "Enter a valid name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }
    if (message.length < 12 || message.length > 4000) {
      return NextResponse.json({ error: "Enter a message between 12 and 4000 characters." }, { status: 400 });
    }

    const fingerprint = `${email.toLowerCase()}::${message}`;
    const last = recent.get(fingerprint);
    if (last && Date.now() - last < WINDOW_MS) {
      return NextResponse.json(
        { error: "This message was already sent. Please wait before sending it again." },
        { status: 409 },
      );
    }

    await sendContactMail({ name, email, message });

    recent.set(fingerprint, Date.now());
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error", error);
    return NextResponse.json(
      { error: "The server could not process this message." },
      { status: 500 },
    );
  }
}
