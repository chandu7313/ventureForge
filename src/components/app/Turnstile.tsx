"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
    __vfTurnstileLoading?: Promise<void>;
  }
}

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

function loadScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (!window.__vfTurnstileLoading) {
    window.__vfTurnstileLoading = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Turnstile failed to load"));
      document.head.appendChild(s);
    });
  }
  return window.__vfTurnstileLoading;
}

export type TurnstileHandle = { reset: () => void };

/** Cloudflare Turnstile widget. Renders nothing when no site key is configured. */
export const Turnstile = forwardRef<TurnstileHandle, { action: string; onToken: (token: string | null) => void }>(
  function Turnstile({ action, onToken }, ref) {
    const el = useRef<HTMLDivElement>(null);
    const id = useRef<string | null>(null);
    const cb = useRef(onToken);
    cb.current = onToken;

    useImperativeHandle(ref, () => ({
      reset: () => {
        cb.current(null);
        if (id.current) window.turnstile?.reset(id.current);
      },
    }));

    useEffect(() => {
      if (!TURNSTILE_SITE_KEY || !el.current) return;
      let cancelled = false;
      loadScript()
        .then(() => {
          if (cancelled || !el.current || !window.turnstile) return;
          id.current = window.turnstile.render(el.current, {
            sitekey: TURNSTILE_SITE_KEY,
            action,
            theme: "dark",
            appearance: "interaction-only",
            callback: (t: string) => cb.current(t),
            "expired-callback": () => cb.current(null),
            "error-callback": () => cb.current(null),
          });
        })
        .catch(() => cb.current(null));
      return () => {
        cancelled = true;
        if (id.current) window.turnstile?.remove(id.current);
        id.current = null;
      };
    }, [action]);

    if (!TURNSTILE_SITE_KEY) return null;
    return <div ref={el} className="flex min-h-0 justify-center [&_iframe]:!max-w-full" />;
  }
);
