import { Button, Checkbox, LoadingOverlay, TextInput } from "@mantine/core";
import { isNotEmpty, useForm } from "@mantine/form";

import AuthContainer from "./components/AuthContainer";
import { Link } from "react-router-dom";
import { ROLES } from "../../constants/roles";
import { addEmployee } from "../../api/employees";
import { auth } from "../../firebase";
import { createCompany } from "../../api/company";
import { createUser } from "../../api/user";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [companyCreated, setCompanyCreated] = useState(false);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
      companyName: "",
      name: "",
      termsOfService: false,
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      companyName: isNotEmpty("Company name is required"),
      name: isNotEmpty("Name is required"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      setLoading(true);
      const { email, password, companyName, name } = values;

      // ADD USER TO FIREBASE

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await sendVerificationEmail(email);

      const userId = userCredential.user.uid;
      const companyId = await createCompany(companyName, userId);

      await createUser({ companyId, userId });
      await addEmployee({ name, email, companyId, userId, role: ROLES.ADMIN });

      setLoading(false);
      setCompanyCreated(true);

      console.log("success");
    } catch (err) {
      console.error(err);
    }
  };

  if (companyCreated) {
    return <CompanyCreated />;
  }

  return (
    <AuthContainer>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <LoadingOverlay visible={loading} />

        <h1 className="text-2xl font-semibold">Register</h1>
        <p className="mt-2 text-sm text-white/70">
          Register your restaurant and start managing sales with ease.
        </p>

        <div className="mt-5 space-y-4">
          <TextInput
            type="text"
            label="Restaurant name"
            placeholder="Your restaurant name"
            {...form.getInputProps("companyName")}
          />

          <TextInput
            type="text"
            label="Full name"
            placeholder="Your full name"
            {...form.getInputProps("name")}
          />

          <TextInput
            label="Email"
            placeholder="your@email.com"
            {...form.getInputProps("email")}
          />

          <TextInput
            type="password"
            label="Password"
            placeholder="Choose a password"
            {...form.getInputProps("password")}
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
          Sign Up
        </Button>
      </form>
    </AuthContainer>
  );
};

const CompanyCreated = () => {
  return (
    <AuthContainer>
      <h1 className="text-2xl font-semibold">Success!</h1>
      <p className="mt-2 text-sm text-white/70">
        Your account has been created. You can now close this window and login.
      </p>
      <Link to="/login" className="block mt-5">
        <Button variant="primary" fullWidth>
          Back to login
        </Button>
      </Link>
    </AuthContainer>
  );
};

export default Register;

async function sendVerificationEmail(email: string) {
  try {
    // Call the Firebase Function
    const response = await fetch(
      // TODO: change to your region and project
      "http://localhost:5000/integrate-firebase-pro-qa/us-central1/sendVerificationEmail",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to send verification email");
    }

    // Handle success
    console.log("Verification email sent successfully");
    return data;
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw error;
  }
}
