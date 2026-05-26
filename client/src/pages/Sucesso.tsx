import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { CheckCircle, Download, ArrowLeft, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const logoUrl =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/Logo-Elevare_aef16607.png";

export default function Sucesso() {
  const [, navigate] = useLocation();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sid = params.get("session_id");
    setSessionId(sid);
  }, []);

  const { data: order, isLoading } = trpc.shop.getOrderBySession.useQuery(
    { sessionId: sessionId! },
    { enabled: !!sessionId }
  );

  return (
    <div className="min-h-screen bg-[#f5f0eb] flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img
              src={logoUrl}
              alt="Elevare"
              className="h-10 w-auto"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                const parent = (e.target as HTMLImageElement).parentElement;
                if (parent) {
                  const span = document.createElement("span");
                  span.textContent = "ELEVARE";
                  span.style.cssText =
                    "font-size:1.5rem;font-weight:700;color:#4a644e;letter-spacing:0.1em;";
                  parent.appendChild(span);
                }
              }}
            />
          </a>
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-[#4a644e] hover:text-[#c86907]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao site
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-2xl w-full text-center">
          {isLoading && sessionId ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-16 h-16 text-[#4a644e] animate-spin" />
              <p className="text-gray-600 text-lg">Confirmando seu pagamento...</p>
            </div>
          ) : (
            <>
              {/* Success Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 bg-[#4a644e] rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-14 h-14 text-white" />
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl font-bold text-[#2d3a2e] mb-4">
                Compra Realizada com Sucesso!
              </h1>

              {/* Product Name */}
              {order && (
                <div className="bg-white rounded-2xl shadow-md p-6 mb-8 text-left">
                  <p className="text-sm text-[#c86907] font-semibold uppercase tracking-wide mb-1">
                    Produto adquirido
                  </p>
                  <p className="text-xl font-bold text-[#2d3a2e]">{order.productName}</p>
                  <p className="text-gray-500 mt-1">
                    Valor pago:{" "}
                    <span className="font-semibold text-[#4a644e]">
                      R${" "}
                      {(order.amountPaid / 100).toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </p>
                </div>
              )}

              {/* Instructions */}
              <div className="bg-white rounded-2xl shadow-md p-8 mb-8 text-left">
                <h2 className="text-xl font-bold text-[#2d3a2e] mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#c86907]" />
                  Próximos Passos
                </h2>
                <div className="space-y-4 text-gray-700">
                  <div className="flex gap-3">
                    <div className="w-7 h-7 bg-[#4a644e] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <p>
                      <strong>Verifique seu e-mail</strong> — você receberá uma confirmação de
                      pagamento da Stripe com o recibo da compra.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 bg-[#4a644e] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <p>
                      <strong>Acesse o link de download</strong> — o link para acessar seu ebook
                      será enviado para o e-mail informado no checkout.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 bg-[#c86907] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <p>
                      <strong>Dúvidas?</strong> Entre em contato pelo e-mail{" "}
                      <a
                        href="mailto:fufaabbas@hotmail.com"
                        className="text-[#c86907] underline font-semibold"
                      >
                        fufaabbas@hotmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate("/")}
                  className="bg-[#4a644e] hover:bg-[#3a5040] text-white px-8 py-3 text-lg rounded-xl"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Voltar ao Site
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    window.location.href = "/#ebooks";
                  }}
                  className="border-[#c86907] text-[#c86907] hover:bg-[#c86907] hover:text-white px-8 py-3 text-lg rounded-xl"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Ver Mais Ebooks
                </Button>
              </div>

              {/* Motivational message */}
              <div className="mt-12 p-6 bg-gradient-to-r from-[#4a644e] to-[#3a5040] rounded-2xl text-white">
                <p className="text-lg font-medium italic">
                  "A transformação da experiência do paciente começa com o conhecimento certo.
                  Você acabou de dar um passo importante para elevar sua clínica."
                </p>
                <p className="mt-3 text-[#e8e0d5] font-semibold">— Fufa Abbas</p>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#2d3a2e] text-white py-6 px-4 text-center">
        <p className="text-[#e8e0d5] text-sm">
          © {new Date().getFullYear()} Fufa Abbas — Estrategista de Experiência do Cliente
        </p>
      </footer>
    </div>
  );
}
