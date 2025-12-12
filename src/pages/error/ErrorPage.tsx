import { AuthProvider } from "../../context/AuthProvider";
import { Button } from "@mantine/core";
import Logo from "../../components/logo/Logo";
import { SearchX } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ErrorLayoutProps {
  title?: string;
  message?: string;
}

const ErrorPage = ({ title, message }: ErrorLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen p-4 pt-32 bg-black">
      <div className="flex flex-col items-center">
        <SearchX size={40} className="mb-5" strokeWidth={2} />
        <Logo className="mx-auto" />

        <div className="text-center my-15">
          <h1 className="mb-2 text-xl font-bold">
            {title ?? "An error occurred"}
          </h1>
          <p>
            {message ?? "Our team has been notified and is working on a fix."}
          </p>
        </div>
        <Button variant="primary" size="md" onClick={() => navigate(-1)}>
          Go back
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;
