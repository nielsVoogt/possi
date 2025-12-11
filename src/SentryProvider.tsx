import * as Sentry from "@sentry/react";

const SentryProvider = ({ children }: { children: React.ReactNode }) => {
  if (import.meta.env.PROD) {
    Sentry.init({
      dsn: import.meta.env.VITE_SENTRY_DSN,
      environment: import.meta.env.MODE,
      sendDefaultPii: true,
      integrations: [Sentry.consoleLoggingIntegration({ levels: ["error"] })],
    });

    return (
      <Sentry.ErrorBoundary fallback={<p>An error occurred</p>}>
        {children}
      </Sentry.ErrorBoundary>
    );
  }

  return <>{children}</>;
};

export default SentryProvider;
