"use client";
import posthog from "posthog-js";

let inited = false;

export function initAnalytics() {
  if (inited) return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
  if (!key) return;
  posthog.init(key, { api_host: host, capture_pageview: true });
  inited = true;
}

export function capture(name: string, props?: Record<string, any>) {
  try { (window as any).posthog?.capture?.(name, props || {}); } catch {}
}
