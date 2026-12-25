import { useState } from 'react';
import { Printer, RotateCcw, CheckCircle2, Clock } from 'lucide-react';

const PLAN_PRESETS = [
  { name: 'Landing Simple', price: 80000, desc: 'Página informativa de una sola vista, adaptable a celular y PC, con botones directos a WhatsApp e Instagram.' },
  { name: 'Plan Emprende (WSP)', price: 100000, desc: 'Catálogo web con carrito y pedido directo a WhatsApp, sin comisiones ni mensualidades.' },
  { name: 'Plan Negocio (.cl)', price: 120000, desc: 'Todo lo del Plan Emprende más configuración de dominio .cl a tu nombre (primer año) y soporte inicial.' },
  { name: 'Plan Sistema Completo', price: 180000, desc: 'Desarrollo web a medida con dominio .cl, cuentas de usuario, base de datos o panel de gestión según alcance.' },
];

type PaymentStatus = 'Pendiente de pago' | 'Pagado';
type DocType = 'Cotización' | 'Comprobante de Pago';
type PaymentMethod = 'Transferencia' | 'Efectivo';

function formatClientContact(value: string) {
  if (/[a-zA-Z@]/.test(value)) return value;

  const digits = value.replace(/\D/g, '');

  if (digits.startsWith('569') && digits.length === 11) {
    return `+56 9 ${digits.slice(3, 7)} ${digits.slice(7)}`;
  }

  if (digits.startsWith('9') && digits.length === 9) {
    return `+56 9 ${digits.slice(1, 5)} ${digits.slice(5)}`;
  }

  return value;
}

export function ReceiptGenerator() {
  const today = new Date().toISOString().split('T')[0];

  const [docType, setDocType] = useState<DocType>('Cotización');
  const [folio, setFolio] = useState('JMR-2026-001');
  const [date, setDate] = useState(today);
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(PLAN_PRESETS[1].name);
  const [description, setDescription] = useState(PLAN_PRESETS[1].desc);
  const [totalAmount, setTotalAmount] = useState(PLAN_PRESETS[1].price);
  const [paidAmount, setPaidAmount] = useState(0);
  const [status, setStatus] = useState<PaymentStatus>('Pendiente de pago');
  const [method, setMethod] = useState<PaymentMethod>('Transferencia');
  const [notes, setNotes] = useState('');

  const handleDocTypeChange = (next: DocType) => {
    setDocType(next);
    if (next === 'Cotización') {
      setStatus('Pendiente de pago');
      setPaidAmount(0);
    } else {
      setStatus('Pagado');
      setPaidAmount(totalAmount);
    }
  };

  const handlePlanChange = (planName: string) => {
    setSelectedPlan(planName);
    const preset = PLAN_PRESETS.find((p) => p.name === planName);
    if (preset) {
      setTotalAmount(preset.price);
      setDescription(preset.desc);
      setPaidAmount(status === 'Pagado' ? preset.price : 0);
    }
  };

  const handleStatusChange = (newStatus: PaymentStatus) => {
    setStatus(newStatus);
    setPaidAmount(newStatus === 'Pagado' ? totalAmount : 0);
  };

  const handleReset = () => {
    const nextNum = parseInt(folio.split('-').pop() || '1', 10) + 1;
    setFolio(`JMR-2026-${String(nextNum).padStart(3, '0')}`);
    setClientName('');
    setClientContact('');
    setNotes('');
    setDate(today);
  };

  const balance = Math.max(0, totalAmount - paidAmount);
  const formatCLP = (val: number) => `$${val.toLocaleString('es-CL')} CLP`;
  const isQuote = docType === 'Cotización';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 print:bg-white print:p-0 print:text-slate-900">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 print:block">
        {/* PANEL DE EDICIÓN (oculto al imprimir/exportar PDF) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Datos del Documento</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-cyan-400 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Siguiente folio
            </button>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Tipo de documento</label>
            <select
              value={docType}
              onChange={(e) => handleDocTypeChange(e.target.value as DocType)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
            >
              <option value="Cotización">Cotización (sin pago aún)</option>
              <option value="Comprobante de Pago">Comprobante de Pago</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Folio / ID</label>
              <input
                type="text"
                value={folio}
                onChange={(e) => setFolio(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Fecha</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none [color-scheme:dark]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Cliente / Negocio</label>
            <input
              type="text"
              placeholder="Ej: Basti's Burger"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">
              Contacto del cliente (WSP / Email)
            </label>
            <input
              type="text"
              placeholder="Ej: +56 9 1234 5678"
              value={clientContact}
              onChange={(e) => setClientContact(formatClientContact(e.target.value))}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Plan / Servicio</label>
            <select
              value={selectedPlan}
              onChange={(e) => handlePlanChange(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
            >
              {PLAN_PRESETS.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name} ({formatCLP(p.price)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Descripción</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Estado</label>
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value as PaymentStatus)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
              >
                <option value="Pendiente de pago">Pendiente de pago</option>
                <option value="Pagado">Pagado</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Medio de pago</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
              >
                <option value="Transferencia">Transferencia</option>
                <option value="Efectivo">Efectivo</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Valor total (CLP)</label>
              <input
                type="number"
                value={totalAmount}
                onChange={(e) => setTotalAmount(Number(e.target.value) || 0)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Monto pagado (CLP)</label>
              <input
                type="number"
                value={paidAmount}
                onChange={(e) => setPaidAmount(Number(e.target.value) || 0)}
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Notas (opcional)</label>
            <input
              type="text"
              placeholder="Ej: Incluye carga inicial de 15 productos"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-2.5 text-sm transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Descargar / Imprimir PDF
          </button>
        </div>

        {/* VISTA PREVIA DEL DOCUMENTO */}
        <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-8 shadow-xl print:shadow-none print:rounded-none print:p-6">
          <div className="flex items-start justify-between border-b border-slate-200 pb-6">
            <div className="flex items-center gap-3">
              <img
                src="/Logo.jpg"
                alt="JMR Tech"
                className="h-12 w-12 rounded-full object-cover border border-slate-200"
              />
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                  JMR <span className="text-cyan-600">Tech</span>
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Talagante / Calera de Tango, Chile
                </p>
                <p className="text-xs text-slate-500">
                  jmrtech.cl@gmail.com · +56 9 3741 9552
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider">
                {docType}
              </span>
              <p className="text-sm font-bold text-slate-900 mt-2">N° {folio}</p>
              <p className="text-xs text-slate-500">Fecha: {date}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-6 border-b border-slate-100 text-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase text-slate-400">Cliente</p>
              <p className="font-bold text-slate-900 mt-0.5">
                {clientName || 'Nombre del cliente / negocio'}
              </p>
              {clientContact && (
                <p className="text-xs text-slate-600 mt-0.5">{clientContact}</p>
              )}
            </div>
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase text-slate-400">Estado</p>
              <p
                className={`inline-flex items-center gap-1 font-bold mt-0.5 ${
                  status === 'Pendiente de pago' ? 'text-amber-600' : 'text-emerald-700'
                }`}
              >
                {status === 'Pendiente de pago' ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
                {status}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {method === 'Transferencia' ? 'Transferencia bancaria' : 'Efectivo'}
              </p>
            </div>
          </div>

          <div className="py-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-[11px] uppercase text-slate-400">
                  <th className="pb-2">Concepto</th>
                  <th className="pb-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="py-4 pr-4">
                    <p className="font-bold text-slate-900">{selectedPlan}</p>
                    <p className="text-xs text-slate-600 mt-1">{description}</p>
                  </td>
                  <td className="py-4 text-right font-bold text-slate-900 whitespace-nowrap align-top">
                    {formatCLP(totalAmount)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="ml-auto max-w-xs space-y-2 text-sm border-t border-slate-200 pt-4">
            <div className="flex justify-between text-slate-600">
              <span>Valor total</span>
              <span>{formatCLP(totalAmount)}</span>
            </div>
            <div className="flex justify-between font-bold text-emerald-700">
              <span>Monto pagado</span>
              <span>{formatCLP(paidAmount)}</span>
            </div>
            <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-2">
              <span>Saldo pendiente</span>
              <span>{formatCLP(balance)}</span>
            </div>
          </div>

          {notes && (
            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Nota: </span>
              {notes}
            </div>
          )}

          <div className="mt-10 pt-4 border-t border-slate-200 text-center">
            <p className="text-[11px] text-slate-500">
              {isQuote
                ? 'Cotización referencial válida por 15 días. No constituye boleta ni documento tributario electrónico (SII).'
                : 'Documento interno de respaldo por servicios prestados. No constituye boleta ni documento tributario electrónico (SII).'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
