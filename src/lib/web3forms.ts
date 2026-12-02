import type { EnquiryInput } from "./enquiry-schema";

/**
 * Web3Forms submission (https://web3forms.com). Web3Forms access keys are
 * designed to be used in the browser, so the key is read from a NEXT_PUBLIC_
 * variable; it can only deliver mail to the address it was created for.
 * Set it in .env.local (see .env.example).
 */
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export type SubmitResult = { ok: true } | { ok: false; message: string };

export async function submitEnquiry(data: EnquiryInput): Promise<SubmitResult> {
  if (!ACCESS_KEY) {
    return { ok: false, message: "Online enquiries are temporarily unavailable." };
  }
  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: `New enquiry: ${data.subject}${data.course ? ` – ${data.course}` : ""} (${data.name})`,
        from_name: "KC Technology Website",
        name: data.name,
        email: data.email,
        phone: data.phone,
        enquiry_type: data.subject,
        course_or_training: data.course || "-",
        message: data.message,
        botcheck: false,
      }),
    });
    const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (res.ok && json?.success === true) return { ok: true };
    console.error("[enquiry] Web3Forms rejected the submission", res.status, json?.message);
    return { ok: false, message: "We couldn't send your enquiry. Please try again." };
  } catch {
    return { ok: false, message: "Network error – please check your connection and try again." };
  }
}
