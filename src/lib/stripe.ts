import Stripe from "stripe";
import { getRequiredServerEnv } from "@/lib/env";

let stripeClient: Stripe | null = null;

export function getStripe() {
  if (!stripeClient) {
    stripeClient = new Stripe(getRequiredServerEnv("STRIPE_SECRET_KEY"), {
      apiVersion: "2025-08-27.basil",
    });
  }

  return stripeClient;
}
