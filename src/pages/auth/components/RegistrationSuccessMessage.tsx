import AuthContainer from "./AuthContainer";
import { Button } from "@mantine/core";
import { Link } from "react-router-dom";

const RegistrationSuccessMessage = () => {
  return (
    <AuthContainer>
      <h1 className="text-2xl font-semibold">Success!</h1>
      <p className="mt-4 text-sm text-white/70">
        Your account has been created. We`ve sent you a welcome email with a
        login link. You can now close this window or log in.
      </p>
      <Link to="/login" className="block mt-5">
        <Button variant="primary" fullWidth>
          To login
        </Button>
      </Link>
    </AuthContainer>
  );
};

export default RegistrationSuccessMessage;
