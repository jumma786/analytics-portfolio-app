"use client";

import { useMemo, useState } from "react";

type CheckoutState = "idle" | "loading" | "error";

const priceLabel = "$79";

export function PurchasePanel() {
  const [state, setState] = useState<CheckoutState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const buttonLabel = useMemo(() => {
    if (state === "loading") {
      return "Redirecting to Stripe...";
    }

    return `Buy Launch Kit for ${priceLabel}`;
  }, [state]);

  async function startCheckout() {
    setState("loading");
    setMessage(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan: "launch-kit",
        }),
      });

      const payload = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !payload.url) {
        throw new Error(payload.error ?? "Unable to create a checkout session.");
      }

      window.location.assign(payload.url);
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unable to create a checkout session.");
    }
  }

  return (
    <aside className="panel panelAccent">
      <p className="eyebrow">Launch Kit</p>
      <h3>Premium starter with checkout and lead capture already wired.</h3>
      <ul className="featureList">
        <li>Hosted Stripe Checkout session for one-time payment</li>
        <li>Server route that validates inputs before redirecting</li>
        <li>Postgres-ready intake endpoint plus migration SQL</li>
      </ul>
      <button className="buttonPrimary" disabled={state === "loading"} onClick={startCheckout} type="button">
        {buttonLabel}
      </button>
      <p className="microcopy">Use your own Stripe price later, or keep the inline price_data starter for a simple offer.</p>
      {message ? <p className="feedbackError">{message}</p> : null}
    </aside>
  );
}