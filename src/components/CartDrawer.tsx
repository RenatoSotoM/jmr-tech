import { MessageCircle, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { buildWhatsappLink, formatCLP } from "../data/catalog";
import type { ResolvedCartItem } from "../hooks/useCart";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerms: () => void;
  items: ResolvedCartItem[];
  totalAmount: number;
  totalSavings: number;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  buildOrderMessage: () => string;
}

export function CartDrawer({
  isOpen,
  onClose,
  onOpenTerms,
  items,
  totalAmount,
  totalSavings,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  buildOrderMessage,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const handleSendWhatsapp = () => {
    if (items.length === 0) return;
    const message = buildOrderMessage();
    window.open(buildWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l shadow-2xl"
        style={{
          backgroundColor: "var(--bg-base)",
          borderColor: "var(--border-subtle)",
          color: "var(--text-primary)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" style={{ color: "var(--accent)" }} />
            <h2 className="text-base font-bold">Tu Carrito</h2>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="cursor-pointer text-xs font-semibold text-rose-500 hover:underline"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="cursor-pointer rounded-lg p-1.5 transition hover:opacity-75"
              style={{ color: "var(--text-secondary)" }}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Lista de productos */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingCart
                className="mb-3 h-10 w-10 opacity-30"
                style={{ color: "var(--text-secondary)" }}
              />
              <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                Tu carrito está vacío.
              </p>
              <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                Puedes mezclar sitios web, el generador de cotizaciones y llaveros
                NFC en un mismo pedido.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="rounded-2xl border p-3.5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug">
                      {item.product.name}
                    </p>
                    <p
                      className="mt-0.5 text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {formatCLP(item.appliedUnitPrice)} c/u
                      {item.discountLabel && (
                        <span
                          className="ml-1.5 font-bold"
                          style={{ color: "var(--accent)" }}
                        >
                          · {item.discountLabel}
                        </span>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.product.id)}
                    aria-label={`Eliminar ${item.product.name}`}
                    className="cursor-pointer rounded-lg p-1 text-rose-500 transition hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div
                    className="flex items-center rounded-lg border"
                    style={{
                      backgroundColor: "var(--bg-base)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.product.id, -1)}
                      aria-label="Restar 1"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-7 text-center text-xs font-bold">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.product.id, 1)}
                      aria-label="Sumar 1"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <span
                    className="text-sm font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    {formatCLP(item.lineTotal)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer del carrito */}
        {items.length > 0 && (
          <div
            className="space-y-4 border-t p-5"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div
              className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
              style={{
                backgroundColor: "var(--bg-base)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <span>Medio de pago</span>
              <span className="font-bold" style={{ color: "var(--text-primary)" }}>
                Transferencia bancaria
              </span>
            </div>

            {totalSavings > 0 && (
              <div
                className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--accent)",
                }}
              >
                <span>Ahorro aplicado</span>
                <span>-{formatCLP(totalSavings)}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-base font-extrabold">
              <span>Total</span>
              <span style={{ color: "var(--accent)" }}>
                {formatCLP(totalAmount)}
              </span>
            </div>

            <p
              className="text-[11px] leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Al confirmar tu pedido aceptas los{" "}
              <button
                type="button"
                onClick={onOpenTerms}
                className="cursor-pointer font-semibold underline underline-offset-2 transition hover:opacity-80"
                style={{ color: "var(--accent)" }}
              >
                Términos y Condiciones
              </button>{" "}
              (abono 50% para iniciar y 50% antes de la entrega).
            </p>

            <button
              type="button"
              onClick={handleSendWhatsapp}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Enviar pedido por WhatsApp
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
