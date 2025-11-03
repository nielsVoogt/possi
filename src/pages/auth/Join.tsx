import { Button, Checkbox, TextInput } from "@mantine/core";

import AuthContainer from "./components/AuthContainer";
import { signUpWithInvite } from "../../api/invite";
import { useForm } from "@mantine/form";
import { useState } from "react";

const Join = () => {
  const [error, setError] = useState("");

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
      inviteCode: "",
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
      const { email, password, inviteCode } = values;
      const result = await signUpWithInvite({ email, password, inviteCode });
      console.log("result", result);
    } catch (err) {
      setError(`Something went wrong: ${err}`);
    }
  };

  return (
    <AuthContainer>
      <form onSubmit={form.onSubmit(handleSubmit)}>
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

          <TextInput
            {...form.getInputProps("inviteCode")}
            placeholder="ABC14"
            label="Invite code"
          />

          <Checkbox
            mt="md"
            label="I agree to the Terms of Service"
            color="green"
            {...form.getInputProps("termsOfService", { type: "checkbox" })}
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
