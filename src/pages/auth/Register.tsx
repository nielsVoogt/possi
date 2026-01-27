import {
  Button,
  Checkbox,
  LoadingOverlay,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { isNotEmpty, useForm } from "@mantine/form";

import AuthContainer from "./components/AuthContainer";
import { ROLES } from "../../constants/roles";
import RegistrationSuccessMessage from "./components/RegistrationSuccessMessage";
import TermsAndConditionsModal from "./components/TermsAndConditionsModal";
import { auth } from "../../firebase";
import { createCompany } from "../../api/company";
import { createEmployee } from "../../api/employees";
import { createUser } from "../../api/user";
import { fillTemplate } from "../../emails/utils/fillTemplate";
import { showNotification } from "@mantine/notifications";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import welcomeAdminEmailTemplate from "../../emails/html/welcome-admin.html?raw";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [companyCreated, setCompanyCreated] = useState(false);
  const [
    termsAndConditionsModalOpened,
    { open: openTermsAndConditionsModal, close: closeTermsAndConditionsModal },
  ] = useDisclosure(false);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      termsOfService: false,
      companyName: "",
      password: "",
      email: "",
      name: "",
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

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const userId = userCredential.user.uid;
      const companyId = await createCompany(companyName, userId);

      await createUser({ companyId, userId });
      await createEmployee({
        employee: { name, email, userId, role: ROLES.ADMIN },
        companyId,
      });

      // Sign out the user after registration
      await signOut(auth);

      if (import.meta.env.MODE !== "development") {
        await fetch(import.meta.env.VITE_API_URL + "send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            from: "Possi <support@nielsvoogt.nl>",
            to: email,
            subject: "Welcome to Possi!",
            html: fillTemplate(welcomeAdminEmailTemplate, {
              userName: name,
              companyName,
              timestamp: new Date().toLocaleString("nl-NL"),
            }),
          }),
        });
      }

      setCompanyCreated(true);
    } catch (err) {
      console.error("Error registering company", err);
      showNotification({
        title: "Registration failed",
        message:
          "An error occurred during registration. Please try again later or contact us.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (companyCreated) {
    return <RegistrationSuccessMessage />;
  }

  return (
    <AuthContainer>
      <form onSubmit={form.onSubmit(handleSubmit)} className="relative">
        <LoadingOverlay visible={loading} />

        <h1 className="text-2xl font-semibold">Register</h1>
        <p className="mt-2 text-sm text-white/70">
          Register your restaurant and start managing sales with ease.
        </p>

        <div className="mt-5 space-y-4">
          <TextInput
            {...form.getInputProps("companyName")}
            placeholder="Your restaurant name"
            label="Restaurant name"
            type="text"
          />

          <TextInput
            {...form.getInputProps("name")}
            placeholder="Your full name"
            label="Full name"
            type="text"
          />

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
            color={"yellow"}
            label={
              <div className="text-sm">
                I agree to the{" "}
                <UnstyledButton
                  type="button"
                  onClick={openTermsAndConditionsModal}
                  className="text-sm underline"
                >
                  Terms of Service
                </UnstyledButton>
              </div>
            }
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

      <TermsAndConditionsModal
        opened={termsAndConditionsModalOpened}
        close={closeTermsAndConditionsModal}
      />
    </AuthContainer>
  );
};

export default Register;
