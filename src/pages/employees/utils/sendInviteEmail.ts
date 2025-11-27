import { fillTemplate } from "../../../emails/utils/fillTemplate";
import inviteEmployeeEmailTemplate from "../../../emails/html/invite-employee.html?raw";

interface SendInviteEmailParams {
  to: string;
  inviteCode: string;
  userName: string;
  companyName: string;
}

const sendInviteEmail = async ({
  to,
  inviteCode,
  userName,
  companyName,
}: SendInviteEmailParams) => {
  await fetch(import.meta.env.VITE_API_URL + "send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Possi <support@nielsvoogt.nl>",
      to,
      subject: `You're invited to join ${companyName} on Possi`,
      html: fillTemplate(inviteEmployeeEmailTemplate, {
        inviteCode,
        userName,
        companyName: companyName,
        timestamp: new Date().toLocaleString("nl-NL"),
      }),
    }),
  });
};

export default sendInviteEmail;
