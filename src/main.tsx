import "./styles/style.css";

import * as Sentry from "@sentry/react";

import {
  AllCommunityModule,
  ModuleRegistry,
  QuickFilterModule,
} from "ag-grid-community";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import ErrorPage from "./pages/error/ErrorPage.tsx";
import Mantine from "./Mantine.tsx";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

ModuleRegistry.registerModules([AllCommunityModule, QuickFilterModule]);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
    },
  },
});

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  sendDefaultPii: true,
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["error"] })],
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Mantine>
      <Sentry.ErrorBoundary fallback={<ErrorPage />}>
        <BrowserRouter>
          <QueryClientProvider client={queryClient}>
            <App />
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </BrowserRouter>
      </Sentry.ErrorBoundary>
    </Mantine>
  </StrictMode>
);
