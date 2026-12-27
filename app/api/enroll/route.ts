import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, grade, batch, medium, mode, place } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Student name and WhatsApp contact number are required." },
        { status: 400 }
      );
    }

    // 1. Always save the enrollment record so no student lead is ever lost
    const record = {
      id: `ENR-${Date.now()}`,
      name: String(name).trim(),
      phone: String(phone).trim(),
      grade: grade || "Grade 10",
      batch: batch || "2027 Intake",
      medium: medium || "Tamil Medium",
      mode: mode || "Online",
      place: place || "",
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = await db.enrollments.all();
      await db.enrollments.save([record, ...(existing || [])]);
    } catch (dbErr) {
      console.error("Could not persist enrollment record:", dbErr);
    }

    // 2. Attempt Gmail notification if credentials are configured
    let emailSent = false;
    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, "");

    if (emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });

        const emailHtml = `
          <div style="font-family: Arial, sans-serif; background-color: #0d0114; color: #ffffff; padding: 32px; border-radius: 16px; max-width: 600px; margin: 0 auto; border: 1px solid #8a00c2;">
            <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px; margin-bottom: 24px;">
              <span style="color: #f0822b; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px;">New Admission Application</span>
              <h2 style="margin: 8px 0 0 0; color: #ffffff; font-size: 24px;">Top Bright Academy</h2>
            </div>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 10px 0; color: #94a3b8; width: 40%;">Student Name:</td>
                <td style="padding: 10px 0; color: #ffffff; font-weight: bold;">${record.name}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 10px 0; color: #94a3b8;">Intake Batch:</td>
                <td style="padding: 10px 0; color: #f0822b; font-weight: bold;">${record.batch}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 10px 0; color: #94a3b8;">Grade:</td>
                <td style="padding: 10px 0; color: #d880ff; font-weight: bold;">${record.grade}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 10px 0; color: #94a3b8;">Medium:</td>
                <td style="padding: 10px 0; color: #ffffff;">${record.medium}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 10px 0; color: #94a3b8;">Preferred Mode:</td>
                <td style="padding: 10px 0; color: #f0822b; font-weight: bold;">${record.mode}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 10px 0; color: #94a3b8;">Town / District:</td>
                <td style="padding: 10px 0; color: #ffffff;">${record.place || "Not provided"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #94a3b8;">WhatsApp Number:</td>
                <td style="padding: 10px 0; color: #27c93f; font-weight: bold; font-size: 15px;">
                  <a href="https://wa.me/${record.phone.replace(/[^0-9]/g, "")}" style="color: #27c93f; text-decoration: none;">${record.phone} &rarr;</a>
                </td>
              </tr>
            </table>

            <div style="font-size: 11px; color: #64748b; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px;">
              Submitted via Top Bright Academy Website on ${new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" })}.
            </div>
          </div>
        `;

        const emailTo = process.env.EMAIL_TO?.trim() || "topbright.lk@gmail.com";

        await transporter.sendMail({
          from: `"Top Bright Academy Enrollment" <${emailUser}>`,
          to: emailTo,
          replyTo: emailUser,
          subject: `🎓 New Enrollment: ${record.name} (${record.grade} - ${record.batch})`,
          html: emailHtml,
        });
        emailSent = true;
      } catch (emailErr) {
        // Log SMTP auth error server-side without breaking student submission
        console.error("Enrollment email notification failed (check EMAIL_USER / Gmail App Password EMAIL_PASS):", emailErr);
      }
    }

    return NextResponse.json(
      { success: true, saved: true, emailSent, id: record.id },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Enrollment submit error:", error);
    return NextResponse.json(
      { error: "Could not process your enrollment right now. Please message us on WhatsApp." },
      { status: 500 }
    );
  }
}
