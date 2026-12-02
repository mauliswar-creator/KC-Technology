import "server-only";
import nodemailer from "nodemailer";
import type { EnquiryInput } from "./enquiry-schema";

export class MailNotConfiguredError extends Error {}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendEnquiryEmail(data: EnquiryInput) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO_EMAIL) {
    throw new MailNotConfiguredError("SMTP environment variables are not set");
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    secure: (SMTP_SECURE ?? "true") === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Subject", data.subject],
    ["Course / Service", data.course || "-"],
    ["Message", data.message],
  ];

  await transporter.sendMail({
    from: `"KC Technology Website" <${ENQUIRY_FROM_EMAIL || SMTP_USER}>`,
    to: ENQUIRY_TO_EMAIL,
    replyTo: data.email,
    subject: `New enquiry: ${data.subject}${data.course ? ` – ${data.course}` : ""} (${data.name})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<h2>New enquiry – KC Technology website</h2><table cellpadding="6">${rows
      .map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td>${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`,
  });
}
