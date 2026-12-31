import { useState, useEffect } from 'react';
import {
  Printer,
  RotateCcw,
  CheckCircle2,
  Clock,
  Save,
  Download,
  Trash2,
  Lock,
  Search,
  AlertTriangle,
  X,
  FileText,
} from 'lucide-react';
import JSZip from 'jszip';
import { jsPDF } from 'jspdf';
import {
  getActiveSeason,
  getDiscountedPrice,
  getSeasonDefaultNote,
} from '../config/temporadas';
import { PLANS } from '../data/plans';

type PaymentStatus = 'Pendiente de pago' | 'Pagado';
type DocType = 'Cotización' | 'Comprobante de Pago';
type PaymentMethod = 'Transferencia' | 'Efectivo';

interface ReceiptRecord {
  docType: DocType;
  folio: string;
  date: string;
  clientName: string;
  clientContact: string;
  selectedPlan: string;
  description: string;
  totalAmount: number;
  paidAmount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  notes: string;
  updatedAt: string;
}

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

function formatCLP(val: number) {
  return `$${Number(val || 0).toLocaleString('es-CL')} CLP`;
}

function getNextFolio(records: ReceiptRecord[], currentFolio: string) {
  const year = new Date().getFullYear();
  let maxNum = 0;

  const parseNum = (f: string) => {
    const n = parseInt(f.split('-').pop() || '0', 10);
    return Number.isNaN(n) ? 0 : n;
  };

  for (const r of records) {
    maxNum = Math.max(maxNum, parseNum(r.folio));
  }
  if (records.length === 0) {
    maxNum = Math.max(maxNum, parseNum(currentFolio));
  }

  return `JMR-${year}-${String(maxNum + 1).padStart(3, '0')}`;
}

const getTodayIso = () => new Date().toISOString().split('T')[0];

export function ReceiptGenerator() {
  const activeSeason = getActiveSeason();
  const descuento = activeSeason ? activeSeason.descuento : 0;

  const applySeasonDiscount = (basePrice: number) =>
    getDiscountedPrice(basePrice, descuento);

  const getDefaultNote = () => getSeasonDefaultNote(activeSeason);

  // Estado del formulario
  const [docType, setDocType] = useState<DocType>('Cotización');
  const [folio, setFolio] = useState('JMR-2026-001');
  const [date, setDate] = useState(getTodayIso);
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(PLANS[1].name);
  const [description, setDescription] = useState(PLANS[1].receiptDescription);
  const [totalAmount, setTotalAmount] = useState(applySeasonDiscount(PLANS[1].basePrice));
  const [paidAmount, setPaidAmount] = useState(0);
  const [status, setStatus] = useState<PaymentStatus>('Pendiente de pago');
  const [method, setMethod] = useState<PaymentMethod>('Transferencia');
  const [notes, setNotes] = useState(getDefaultNote());

  // Estado de autenticación e historial en la nube (Vercel + Upstash Redis)
  const [adminPassword, setAdminPassword] = useState(() => sessionStorage.getItem('jmr_admin_pw') || '');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [records, setRecords] = useState<ReceiptRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(() =>
    Boolean(sessionStorage.getItem('jmr_admin_pw'))
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Modal de sobrescritura
  const [conflictRecord, setConflictRecord] = useState<ReceiptRecord | null>(null);
  const [pendingRecord, setPendingRecord] = useState<ReceiptRecord | null>(null);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);

  const showToast = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  };

  const fetchRecords = async (pw: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/receipts', {
        headers: { 'x-admin-password': pw },
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setIsUnlocked(false);
        showToast('err', err.error || 'No se pudo conectar con el historial.');
        return;
      }
      const data: ReceiptRecord[] = await res.json();
      setRecords(data);
      setIsUnlocked(true);
      sessionStorage.setItem('jmr_admin_pw', pw);
      showToast('ok', `Historial sincronizado (${data.length} registros).`);
    } catch {
      showToast('err', 'Error de red al conectar con /api/receipts.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initialPw = sessionStorage.getItem('jmr_admin_pw') || '';
    if (!initialPw) return;

    let active = true;
    const loadInitial = async () => {
      try {
        const res = await fetch('/api/receipts', {
          headers: { 'x-admin-password': initialPw },
        });
        if (!active) return;
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          setIsUnlocked(false);
          showToast('err', err.error || 'No se pudo conectar con el historial.');
          return;
        }
        const data: ReceiptRecord[] = await res.json();
        if (!active) return;
        setRecords(data);
        setIsUnlocked(true);
        showToast('ok', `Historial sincronizado (${data.length} registros).`);
      } catch {
        if (active) showToast('err', 'Error de red al conectar con /api/receipts.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadInitial();
    return () => {
      active = false;
    };
  }, []);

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
    const preset = PLANS.find((p) => p.name === planName);
    if (preset) {
      const finalPrice = applySeasonDiscount(preset.basePrice);
      setTotalAmount(finalPrice);
      setDescription(preset.receiptDescription);
      setPaidAmount(status === 'Pagado' ? finalPrice : 0);
    }
  };

  const handleStatusChange = (newStatus: PaymentStatus) => {
    setStatus(newStatus);
    setPaidAmount(newStatus === 'Pagado' ? totalAmount : 0);
  };

  const handleReset = () => {
    setFolio(getNextFolio(records, folio));
    setClientName('');
    setClientContact('');
    setNotes(getDefaultNote());
    setDate(getTodayIso());
    setDocType('Cotización');
    setStatus('Pendiente de pago');
    setPaidAmount(0);
  };

  const buildCurrentRecord = (): ReceiptRecord => ({
    docType,
    folio: folio.trim(),
    date,
    clientName: clientName.trim() || 'Sin nombre',
    clientContact: clientContact.trim(),
    selectedPlan,
    description,
    totalAmount,
    paidAmount,
    status,
    method,
    notes: notes.trim(),
    updatedAt: new Date().toISOString(),
  });

  const executeSave = async (record: ReceiptRecord, overwrite: boolean) => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/receipts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ record, overwrite }),
      });

      if (res.status === 409) {
        const data = await res.json();
        setConflictRecord(data.existing);
        setPendingRecord(record);
        setConfirmOverwrite(false);
        return;
      }

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast('err', err.error || 'Error al guardar.');
        return;
      }

      const updated: ReceiptRecord[] = await res.json();
      setRecords(updated);
      setConflictRecord(null);
      setPendingRecord(null);
      setConfirmOverwrite(false);
      showToast('ok', `Documento ${record.folio} guardado correctamente.`);
    } catch {
      showToast('err', 'Error de red al guardar en Vercel.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveClick = () => {
    if (!isUnlocked) {
      showToast('err', 'Ingresa tu contraseña de admin primero.');
      return;
    }
    const current = buildCurrentRecord();
    if (!current.folio) {
      showToast('err', 'El folio no puede estar vacío.');
      return;
    }

    const existing = records.find((r) => r.folio === current.folio);
    if (existing) {
      setConflictRecord(existing);
      setPendingRecord(current);
      setConfirmOverwrite(false);
      return;
    }

    executeSave(current, false);
  };

  const handleLoadRecord = (r: ReceiptRecord) => {
    setDocType(r.docType);
    setFolio(r.folio);
    setDate(r.date);
    setClientName(r.clientName);
    setClientContact(r.clientContact);
    setSelectedPlan(r.selectedPlan);
    setDescription(r.description);
    setTotalAmount(r.totalAmount);
    setPaidAmount(r.paidAmount);
    setStatus(r.status);
    setMethod(r.method);
    setNotes(r.notes);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteRecord = async (folioToDelete: string) => {
    if (!window.confirm(`¿Eliminar definitivamente el documento ${folioToDelete}?`)) return;
    try {
      const res = await fetch(`/api/receipts?folio=${encodeURIComponent(folioToDelete)}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': adminPassword },
      });
      if (!res.ok) {
        showToast('err', 'No se pudo eliminar el registro.');
        return;
      }
      const updated: ReceiptRecord[] = await res.json();
      setRecords(updated);
      showToast('ok', `Documento ${folioToDelete} eliminado.`);
    } catch {
      showToast('err', 'Error de red al eliminar.');
    }
  };

  const handleDownloadZip = async () => {
    if (records.length === 0) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();

      for (const r of records) {
        const doc = new jsPDF();
        const bal = Math.max(0, r.totalAmount - r.paidAmount);

        // Encabezado
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor(15, 23, 42);
        doc.text('JMR Tech', 20, 22);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text('Talagante / Calera de Tango, Chile', 20, 28);
        doc.text('jmrtech.cl@gmail.com · +56 9 3741 9552', 20, 33);

        // Tipo y folio
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        doc.text(r.docType.toUpperCase(), 190, 22, { align: 'right' });
        doc.setFontSize(10);
        doc.text(`N° ${r.folio}`, 190, 29, { align: 'right' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(`Fecha: ${r.date}`, 190, 34, { align: 'right' });

        doc.setDrawColor(226, 232, 240);
        doc.line(20, 42, 190, 42);

        // Cliente y estado
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text('CLIENTE', 20, 52);
        doc.text('ESTADO', 190, 52, { align: 'right' });

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        doc.text(r.clientName, 20, 58);

        if (r.status === 'Pagado') doc.setTextColor(4, 120, 87);
        else doc.setTextColor(217, 119, 6);
        doc.text(r.status, 190, 58, { align: 'right' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        if (r.clientContact) doc.text(r.clientContact, 20, 64);
        doc.text(r.method === 'Transferencia' ? 'Transferencia bancaria' : 'Efectivo', 190, 64, { align: 'right' });

        doc.line(20, 72, 190, 72);

        // Concepto
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text('CONCEPTO', 20, 82);
        doc.text('TOTAL', 190, 82, { align: 'right' });

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        doc.text(r.selectedPlan, 20, 91);
        doc.text(formatCLP(r.totalAmount), 190, 91, { align: 'right' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        const descLines = doc.splitTextToSize(r.description || '', 120);
        doc.text(descLines, 20, 98);

        // Totales
        const yTot = 128;
        doc.line(115, yTot - 6, 190, yTot - 6);
        doc.setFontSize(10);
        doc.setTextColor(71, 85, 105);
        doc.text('Valor total', 115, yTot);
        doc.text(formatCLP(r.totalAmount), 190, yTot, { align: 'right' });

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(4, 120, 87);
        doc.text('Monto pagado', 115, yTot + 8);
        doc.text(formatCLP(r.paidAmount), 190, yTot + 8, { align: 'right' });

        doc.line(115, yTot + 13, 190, yTot + 13);
        doc.setTextColor(15, 23, 42);
        doc.text('Saldo pendiente', 115, yTot + 20);
        doc.text(formatCLP(bal), 190, yTot + 20, { align: 'right' });

        if (r.notes) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(71, 85, 105);
          doc.text(`Nota: ${r.notes}`, 20, yTot + 36);
        }

        // Pie de página
        doc.setFontSize(8);
        doc.setTextColor(100, 116, 139);
        const footer =
          r.docType === 'Cotización'
            ? 'Cotización referencial válida por 15 días. No constituye boleta ni documento tributario electrónico (SII).'
            : 'Documento interno de respaldo por servicios prestados. No constituye boleta ni documento tributario electrónico (SII).';
        doc.text(footer, 105, 275, { align: 'center' });

        const safeName = r.clientName.replace(/[^a-zA-Z0-9_-]/g, '_');
        zip.file(`${r.folio}_${safeName}.pdf`, doc.output('blob'));
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `JMR_Tech_Comprobantes_${getTodayIso()}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('ok', `ZIP descargado con ${records.length} PDFs.`);
    } catch {
      showToast('err', 'No se pudo generar el archivo ZIP.');
    } finally {
      setIsZipping(false);
    }
  };

  const balance = Math.max(0, totalAmount - paidAmount);
  const isQuote = docType === 'Cotización';

  const filteredRecords = records.filter((r) => {
    const q = searchTerm.toLowerCase();
    return (
      r.folio.toLowerCase().includes(q) ||
      r.clientName.toLowerCase().includes(q) ||
      r.selectedPlan.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 print:bg-white print:p-0 print:text-slate-900">
      <div className="max-w-5xl mx-auto space-y-6 print:block">
        {/* Toast de estado */}
        {feedback && (
          <div
            className={`fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl text-sm font-medium shadow-lg border print:hidden ${
              feedback.type === 'ok'
                ? 'bg-emerald-950 border-emerald-700 text-emerald-200'
                : 'bg-red-950 border-red-700 text-red-200'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* PANEL PRINCIPAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print:block">
          {/* PANEL DE EDICIÓN */}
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

            {activeSeason && descuento > 0 && (
              <div
                className="rounded-xl border px-3 py-2 text-xs font-medium"
                style={{
                  borderColor: activeSeason.accentHex,
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  color: activeSeason.accentHex,
                }}
              >
                Promo activa: {activeSeason.nombre} ({descuento}% OFF aplicado a los planes)
              </div>
            )}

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
                {PLANS.map((p) => {
                  const finalPrice = applySeasonDiscount(p.basePrice);
                  return (
                    <option key={p.name} value={p.name}>
                      {p.name} ({formatCLP(finalPrice)}
                      {descuento > 0 ? ` · antes ${formatCLP(p.basePrice)}` : ''})
                    </option>
                  );
                })}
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

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleSaveClick}
                disabled={isSaving}
                className="flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-bold py-2.5 text-sm transition cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Guardando...' : 'Guardar'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-2.5 text-sm transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                PDF
              </button>
            </div>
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

        {/* HISTORIAL EN LA NUBE (oculto al imprimir) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 print:hidden">
          {!isUnlocked ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchRecords(adminPassword);
              }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-800 text-cyan-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Historial en la nube (Vercel)</h3>
                  <p className="text-xs text-slate-400">
                    Ingresa tu clave <code className="text-cyan-400">ADMIN_PASSWORD</code> para ver, guardar o descargar todos los PDFs.
                  </p>
                </div>
              </div>
              <div className="flex w-full sm:w-auto gap-2">
                <input
                  type="password"
                  placeholder="Contraseña admin"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="flex-1 sm:w-48 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !adminPassword}
                  className="rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-4 py-2 text-sm transition cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? '...' : 'Conectar'}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white">
                    Historial ({records.length})
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Buscar folio o cliente..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="rounded-lg bg-slate-950 border border-slate-700 pl-8 pr-3 py-1.5 text-xs text-white focus:border-cyan-500 outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadZip}
                    disabled={isZipping || records.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold px-3 py-1.5 text-xs transition cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    {isZipping ? 'Generando ZIP...' : 'Descargar todos (.zip)'}
                  </button>
                </div>
              </div>

              {filteredRecords.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">
                  Aún no hay documentos guardados que coincidan con la búsqueda.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                        <th className="py-2 pr-3">Folio</th>
                        <th className="py-2 pr-3">Tipo</th>
                        <th className="py-2 pr-3">Cliente</th>
                        <th className="py-2 pr-3">Fecha</th>
                        <th className="py-2 pr-3">Total</th>
                        <th className="py-2 pr-3">Estado</th>
                        <th className="py-2 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredRecords.map((r) => (
                        <tr key={r.folio} className="hover:bg-slate-800/40 transition">
                          <td className="py-2.5 pr-3 font-mono font-bold text-white">{r.folio}</td>
                          <td className="py-2.5 pr-3 text-slate-300">{r.docType}</td>
                          <td className="py-2.5 pr-3 font-medium text-white">{r.clientName}</td>
                          <td className="py-2.5 pr-3 text-slate-400">{r.date}</td>
                          <td className="py-2.5 pr-3 font-semibold text-white">
                            {formatCLP(r.totalAmount)}
                          </td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                r.status === 'Pagado'
                                  ? 'bg-emerald-500/15 text-emerald-400'
                                  : 'bg-amber-500/15 text-amber-400'
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                          <td className="py-2.5 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => handleLoadRecord(r)}
                              className="text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
                            >
                              Cargar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteRecord(r.folio)}
                              className="text-slate-500 hover:text-red-400 cursor-pointer align-middle"
                              title="Eliminar"
                            >
                              <Trash2 className="w-3.5 h-3.5 inline" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MODAL DE ADVERTENCIA PARA SOBRESCRIBIR */}
      {conflictRecord && pendingRecord && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    El folio {conflictRecord.folio} ya existe
                  </h3>
                  <p className="text-xs text-slate-400">
                    Compara ambos documentos antes de sobrescribir el registro guardado.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConflictRecord(null);
                  setPendingRecord(null);
                }}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Guardada actualmente
                </p>
                <p className="font-bold text-white text-sm">{conflictRecord.docType}</p>
                <p className="text-slate-300">Cliente: {conflictRecord.clientName}</p>
                <p className="text-slate-400">Fecha: {conflictRecord.date}</p>
                <p className="text-slate-300">Plan: {conflictRecord.selectedPlan}</p>
                <p className="text-slate-300">Total: {formatCLP(conflictRecord.totalAmount)}</p>
                <p className="text-slate-300">Estado: {conflictRecord.status}</p>
              </div>

              <div className="rounded-xl bg-slate-950 border border-cyan-500/40 p-4 space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  Nueva versión (a guardar)
                </p>
                <p className="font-bold text-white text-sm">{pendingRecord.docType}</p>
                <p className="text-slate-300">Cliente: {pendingRecord.clientName}</p>
                <p className="text-slate-400">Fecha: {pendingRecord.date}</p>
                <p className="text-slate-300">Plan: {pendingRecord.selectedPlan}</p>
                <p className="text-slate-300">Total: {formatCLP(pendingRecord.totalAmount)}</p>
                <p className="text-slate-300">Estado: {pendingRecord.status}</p>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-200 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmOverwrite}
                onChange={(e) => setConfirmOverwrite(e.target.checked)}
                className="accent-amber-500 w-4 h-4"
              />
              Entiendo que esto sobrescribirá el registro anterior del folio{' '}
              <strong>{conflictRecord.folio}</strong>.
            </label>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setConflictRecord(null);
                  setPendingRecord(null);
                }}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={!confirmOverwrite || isSaving}
                onClick={() => executeSave(pendingRecord, true)}
                className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 text-xs transition cursor-pointer disabled:opacity-40"
              >
                {isSaving ? 'Sobrescribiendo...' : 'Sobrescribir'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
