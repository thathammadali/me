"use server";
import config from "@payload-config";
import { getPayload } from "payload";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
};

export async function submitInquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Simple honeypot for bots.
  if (String(formData.get("website") || "").trim()) {
    return { status: "sent", message: "Message received." };
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const reasonRaw = String(formData.get("reason") || "project").trim();
  const projectType = String(formData.get("projectType") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email and message." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (message.length > 5000) {
    return { status: "error", message: "Message is too long. Please keep it under 5,000 characters." };
  }

  const reason = reasonRaw === "role" || reasonRaw === "other" ? reasonRaw : "project";

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "inquiries",
      overrideAccess: true,
      data: {
        name: name.slice(0, 140),
        email: email.slice(0, 180),
        reason,
        projectType: projectType ? projectType.slice(0, 120) : undefined,
        message,
      },
    });
    return { status: "sent", message: "Thanks. Your note is saved and I will reply by email." };
  } catch {
    return { status: "error", message: "Could not save your message right now. Please email directly instead." };
  }
}
