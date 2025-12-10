import { Button, LoadingOverlay, TextInput } from "@mantine/core";
import { useEffect, useState } from "react";

import AuthContainer from "./components/AuthContainer";
import { ROLES } from "../../constants/roles";
import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "../../context/useAuth";
import { useForm } from "@mantine/form";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { currentEmployee } = useAuth();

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
      setLoading(true);
      const { email, password } = values;
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError("Username or password is incorrect");
      setLoading(false);
    }

    // We don't need to set loading to false here because the useEffect
    // will redirect the user on successful login
  };

  useEffect(() => {
    if (currentEmployee) {
      if (currentEmployee.role === ROLES.SERVICE) {
        navigate("/service", { replace: true });
      }

      if (currentEmployee.role === ROLES.ADMIN) {
        navigate("/orders", { replace: true });
      }
    }
  }, [currentEmployee, navigate]);

  return (
    <AuthContainer>
      <form onSubmit={form.onSubmit(handleSubmit)} className="relative">
        <LoadingOverlay visible={loading} />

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

      <button
        onClick={() => {
          throw new Error("This is your first error!");
        }}
      >
        Break the world
      </button>
    </AuthContainer>
  );
};

export default Login;
