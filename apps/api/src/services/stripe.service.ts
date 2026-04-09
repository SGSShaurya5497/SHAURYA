import Stripe from "stripe";
import { prisma } from "../db/client";
import { PlanType } from "@prisma/client";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2024-04-10" as const,
});

const PLAN_PRICE_IDS: Record<string, string> = {
  starter: process.env.STRIPE_STARTER_PRICE_ID ?? "",
  growth:  process.env.STRIPE_GROWTH_PRICE_ID  ?? "",
};

const DASHBOARD_URL = process.env.DASHBOARD_URL ?? "http://localhost:3001";

// ── createCheckoutSession ─────────────────────────────────────────────────────

export async function createCheckoutSession(
  brandId: string,
  plan: "starter" | "growth",
  email: string
): Promise<string> {
  const priceId = PLAN_PRICE_IDS[plan];
  if (!priceId) {
    throw new Error(`No Stripe price ID configured for plan: ${plan}`);
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${DASHBOARD_URL}/dashboard?success=true&plan=${plan}`,
    cancel_url:  `${DASHBOARD_URL}/pricing`,
    metadata: { brandId, plan },
    subscription_data: { metadata: { brandId } },
  });

  if (!session.url) throw new Error("Stripe did not return a checkout URL");
  return session.url;
}

// ── createPortalSession ───────────────────────────────────────────────────────

export async function createPortalSession(
  stripeCustomerId: string
): Promise<string> {
  const session = await stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: `${DASHBOARD_URL}/dashboard/billing`,
  });
  return session.url;
}

// ── handleWebhookEvent ────────────────────────────────────────────────────────

export async function handleWebhookEvent(
  rawBody: Buffer,
  signature: string
): Promise<void> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, secret);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Stripe signature verification failed: ${msg}`);
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const brandId = session.metadata?.brandId;
      const plan = (session.metadata?.plan ?? "growth") as PlanType;

      if (!brandId) break;

      await prisma.brand.update({
        where: { id: brandId },
        data: {
          plan,
          stripeCustomerId: session.customer as string,
          stripeSubscriptionId: session.subscription as string,
        },
      });
      break;
    }

    case "customer.subscription.updated": {
      const sub    = event.data.object as Stripe.Subscription;
      const brandId = (sub.metadata as Record<string, string>)?.brandId;
      if (!brandId) break;

      const plan: PlanType =
        sub.status === "active"
          ? (((sub.items.data[0]?.price?.metadata?.plan as string) ?? "growth") as PlanType)
          : "starter";

      await prisma.brand.update({
        where: { id: brandId },
        data: { plan, stripeSubscriptionId: sub.id },
      });
      break;
    }

    case "customer.subscription.deleted": {
      const sub    = event.data.object as Stripe.Subscription;
      const brandId = (sub.metadata as Record<string, string>)?.brandId;
      if (!brandId) break;

      await prisma.brand.update({
        where: { id: brandId },
        data: { plan: "starter", stripeSubscriptionId: null },
      });
      break;
    }

    default:
      console.log(`[Stripe webhook] Unhandled event: ${event.type}`);
  }
}

export const stripeService = {
  stripe,
  createCheckoutSession,
  createPortalSession,
  handleWebhookEvent,
};
