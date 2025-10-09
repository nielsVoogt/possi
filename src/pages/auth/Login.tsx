import { Button, TextInput } from "@mantine/core";

import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useForm } from "@mantine/form";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      const { email, password } = values;
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(`Failed to login: ${err}`);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <h2>Login</h2>

      <TextInput
        withAsterisk
        label="Email"
        placeholder="your@email.com"
        {...form.getInputProps("email")}
      />

      <TextInput
        withAsterisk
        type="password"
        placeholder="Password"
        {...form.getInputProps("password")}
      />

      <Button type="submit">Sign Up</Button>

      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default Login;
