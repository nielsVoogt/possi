import { Button, TextInput } from "@mantine/core";

import AuthContainer from "./components/AuthContainer";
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
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (_) {
      setError("Username or password is incorrect");
    }
  };

  return (
    <AuthContainer>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="mt-2 text-sm text-white/70">
          Welcome back. Please sign in to continue.
        </p>

        <div className="mt-5 space-y-4">
          <TextInput
            {...form.getInputProps("email")}
            placeholder="your@email.com"
            label="Email"
          />

          <TextInput
            {...form.getInputProps("password")}
            placeholder="Password"
            label="Password"
            type="password"
          />
        </div>

        <Button type="submit" fullWidth variant="primary" className="mt-7">
          Login
        </Button>

        {error && (
          <small className="block mt-5 text-center text-red-400 f-full">
            Username or password is incorrect
          </small>
        )}
      </form>
    </AuthContainer>
  );
};

export default Login;
