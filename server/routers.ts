import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import Stripe from "stripe";
import { getDb } from "./db";
import { orders, diagnosticoLeads, popupLeads } from "../drizzle/schema";
import { PRODUCTS, getProductById } from "./products";
import { eq } from "drizzle-orm";
import { notifyOwner } from "./_core/notification";
import { generateChecklistPDF } from "./generateChecklist";
import { Resend } from "resend";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-03-25.dahlia",
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  diagnostico: router({
    // Salvar lead do popup (checklist gratuito)
    salvarLeadPopup: publicProcedure
      .input(
        z.object({
          nome: z.string().min(2),
          email: z.string().email(),
          telefone: z.string().min(8),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Banco indisponível");

        // Salvar no banco de leads do popup
        await db.insert(popupLeads).values({
          nome: input.nome,
          email: input.email,
          telefone: input.telefone,
        });

        // Enviar para Zapier/Google Sheets
        try {
          const webhookUrl = process.env.ZAPIER_WEBHOOK_URL;
          if (webhookUrl) {
            await fetch(webhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                nome: input.nome,
                telefone: input.telefone,
                email: input.email,
                perfil: "popup",
                timestamp: new Date().toISOString(),
              }),
            });
            console.log("[LeadPopup] Dados enviados para Zapier/Google Sheets");
          }
        } catch (err) {
          console.error("[LeadPopup] Erro ao enviar para Zapier:", err);
        }

        // 4. Enviar email com o checklist
        try {
          console.log("[LeadPopup] Iniciando envio de email com link do PDF...");
          console.log("[LeadPopup] RESEND_API_KEY existe?", !!process.env.RESEND_API_KEY);
          const primeiroNome = input.nome.split(' ')[0];
          const pdfUrl = 'https://drive.google.com/uc?export=download&id=148eOwbKmYPhjQyTObdqgzmkIoQjrNg7o';
          const resend = new Resend(process.env.RESEND_API_KEY);
          console.log("[LeadPopup] Enviando email via Resend para:", input.email);
          await resend.emails.send({
            from: 'Fufa Abbas <fufaabbas@hotmail.com>',
            to: 'abbasraufa@gmail.com',
            subject: `${primeiroNome}, seu checklist: 7 erros que destroem a experiência do paciente`,
            html: `
              <p>Olá, ${primeiroNome}!</p>
              <p>Seu material está aqui.</p>
              <p>Esses 7 erros são mais comuns do que parecem — e a maioria das clínicas convive com pelo menos um deles sem saber o custo que isso tem na retenção de pacientes.</p>
              <p>Leia, aplique o checklist na sua clínica e observe o que aparece.</p>
              <p>Qualquer dúvida, pode responder esse email.</p>
              <br/>
              <p><a href="${pdfUrl}" style="display: inline-block; background-color: #D97706; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">📥 Baixar Checklist em PDF</a></p>
              <br/>
              <p>Fufa Abbas<br/>Método Elevare™</p>
            `,
          });
          console.log("[LeadPopup] Email com PDF enviado para", input.email);
        } catch (err) {
          console.error("[LeadPopup] Erro ao enviar email:", err);
        }

        // Enviar notificação para Fufa
        try {
          await notifyOwner({
            title: `🎁 Novo lead do popup: ${input.nome}`,
            content: `**Nome:** ${input.nome}\n**Telefone:** ${input.telefone}\n**E-mail:** ${input.email}\n\nChecklist enviado automaticamente!`,
          });
          console.log("[LeadPopup] Notificação enviada para Fufa");
        } catch (err) {
          console.error("[LeadPopup] Erro ao enviar notificação:", err);
        }

        // Retornar link de download para o frontend
        // O ID do lead foi inserido no banco, então podemos gerar um token para download
        const downloadToken = Buffer.from(`${input.email}:${Date.now()}`).toString('base64');
        const downloadUrl = `${process.env.VITE_FRONTEND_URL || 'https://fufaabbas.com'}/download/checklist?token=${downloadToken}`;
        
        return { 
          success: true,
          downloadUrl,
          message: `O checklist foi enviado para ${input.email}. Verifique sua caixa de entrada (e o spam, por garantia).`
        };
      }),

    // Salvar lead do diagnóstico
    salvarLead: publicProcedure
      .input(
        z.object({
          nome: z.string().min(2),
          telefone: z.string().min(8),
          email: z.string().email(),
          scoreTotal: z.number(),
          perfil: z.string(),
          scoreRecepcao: z.number().optional(),
          scoreConsulta: z.number().optional(),
          scorePosAtendimento: z.number().optional(),
          scoreEquipe: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Banco indisponível");

        await db.insert(diagnosticoLeads).values({
          nome: input.nome,
          telefone: input.telefone,
          email: input.email,
          scoreTotal: input.scoreTotal,
          perfil: input.perfil,
          scoreRecepcao: input.scoreRecepcao ?? null,
          scoreConsulta: input.scoreConsulta ?? null,
          scorePosAtendimento: input.scorePosAtendimento ?? null,
          scoreEquipe: input.scoreEquipe ?? null,
        });

        // Notificar Fufa
        const perfilLabel = input.perfil === 'risco' ? '⚠️ Clínica em Alerta' : input.perfil === 'transicao' ? '🔧 Clínica em Transição' : '🌿 Clínica Elevare';
        await notifyOwner({
          title: `🎯 Novo lead: ${input.nome}`,
          content: `**Nome:** ${input.nome}\n**E-mail:** ${input.email}\n**Telefone:** ${input.telefone}\n**Perfil:** ${perfilLabel}\n**Score:** ${input.scoreTotal}/32 (${Math.round((input.scoreTotal/32)*100)}%)`,
        });

        return { success: true };
      }),

    // Listar todos os leads (para futura area admin)
    listarLeads: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(diagnosticoLeads).orderBy(diagnosticoLeads.createdAt);
    }),

    // Obter leads do popup
    obterLeads: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(popupLeads).orderBy(popupLeads.createdAt);
    }),

    // Deletar lead do popup
    deletarLead: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Banco indisponivel");
        await db.delete(popupLeads).where(eq(popupLeads.id, input.id));
        return { success: true };
      }),
  }),

  shop: router({
    // List all products
    listProducts: publicProcedure.query(() => {
      return PRODUCTS;
    }),

    // Create Stripe checkout session
    createCheckout: publicProcedure
      .input(
        z.object({
          productId: z.string(),
          origin: z.string(),
          customerEmail: z.string().email().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const product = getProductById(input.productId);
        if (!product) {
          throw new Error("Produto não encontrado");
        }

        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price_data: {
                currency: "brl",
                product_data: {
                  name: product.name,
                  description: product.description,
                },
                unit_amount: product.price,
              },
              quantity: 1,
            },
          ],
          mode: "payment",
          success_url: `${input.origin}/sucesso?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${input.origin}/#ebooks`,
          customer_email: input.customerEmail ?? ctx.user?.email ?? undefined,
          allow_promotion_codes: true,
          client_reference_id: ctx.user?.id?.toString() ?? undefined,
          metadata: {
            product_id: product.id,
            product_name: product.name,
            user_id: ctx.user?.id?.toString() ?? "",
            customer_email: input.customerEmail ?? ctx.user?.email ?? "",
            customer_name: ctx.user?.name ?? "",
          },
        });

        // Save pending order
        const db = await getDb();
        if (db) {
          await db.insert(orders).values({
            userId: ctx.user?.id ?? null,
            customerEmail: input.customerEmail ?? ctx.user?.email ?? null,
            customerName: ctx.user?.name ?? null,
            productId: product.id,
            productName: product.name,
            amountPaid: product.price,
            stripeSessionId: session.id,
            status: "pending",
          });
        }

        return { url: session.url };
      }),

    // Get order by session ID (for success page)
    getOrderBySession: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;
        const result = await db
          .select()
          .from(orders)
          .where(eq(orders.stripeSessionId, input.sessionId))
          .limit(1);
        return result[0] ?? null;
      }),
  }),
});

export type AppRouter = typeof appRouter;
