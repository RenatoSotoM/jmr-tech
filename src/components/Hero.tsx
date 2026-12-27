export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden px-4 py-14 sm:px-5 sm:py-20">
      <div className="pointer-events-none absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/15 blur-3xl dark:bg-cyan-400/15" />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-400">
          Desarrollo web para pymes en Chile
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f172a] sm:text-5xl dark:text-white">
          Páginas web y sistemas a medida para tu{" "}
          <span className="text-sky-600 dark:text-cyan-400">negocio</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm text-[#334155] sm:text-base dark:text-slate-300">
          Catálogos con carrito a WhatsApp y sistemas web sin comisiones por venta.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#planes"
            className="inline-flex w-full items-center justify-center rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-700 sm:w-auto dark:bg-cyan-500 dark:text-[#0b1120] dark:hover:bg-cyan-400"
          >
            Ver Planes
          </a>
          <a
            href="#simulador"
            className="inline-flex w-full items-center justify-center rounded-xl border border-[#e2e8f0] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] transition hover:bg-slate-50 sm:w-auto dark:border-slate-700 dark:bg-[#0f172a] dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Probar Simulador
          </a>
        </div>
      </div>
    </section>
  );
}
