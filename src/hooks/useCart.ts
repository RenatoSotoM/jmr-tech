import { useEffect, useMemo, useState } from "react";
import { getActiveSeason, getDiscountedPrice } from "../config/temporadas";
import {
  ALL_CATALOG_ITEMS,
  formatCLP,
  type CatalogItem,
} from "../data/catalog";

export type PaymentMethod = "Transferencia bancaria";

interface StoredCartEntry {
  id: string;
  qty: number;
}

export interface ResolvedCartItem {
  product: CatalogItem;
  qty: number;
  appliedUnitPrice: number;
  hasBulkDiscount: boolean;
  discountLabel?: string;
  lineTotal: number;
  lineSavings: number;
}

const CART_STORAGE_KEY = "jmr-cart";

function readInitialCart(): StoredCartEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is StoredCartEntry =>
        typeof entry?.id === "string" &&
        typeof entry?.qty === "number" &&
        entry.qty > 0
    );
  } catch {
    return [];
  }
}

export function useCart() {
  const [entries, setEntries] = useState<StoredCartEntry[]>(readInitialCart);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    "Transferencia bancaria"
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const activeSeason = getActiveSeason();
  const discountPercent = activeSeason ? activeSeason.descuento : 0;

  const items: ResolvedCartItem[] = useMemo(() => {
    const result: ResolvedCartItem[] = [];
    for (const entry of entries) {
      const product = ALL_CATALOG_ITEMS.find((p) => p.id === entry.id);
      if (!product) continue;

      const regularTotal = product.unitPrice * entry.qty;
      const seasonUnitPrice = getDiscountedPrice(
        product.unitPrice,
        discountPercent
      );
      const seasonTotal =
        discountPercent > 0 ? seasonUnitPrice * entry.qty : regularTotal;

      const hasBulkRule =
        typeof product.bulkMinQty === "number" &&
        entry.qty >= product.bulkMinQty &&
        (typeof product.bulkTotalForMinQty === "number" ||
          typeof product.bulkPrice === "number");

      let bulkTotal = regularTotal;
      if (hasBulkRule && typeof product.bulkTotalForMinQty === "number") {
        bulkTotal = Math.round(
          (product.bulkTotalForMinQty / product.bulkMinQty!) * entry.qty
        );
      } else if (hasBulkRule && typeof product.bulkPrice === "number") {
        bulkTotal = product.bulkPrice * entry.qty;
      }

      // Se aplica el mejor descuento vigente (sin acumular temporada + pack)
      const useSeason = discountPercent > 0 && seasonTotal <= bulkTotal;
      const useBulk = !useSeason && hasBulkRule && bulkTotal < regularTotal;

      const lineTotal = useSeason
        ? seasonTotal
        : useBulk
          ? bulkTotal
          : regularTotal;
      const appliedUnitPrice = useSeason
        ? seasonUnitPrice
        : Math.round(lineTotal / entry.qty);

      const discountLabel =
        useSeason && activeSeason
          ? `-${discountPercent}% ${activeSeason.nombre}`
          : useBulk
            ? `Dcto ${product.bulkMinQty}+ aplicado`
            : undefined;

      const referenceUnitPrice = product.compareAtPrice ?? product.unitPrice;
      const lineSavings = Math.max(
        referenceUnitPrice * entry.qty - lineTotal,
        0
      );

      result.push({
        product,
        qty: entry.qty,
        appliedUnitPrice,
        hasBulkDiscount: useBulk,
        discountLabel,
        lineTotal,
        lineSavings,
      });
    }
    return result;
  }, [entries, activeSeason, discountPercent]);

  const totalQty = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const totalAmount = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotal, 0),
    [items]
  );

  const totalSavings = useMemo(
    () => items.reduce((sum, item) => sum + item.lineSavings, 0),
    [items]
  );

  const addItem = (id: string, quantity = 1) => {
    if (quantity <= 0) return;
    setEntries((prev) => {
      const existing = prev.find((e) => e.id === id);
      if (existing) {
        return prev.map((e) =>
          e.id === id ? { ...e, qty: e.qty + quantity } : e
        );
      }
      return [...prev, { id, qty: quantity }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((e) => (e.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const removeItem = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const clearCart = () => setEntries([]);

  const buildOrderMessage = () => {
    const lines = items.map((item) => {
      const discountTag = item.discountLabel
        ? ` (c/u ${formatCLP(item.appliedUnitPrice)} · ${item.discountLabel})`
        : "";
      return `• ${item.qty}x ${item.product.name}${discountTag}: ${formatCLP(
        item.lineTotal
      )}`;
    });

    const parts = [
      "Hola JMR Tech, quiero realizar el siguiente pedido:",
      "",
      ...lines,
    ];

    if (totalSavings > 0) {
      const seasonTag = activeSeason
        ? ` (${activeSeason.nombre} -${discountPercent}%)`
        : "";
      parts.push("", `Ahorro aplicado${seasonTag}: -${formatCLP(totalSavings)}`);
    }

    parts.push(
      `Total a pagar: ${formatCLP(totalAmount)}`,
      `Medio de pago: ${paymentMethod}`
    );

    return parts.join("\n");
  };

  return {
    items,
    totalQty,
    totalAmount,
    totalSavings,
    paymentMethod,
    setPaymentMethod,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    buildOrderMessage,
  };
}
