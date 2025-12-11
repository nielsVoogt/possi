import "./styles/style.css";

import * as Sentry from "@sentry/react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App.tsx";
import { AuthProvider } from "./context/AuthProvider.tsx";
import { BrowserRouter } from "react-router-dom";
import ErrorPage from "./pages/error/ErrorPage.tsx";
import Mantine from "./Mantine.tsx";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const queryClient = new QueryClient();

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  sendDefaultPii: true,
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["error"] })],
});

console.log("Sentry DSN", import.meta.env.VITE_SENTRY_DSN);
console.log("Sentry", Sentry);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Mantine>
      <Sentry.ErrorBoundary fallback={<ErrorPage />}>
        <BrowserRouter>
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              <App />
            </AuthProvider>
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </BrowserRouter>
      </Sentry.ErrorBoundary>
    </Mantine>
  </StrictMode>
);
