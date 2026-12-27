import { useState } from "react";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { SIMULATOR_PRODUCTS, type SimulatorProduct } from "../data/simulator";

interface EmprendeSimulatorProps {
  onSimulateWhatsapp: (orderMessage: string) => void;
}

interface CartItem {
  product: SimulatorProduct;
  qty: number;
}

type PaymentMethod = "Transferencia" | "Efectivo";

export function EmprendeSimulator({ onSimulateWhatsapp }: EmprendeSimulatorProps) {
  const [cart, setCart] = useState<CartItem[]>([
    { product: SIMULATOR_PRODUCTS[0], qty: 1 },
  ]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Transferencia");

  const addProduct = (product: SimulatorProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const emptyCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);

  const handleSimulateOrder = () => {
    if (cart.length === 0) return;

    const lines = cart.map(
      (item) =>
        `• ${item.qty}x ${item.product.name} ($${(
          item.product.price * item.qty
        ).toLocaleString("es-CL")} CLP)`
    );

    const message = `Hola! Quiero hacer el siguiente pedido:\n${lines.join(
      "\n"
    )}\n\nMedio de pago: ${paymentMethod}\nTotal: $${total.toLocaleString("es-CL")} CLP`;

    onSimulateWhatsapp(message);
  };

  return (
    <section
      id="simulador"
      className="border-t border-[#c5d4e6] px-4 py-12 sm:px-5 sm:py-16 dark:border-[#2a4361]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <span className="inline-block rounded-full border border-[#c5d4e6] bg-[#f4f7fb] px-3 py-1 text-xs font-semibold text-sky-600 dark:border-[#2a4361] dark:bg-[#17283d] dark:text-sky-400">
            Demo interactiva · Plan Emprende (WSP)
          </span>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0f2238] sm:text-3xl dark:text-[#e8eef5]">
            Simulador de catálogo a WhatsApp
          </h2>
          <p className="mt-1.5 text-sm text-[#3b5573] dark:text-[#b8cbe0]">
            Prueba cómo tus clientes arman su pedido. El envío es una vista previa animada.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Izquierda: Tus productos (grilla 2x2) */}
          <div className="lg:col-span-7">
            <h3 className="mb-3 text-sm font-semibold text-[#0f2238] dark:text-[#e8eef5]">
              Tus productos
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SIMULATOR_PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-4 dark:border-[#2a4361] dark:bg-[#17283d]"
                >
                  <div>
                    <span className="text-[11px] font-medium text-sky-600 dark:text-sky-400">
                      {product.category}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-[#0f2238] dark:text-[#e8eef5]">
                      {product.name}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#3b5573] dark:text-[#b8cbe0]">
                      ${product.price.toLocaleString("es-CL")} CLP
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => addProduct(product)}
                    className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-sky-400 dark:hover:bg-[#1e334d]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Agregar al carrito
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Derecha: Tu carrito */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#c5d4e6] bg-[#f4f7fb] p-4 sm:p-5 dark:border-[#2a4361] dark:bg-[#17283d]">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#c5d4e6] pb-3 dark:border-[#2a4361]">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="h-4 w-4 text-blue-700 dark:text-sky-400" />
                    <h3 className="text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                      Tu carrito
                    </h3>
                  </div>

                  {cart.length > 0 && (
                    <button
                      type="button"
                      onClick={emptyCart}
                      className="cursor-pointer text-xs font-medium text-rose-600 transition hover:underline dark:text-rose-400"
                    >
                      Vaciar carrito
                    </button>
                  )}
                </div>

                {cart.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#3b5573] dark:text-[#b8cbe0]">
                    Tu carrito está vacío. Agrega productos desde la izquierda.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {cart.map((item) => (
                      <li
                        key={item.product.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#c5d4e6] bg-[#e8eef5] px-3 py-2.5 dark:border-[#2a4361] dark:bg-[#101c2b]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#0f2238] dark:text-[#e8eef5]">
                            {item.product.name}
                          </p>
                          <p className="text-[11px] text-[#3b5573] dark:text-[#b8cbe0]">
                            ${(item.product.price * item.qty).toLocaleString("es-CL")} CLP
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.product.id, -1)}
                            aria-label={`Disminuir ${item.product.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold text-[#0f2238] dark:text-[#e8eef5]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.product.id, 1)}
                            aria-label={`Aumentar ${item.product.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#c5d4e6] bg-[#f4f7fb] text-[#0f2238] transition hover:bg-[#dde6f0] dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.product.id)}
                            aria-label={`Eliminar ${item.product.name}`}
                            className="ml-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 space-y-4 border-t border-[#c5d4e6] pt-4 dark:border-[#2a4361]">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#3b5573] dark:text-[#b8cbe0]">
                    Medio de pago
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(["Transferencia", "Efectivo"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`cursor-pointer rounded-xl border py-2 text-xs font-semibold transition ${
                          paymentMethod === method
                            ? "border-blue-700 bg-sky-100 text-blue-700 dark:border-sky-400 dark:bg-sky-400/15 dark:text-sky-400"
                            : "border-[#c5d4e6] bg-[#e8eef5] text-[#3b5573] dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#b8cbe0]"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm font-bold text-[#0f2238] dark:text-[#e8eef5]">
                  <span>Total</span>
                  <span className="text-base text-blue-700 dark:text-sky-400">
                    ${total.toLocaleString("es-CL")} CLP
                  </span>
                </div>

                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={handleSimulateOrder}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-[#f8fafc] transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
                >
                  Cotizar y enviar por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
