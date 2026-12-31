import { useState } from "react";
import { Check, ShoppingCart, Sparkles } from "lucide-react";
import { getActiveSeason, getDiscountedPrice } from "../config/temporadas";
import { formatCLP, WEB_PLANS, WEB_STEPS } from "../data/catalog";
import { ScrollReveal } from "./ScrollReveal";

interface WebAreaViewProps {
  onAddToCart: (id: string) => void;
}

export function WebAreaView({ onAddToCart }: WebAreaViewProps) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const activeSeason = getActiveSeason();
  const discountPercent = activeSeason ? activeSeason.descuento : 0;

  const handleAdd = (id: string) => {
    onAddToCart(id);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-12">
      <div className="mb-8 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-block rounded-full px-3 py-1 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-elevated)",
              color: "var(--accent)",
            }}
          >
            Sitios Web
          </span>
          {activeSeason && (
            <span
              className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--accent)",
                color: "var(--accent)",
              }}
            >
              <Sparkles className="h-3 w-3" />
              {activeSeason.nombre} · -{activeSeason.descuento}% OFF
            </span>
          )}
        </div>
        <h1
          className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl"
          style={{ color: "var(--text-primary)" }}
        >
          Vende sin pagar comisiones
        </h1>
        <p
          className="mt-1.5 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          Tu página propia, rápida en celular y lista para recibir pedidos directo a tu
          WhatsApp.
        </p>
        <p
          className="mt-2 text-xs font-medium"
          style={{ color: "var(--accent)" }}
        >
          Nota sobre dominio .cl: dura 1 año incluido, queda registrado a tu nombre y
          los próximos años los renuevas y pagas tú directamente.
        </p>
      </div>

      {/* 3 pasos cortos */}
      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {WEB_STEPS.map((item) => (
          <div
            key={item.step}
            className="flex items-center gap-3 rounded-2xl border p-4"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              {item.step}
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {item.text}
            </span>
          </div>
        ))}
      </div>

      {/* 4 planes */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WEB_PLANS.map((plan, index) => {
          const isAdded = addedId === plan.id;
          return (
            <ScrollReveal key={plan.id} delayMs={index * 75}>
              <article
                className="flex h-full flex-col justify-between rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
              <div>
                {plan.badge && (
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      color: "var(--accent)",
                    }}
                  >
                    {plan.badge}
                  </span>
                )}
                <h2
                  className="mt-2.5 text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {plan.name}
                </h2>
                <p
                  className="mt-1.5 text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {plan.description}
                </p>

                <div className="mt-4 space-y-1">
                  {discountPercent > 0 && (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className="line-through opacity-60"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {formatCLP(plan.unitPrice)}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          color: "var(--accent)",
                        }}
                      >
                        -{discountPercent}% {activeSeason?.nombre}
                      </span>
                    </div>
                  )}
                  <p
                    className="text-2xl font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    {formatCLP(
                      getDiscountedPrice(plan.unitPrice, discountPercent)
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(plan.id)}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:text-sm"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                }}
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    ¡Agregado!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Agregar al carrito
                  </>
                )}
              </button>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
