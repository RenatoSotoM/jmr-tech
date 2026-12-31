import { formatCLP } from "../data/catalog";

export type QuoteTemplateId =
  | "clasica"
  | "minimalista"
  | "tecnicos"
  | "industrial"
  | "eventos";

interface QuoteTemplatePreviewProps {
  templateId: QuoteTemplateId;
  includeIva: boolean;
  quoteNumber: number;
}

const SHEET_FRAME_CLASS =
  "flex min-h-[500px] w-full flex-col justify-between overflow-hidden rounded-xl shadow-sm sm:min-h-[530px]";

export function QuoteTemplatePreview({
  templateId,
  includeIva,
  quoteNumber,
}: QuoteTemplatePreviewProps) {
  const folio = String(quoteNumber).padStart(4, "0");

  const calc = (neto: number) => {
    const iva = includeIva ? Math.round(neto * 0.19) : 0;
    return { neto, iva, total: neto + iva };
  };

  if (templateId === "clasica") {
    const { neto, iva, total } = calc(185000);
    return (
      <div
        className={`${SHEET_FRAME_CLASS} border border-slate-300 bg-white text-slate-900`}
      >
        <div>
          {/* Cabecera azul marino */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1e3a8a] px-5 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/15 text-xs font-extrabold">
                TU
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">
                  Consultora Norte SpA
                </p>
                <p className="text-[10px] text-blue-100">
                  Servicios Empresariales
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-extrabold tracking-wide">
                COTIZACIÓN N° {folio}
              </p>
              <p className="text-[10px] text-blue-100">
                Fecha: 30/12/2026 · Validez: 15 días
              </p>
            </div>
          </div>

          <div className="space-y-4 p-5 text-[11px]">
            {/* Grilla 2 columnas */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="font-bold text-[#1e3a8a]">Datos Empresa</p>
                <p className="mt-1 text-slate-600">RUT: 76.543.210-K</p>
                <p className="text-slate-600">Giro: Asesoría y Gestión</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="font-bold text-[#1e3a8a]">Datos Cliente</p>
                <p className="mt-1 text-slate-600">Comercial Andes Ltda.</p>
                <p className="text-slate-600">Atención: Rodrigo Méndez</p>
              </div>
            </div>

            {/* Tabla limpia */}
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#1e3a8a]/30 text-[10px] font-bold uppercase text-slate-500">
                  <th className="py-1.5">Descripción</th>
                  <th className="py-1.5 text-center">Cant.</th>
                  <th className="py-1.5 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2.5 font-medium">
                    Asesoría mensual corporativa
                  </td>
                  <td className="py-2.5 text-center">1</td>
                  <td className="py-2.5 text-right font-semibold">
                    {formatCLP(120000)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 font-medium">Auditoría operativa</td>
                  <td className="py-2.5 text-center">1</td>
                  <td className="py-2.5 text-right font-semibold">
                    {formatCLP(65000)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Resumen derecha */}
            <div className="flex justify-end">
              <div className="w-52 space-y-1 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatCLP(neto)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>IVA (19%)</span>
                  <span>{formatCLP(iva)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-300 pt-1 text-xs font-extrabold text-[#1e3a8a]">
                  <span>Total</span>
                  <span>{formatCLP(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Franja bancaria */}
        <div className="mx-5 mb-5 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-2 text-[10px] text-slate-700">
          <strong>Datos Bancarios para Transferencia:</strong> Banco Estado ·
          Cuenta Vista 12345678 · pagos@consultoranorte.cl
        </div>
      </div>
    );
  }

  if (templateId === "minimalista") {
    const { total } = calc(85000);
    return (
      <div
        className={`${SHEET_FRAME_CLASS} border border-stone-200 bg-white p-6 text-[#18181b]`}
      >
        <div>
          <div className="flex items-baseline justify-between border-b-2 border-[#18181b] pb-3">
            <div>
              <p className="text-xl font-extrabold tracking-tight">
                Estudio Aura
              </p>
              <p className="text-[11px] text-stone-500">Para Camila Soto</p>
            </div>
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold">
              N° {folio}
            </span>
          </div>

          <div className="divide-y divide-stone-200 py-4 text-xs">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-semibold">Diseño de identidad visual</p>
                <p className="text-[10px] text-stone-500">
                  Logo + paleta + tipografía
                </p>
              </div>
              <span className="font-semibold">{formatCLP(55000)}</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-semibold">Adaptación para Instagram</p>
                <p className="text-[10px] text-stone-500">
                  5 plantillas editables
                </p>
              </div>
              <span className="font-semibold">{formatCLP(30000)}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between border-t border-stone-300 pt-4">
            <span className="text-xs font-medium text-stone-500">
              {includeIva ? "Total (IVA incluido)" : "Total final"}
            </span>
            <span className="text-3xl font-extrabold tracking-tight">
              {formatCLP(total)}
            </span>
          </div>

          <p className="mt-4 text-[10px] font-medium text-stone-500">
            Validez: 7 días · Respuesta rápida por WhatsApp · Documento único N°{" "}
            {folio}
          </p>
        </div>
      </div>
    );
  }

  if (templateId === "tecnicos") {
    const { neto, iva, total } = calc(95000);
    return (
      <div
        className={`${SHEET_FRAME_CLASS} border border-slate-300 bg-white text-slate-900`}
      >
        <div>
          {/* Cabecera grafito + franja ámbar */}
          <div className="border-b-4 border-[#d97706] bg-[#334155] px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold">Clima &amp; Servicio Técnico</p>
                <p className="text-[10px] text-slate-300">
                  Orden de Presupuesto #ST-{folio}
                </p>
              </div>
              <span className="rounded bg-[#d97706] px-2.5 py-0.5 text-[10px] font-bold text-white">
                Servicio Técnico
              </span>
            </div>
          </div>

          <div className="space-y-4 p-5 text-[11px]">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-slate-800">
              <p className="font-bold text-[#b45309]">
                Diagnóstico / Observaciones técnicas
              </p>
              <p className="mt-1 text-[10px]">
                Limpieza de evaporador, revisión de fuga y recarga de gas
                refrigerante.
              </p>
            </div>

            <div>
              <p className="mb-1.5 font-bold text-[#334155]">1) Mano de Obra</p>
              <div className="flex justify-between rounded border border-slate-200 px-3 py-2">
                <span>Mantención preventiva + calibración</span>
                <span className="font-semibold">{formatCLP(55000)}</span>
              </div>
            </div>

            <div>
              <p className="mb-1.5 font-bold text-[#334155]">
                2) Repuestos / Materiales
              </p>
              <div className="flex justify-between rounded border border-slate-200 px-3 py-2">
                <span>Kit filtros + carga refrigerante</span>
                <span className="font-semibold">{formatCLP(40000)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-5 mb-5 flex items-center justify-between border-t border-slate-200 pt-3">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-800">
            Garantía de 90 días
          </span>
          <div className="text-right">
            <p className="text-[10px] text-slate-500">
              Neto {formatCLP(neto)}{" "}
              {includeIva ? `+ IVA ${formatCLP(iva)}` : ""}
            </p>
            <p className="text-base font-extrabold text-[#334155]">
              Total: {formatCLP(total)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === "industrial") {
    const { neto, iva, total } = calc(480000);
    return (
      <div
        className={`${SHEET_FRAME_CLASS} border border-slate-400 bg-white p-5 text-slate-900`}
      >
        <div>
          <div className="flex items-start justify-between gap-2 border-l-4 border-slate-800 pl-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                Maestranza &amp; Estructuras del Sur
              </p>
              <p className="text-[10px] text-slate-500">
                Presupuesto Técnico / Licitación N° IND-{folio}
              </p>
            </div>
            <span className="border border-slate-300 bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
              Folio {folio}
            </span>
          </div>

          {/* 4 casillas de metadatos */}
          <div className="mt-4 grid grid-cols-2 gap-1.5 text-[10px] sm:grid-cols-4">
            {[
              { k: "N° Orden de Compra", v: "Por emitir" },
              { k: "Plazo ejecución", v: "10 días hábiles" },
              { k: "Condición pago", v: "50% / 50%" },
              { k: "Lugar entrega", v: "Obra Talagante" },
            ].map((meta) => (
              <div
                key={meta.k}
                className="border border-slate-300 bg-slate-50 p-2"
              >
                <p className="font-bold text-slate-500">{meta.k}</p>
                <p className="font-semibold text-slate-800">{meta.v}</p>
              </div>
            ))}
          </div>

          {/* Planilla con bordes completos */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse border border-slate-300 text-[10px]">
              <thead>
                <tr className="bg-slate-100 font-bold text-slate-700">
                  <th className="border border-slate-300 px-1.5 py-1.5">Ítem</th>
                  <th className="border border-slate-300 px-1.5 py-1.5 text-left">
                    Descripción Técnica
                  </th>
                  <th className="border border-slate-300 px-1.5 py-1.5">
                    Cant.
                  </th>
                  <th className="border border-slate-300 px-1.5 py-1.5">
                    Unid.
                  </th>
                  <th className="border border-slate-300 px-1.5 py-1.5 text-right">
                    V. Unit.
                  </th>
                  <th className="border border-slate-300 px-1.5 py-1.5 text-right">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 px-1.5 py-2 text-center">
                    1
                  </td>
                  <td className="border border-slate-300 px-1.5 py-2">
                    Reja perfil 40x40 + anticorrosivo
                  </td>
                  <td className="border border-slate-300 px-1.5 py-2 text-center">
                    12
                  </td>
                  <td className="border border-slate-300 px-1.5 py-2 text-center">
                    m²
                  </td>
                  <td className="border border-slate-300 px-1.5 py-2 text-right">
                    {formatCLP(40000)}
                  </td>
                  <td className="border border-slate-300 px-1.5 py-2 text-right font-semibold">
                    {formatCLP(480000)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex justify-end text-xs">
            <p className="font-extrabold">
              Total{" "}
              {includeIva
                ? `(Neto ${formatCLP(neto)} + IVA ${formatCLP(iva)})`
                : ""}
              : {formatCLP(total)}
            </p>
          </div>
        </div>

        {/* Dos líneas de firma */}
        <div className="mt-6 grid grid-cols-2 gap-6 text-center text-[10px] text-slate-600">
          <div className="border-t border-slate-400 pt-1.5">Emitido por</div>
          <div className="border-t border-slate-400 pt-1.5">
            Aprobado por Cliente
          </div>
        </div>
      </div>
    );
  }

  // Eventos / Banquetería / Packs
  const { total } = calc(240000);
  const abono = Math.round(total * 0.5);
  const saldo = total - abono;

  return (
    <div
      className={`${SHEET_FRAME_CLASS} border border-[#e6dccf] bg-[#faf7f2] p-5 text-[#292524]`}
    >
      <div>
        <div className="border-b border-[#e6dccf] pb-3 text-center">
          <p className="font-serif text-lg font-bold text-[#7c5c43]">
            Sabores &amp; Eventos
          </p>
          <p className="text-[10px] uppercase tracking-widest text-[#7c5c43]/80">
            Propuesta N° {folio} · Banquetería y Packs
          </p>
        </div>

        <div className="mt-3 rounded-lg border border-[#e6dccf] bg-white px-3 py-2 text-center text-[10px] font-medium text-[#57534e]">
          Fecha del evento: 18/01/2027 · 40 invitados · Parcela Los Aromos
        </div>

        <div className="mt-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between rounded-lg border border-[#e6dccf] bg-white px-3.5 py-2.5">
            <div>
              <p className="font-serif font-bold text-[#292524]">
                Pack Principal
              </p>
              <p className="text-[10px] text-[#57534e]">
                Cóctel salado + plato de fondo + garzones
              </p>
            </div>
            <span className="font-bold text-[#7c5c43]">{formatCLP(195000)}</span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-[#e6dccf] bg-white px-3.5 py-2.5">
            <div>
              <p className="font-serif font-bold text-[#292524]">
                Extras incluidos
              </p>
              <p className="text-[10px] text-[#57534e]">
                Estación de café + mesa dulce
              </p>
            </div>
            <span className="font-bold text-[#7c5c43]">{formatCLP(45000)}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 rounded-lg border border-[#e6dccf] bg-white p-3.5 text-[11px]">
        <div className="flex justify-between font-extrabold text-[#292524]">
          <span>Total {includeIva ? "(IVA inc.)" : ""}</span>
          <span className="text-[#7c5c43]">{formatCLP(total)}</span>
        </div>
        <div className="flex justify-between text-[#57534e]">
          <span>Abono reserva (50%)</span>
          <span>{formatCLP(abono)}</span>
        </div>
        <div className="flex justify-between text-[#57534e]">
          <span>Saldo contra entrega</span>
          <span>{formatCLP(saldo)}</span>
        </div>
      </div>
    </div>
  );
}
