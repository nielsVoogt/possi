import * as admin from "firebase-admin";

import FormData from "form-data";
import Mailgun from "mailgun.js";
import { onDocumentCreated } from "firebase-functions/v2/firestore";

admin.initializeApp();

interface MailData {
  from: string;
  email: string;
  subject: string;
  text: string;
  html: string;
}

export const sendInviteEmail = onDocumentCreated(
  {
    document: "invites/{inviteId}",
    region: "europe-west4",
    secrets: ["MAILGUN_API_KEY", "MAILGUN_DOMAIN", "MAILGUN_HOST"],
  },
  async (event) => {
    const mail = event.data?.data() as MailData | undefined;

    if (!mail) {
      console.error("No mail data found!");
      return;
    }

    const mailgun = new Mailgun(FormData);

    const mg = mailgun.client({
      username: "api",
      key: process.env.MAILGUN_API_KEY || "API_KEY",
      // When you have an EU-domain, you must specify the endpoint:
      // url: "https://api.eu.mailgun.net"
    });

    try {
      const data = await mg.messages.create(process.env.MAILGUN_DOMAIN!, {
        from: `Possi <no-reply@${process.env.MAILGUN_DOMAIN}>`,
        to: mail.email,
        subject: "You're invited to join Possi",
        text: `This is your invite code: ${event.params.inviteId}`,
        html: `<p>This is your invite code: <strong>${event.params.inviteId}</strong></p>`,
      });
      console.log("Mail sent:", data);
    } catch (error) {
      console.error("Mailgun error:", error);
    }
  }
);
