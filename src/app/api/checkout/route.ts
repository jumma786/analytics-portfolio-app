import { NextResponse } from "next/server";
import { z } from "zod";
import { getSiteUrl } from "@/lib/env";
import { getStripe } from "@/lib/stripe";

const checkoutSchema = z.object({
  plan: z.literal("launch-kit"),
});

export async function POST(request: Request) {
  try {
    const body = checkoutSchema.parse(await request.json());
    const stripe = getStripe();
    const siteUrl = getSiteUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: 7900,
            product_data: {
              name: "Pulse Studio Launch Kit",
              description: "A premium starter for landing page, payments, and intake workflows.",
            },
          },
        },
      ],
      metadata: {
        plan: body.plan,
      },
      billing_address_collection: "auto",
      allow_promotion_codes: true,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create a checkout session.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}