import { Button, TextInput } from "@mantine/core";

import { signUpWithInvite } from "../../services/invite";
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
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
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
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <h2>Join</h2>

      <TextInput
        withAsterisk
        label="Email"
        placeholder="your@email.com"
        {...form.getInputProps("email")}
      />

      <TextInput
        withAsterisk
        type="password"
        label="Password"
        placeholder="Password"
        {...form.getInputProps("password")}
      />

      <TextInput
        withAsterisk
        label="InviteCode"
        placeholder="ABC14"
        {...form.getInputProps("inviteCode")}
      />

      <Button type="submit">Sign Up</Button>

      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default Join;
