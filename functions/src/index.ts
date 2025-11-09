// @TODO: MIGRATE DUE TO DEPRECATION OF functions.config()

// ! DEPRECATION NOTICE: Action required to deploy after March 2026
//   functions.config() API is deprecated.
//   Cloud Runtime Configuration API, the Google Cloud service used to store function configuration data, will be shut down in March 2026. As a result, you must migrate away from using functions.config() to continue deploying your functions after March 2026.

//   What this means for you:
//   - The Firebase CLI commands for managing this configuration (functions:config:set, get, unset, clone, and export) are deprecated. These commands will
// no longer work after March 2026.
//   - firebase deploy command will fail for functions that use the legacy functions.config() API after March 2026.

//   Existing deployments will continue to work with their current configuration.
//   See your migration options at: https://firebase.google.com/docs/functions/config-env#migrate-to-dotenv

import * as admin from "firebase-admin";
import * as functions from "firebase-functions/v2";

import Mailgun from "mailgun-js";

admin.initializeApp();

interface MailData {
  from: string;
  email: string;
  subject: string;
  text: string;
  html: string;
}

export const sendInviteEmail = functions.firestore.onDocumentCreated(
  {
    document: "invites/{inviteId}",
    region: "europe-west4",
    secrets: ["MAILGUN_API_KEY", "MAILGUN_DOMAIN", "MAILGUN_HOST"],
  },
  async (event) => {
    const mail = event.data as unknown as MailData;

    if (!mail) {
      console.error("No mail data found!");
      return;
    }

    const mailgun = new Mailgun({
      apiKey: process.env.MAILGUN_API_KEY!,
      domain: process.env.MAILGUN_DOMAIN!,
      host: process.env.MAILGUN_HOST!,
    });

    const data: Mailgun.messages.SendData = {
      from: `Possi <no-reply@${process.env.MAILGUN_DOMAIN}>`,
      to: mail.email,
      subject: "You're invited to join Possi",
      text: `This is your invite code: ${event.params.inviteId}`,
      html: `<p>This is your invite code: <strong>${event.params.inviteId}</strong></p>`,
    };

    try {
      const body = await mailgun.messages().send(data);
      console.log("Mail sent:", body);
    } catch (error) {
      console.error("Mailgun error:", error);
    }
  }
);
