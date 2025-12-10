import * as Sentry from "@sentry/react";

const SentryProvider = ({ children }: { children: React.ReactNode }) => {
  if (process.env.NODE_ENV === "production") {
    Sentry.init({
      dsn: process.env.REACT_APP_SENTRY_DSN,
      environment: process.env.NODE_ENV,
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
