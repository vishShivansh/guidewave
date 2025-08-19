import posthog from "posthog-js";

posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  api_host: "/ingest",
  ui_host: "https://us.posthog.com",
  defaults: '2025-05-24',
  capture_exceptions: true, // This enables capturing exceptions using Error Tracking, set to false if you don't want this
  debug: process.env.NODE_ENV === "development",
});

posthog.capture('step_shown', { step_id: 'xyz', flow_id: 'abc' });
posthog.capture('step_completed', { step_id: 'xyz', flow_id: 'abc' });
