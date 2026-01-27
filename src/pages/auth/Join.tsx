import { Button, Checkbox, LoadingOverlay, TextInput } from "@mantine/core";

import AuthContainer from "./components/AuthContainer";
import RegistrationSuccessMessage from "./components/RegistrationSuccessMessage";
import { fillTemplate } from "../../emails/utils/fillTemplate";
import { signUpWithInvite } from "../../api/invite";
import { useForm } from "@mantine/form";
import { useParams } from "react-router-dom";
import { useState } from "react";
import welcomeEmployeeEmailTemplate from "../../emails/html/welcome-employee.html?raw";

const Join = () => {
  const { inviteCode } = useParams();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
      termsOfService: false,
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      if (!inviteCode) {
        throw new Error("Invite code is missing");
      }

      setLoading(true);

      const { email, password } = values;

      const { companyName, userName } = await signUpWithInvite({
        email,
        password,
        inviteCode,
      });

      if (import.meta.env.MODE !== "development") {
        await fetch(import.meta.env.VITE_API_URL + "send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            from: "Possi <support@nielsvoogt.nl>",
            to: email,
            subject: `You've joined ${companyName} on Possi`,
            html: fillTemplate(welcomeEmployeeEmailTemplate, {
              userName,
              companyName,
              timestamp: new Date().toLocaleString("nl-NL"),
            }),
          }),
        });
      }

      setJoined(true);
    } catch (err) {
      // @TODO: improve error handling
      setError(`Something went wrong: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  if (joined) {
    return <RegistrationSuccessMessage />;
  }

  if (!inviteCode) {
    return (
      <AuthContainer>
        <p>
          Invite code is missing from the URL, please contact your company
          administrator for assistance.
        </p>
      </AuthContainer>
    );
  }

  return (
    <AuthContainer>
      <form onSubmit={form.onSubmit(handleSubmit)} className="relative">
        <LoadingOverlay visible={loading} />
        <h1 className="text-2xl font-semibold">Join</h1>
        <p className="mt-2 text-sm text-white/70">
          Welcome! Your restaurant has invited you to join their POS team.
          Complete the form to set up your access.
        </p>

        <div className="mt-5 space-y-4">
          <TextInput
            {...form.getInputProps("email")}
            placeholder="your@email.com"
            label="Email"
          />

          <TextInput
            {...form.getInputProps("password")}
            placeholder="Choose a password"
            label="Password"
            type="password"
          />

          <Checkbox
            {...form.getInputProps("termsOfService", { type: "checkbox" })}
            label="I agree to the Terms of Service"
            color={"yellow"}
            mt="md"
          />
        </div>

        <Button
          disabled={!form.values.termsOfService}
          variant="primary"
          className="mt-7"
          type="submit"
          fullWidth
        >
          Register and join
        </Button>

        {error && <p className="error">{error}</p>}
      </form>
    </AuthContainer>
  );
};

export default Join;
