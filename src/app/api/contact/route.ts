import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { contactQueries } from "@/db/schema";
import nodemailer from "nodemailer";

/** The recipient email is only on the server — never exposed to the client. */
const RECIPIENT = "gtechnoai@gmail.com";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, query } = body as {
      name?: string;
      phone?: string;
      query?: string;
    };

    if (!name || !phone || !query) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Save to database (skip if DATABASE_URL not set)
    if (db) {
      await db.insert(contactQueries).values({ name, phone, query });
    } else {
      console.log("Database not configured - query not saved:", { name, phone, query });
    }

    // Attempt to send email (only if SMTP creds are set)
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: smtpUser, pass: smtpPass },
        });

        await transporter.sendMail({
          from: `"G Techno Website" <${smtpUser}>`,
          to: RECIPIENT,
          subject: `[G Techno] New Query from ${name}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto">
              <div style="background:#0a0a0a;padding:20px 24px;border-radius:12px 12px 0 0">
                <h2 style="color:#f97316;margin:0">G Techno</h2>
                <p style="color:#888;margin:4px 0 0;font-size:13px">New contact query received</p>
              </div>
              <div style="background:#fff;padding:24px;border:1px solid #eee;border-top:none;border-radius:0 0 12px 12px">
                <p style="margin:0 0 6px"><strong>Name:</strong> ${name}</p>
                <p style="margin:0 0 6px"><strong>Phone:</strong> ${phone}</p>
                <p style="margin:12px 0 0;padding:12px;background:#f9f9f9;border-radius:8px"><strong>Query:</strong><br/>${query}</p>
              </div>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error("Email delivery failed:", emailErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
