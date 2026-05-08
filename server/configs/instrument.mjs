  import * as Sentry from "@sentry/node"
Sentry.init({
  dsn: "https://ebaf17c103e58c052509e05fec5f3190@o4511326791991296.ingest.us.sentry.io/4511326829084672",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});