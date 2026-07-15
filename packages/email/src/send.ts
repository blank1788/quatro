import type { ReactElement } from "react";
import { resend } from "./client";

const defaultSender = "Quatro <onboarding@resend.dev>";

interface SendEmailValues {
  from?: string;
  react?: ReactElement | null;
  subject: string;
  text?: string | undefined;
  to: string;
}

export async function sendEmail({ from, to, subject, text, react }: SendEmailValues) {
  await resend.emails.send({
    from: from || defaultSender,
    react,
    subject,
    text,
    to,
  });
}
