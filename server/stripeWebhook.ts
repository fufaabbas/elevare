import express, { Express, Request, Response } from "express";
import Stripe from "stripe";
import { getDb } from "./db";
import { orders } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { notifyOwner } from "./_core/notification";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-03-25.dahlia",
});

export function registerStripeWebhook(app: Express) {
  // Stripe webhook endpoint - MUST use raw body
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req: Request, res: Response) => {
      const sig = req.headers["stripe-signature"] as string;
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

      let event: Stripe.Event;

      try {
        if (webhookSecret && sig) {
          event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
        } else {
          // In development without webhook secret, parse the body directly
          event = JSON.parse(req.body.toString()) as Stripe.Event;
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.error("Stripe webhook signature verification failed:", message);
        res.status(400).send(`Webhook Error: ${message}`);
        return;
      }

      // Handle the event
      try {
        switch (event.type) {
          case "checkout.session.completed": {
            const session = event.data.object as Stripe.Checkout.Session;
            await handleCheckoutCompleted(session);
            break;
          }
          case "payment_intent.payment_failed": {
            const paymentIntent = event.data.object as Stripe.PaymentIntent;
            await handlePaymentFailed(paymentIntent);
            break;
          }
          default:
            console.log(`Unhandled event type: ${event.type}`);
        }
      } catch (err) {
        console.error("Error processing webhook event:", err);
        res.status(500).send("Internal server error");
        return;
      }

      res.json({ received: true });
    }
  );
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const db = await getDb();
  if (!db) return;

  // Update order status to completed
  if (session.id) {
    await db
      .update(orders)
      .set({
        status: "completed",
        stripePaymentIntentId: session.payment_intent as string ?? null,
        customerEmail: session.customer_email ?? undefined,
      })
      .where(eq(orders.stripeSessionId, session.id));
  }

  // Notify owner about the new purchase
  const productName = session.metadata?.product_name ?? "Produto";
  const customerEmail = session.customer_email ?? session.metadata?.customer_email ?? "N/A";
  const amountTotal = session.amount_total ? `R$ ${(session.amount_total / 100).toFixed(2)}` : "N/A";

  await notifyOwner({
    title: `Nova Venda: ${productName}`,
    content: `
🎉 Nova venda realizada!

**Produto:** ${productName}
**Valor:** ${amountTotal}
**Cliente:** ${customerEmail}
**Session ID:** ${session.id}
**Data:** ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}
    `.trim(),
  });

  console.log(`Order completed: ${session.id} - ${productName} - ${customerEmail}`);
}

async function handlePaymentFailed(paymentIntent: Stripe.PaymentIntent) {
  const db = await getDb();
  if (!db) return;

  // Update order status to failed if we have a session linked
  console.log(`Payment failed: ${paymentIntent.id}`);
}
