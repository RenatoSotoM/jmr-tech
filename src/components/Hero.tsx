export function Hero() {
  return (
    <section id="inicio" className="px-4 py-12 sm:px-5 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-[#c5d4e6] bg-[#f4f7fb] px-3 py-1 text-xs font-semibold text-sky-600 dark:border-[#2a4361] dark:bg-[#17283d] dark:text-sky-400">
          Diseño y desarrollo web · Atención 100% online para todo Chile
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2238] sm:text-5xl dark:text-[#e8eef5]">
          Tu página web lista para vender, sin{" "}
          <span className="text-blue-700 dark:text-sky-400">complicaciones</span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-2xl text-sm text-[#3b5573] sm:text-base dark:text-[#b8cbe0]">
          Catálogos con pedido directo a WhatsApp y sistemas a medida, sin comisiones por venta.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#planes"
            className="inline-flex w-full items-center justify-center rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-[#f8fafc] transition hover:bg-sky-600 sm:w-auto dark:bg-sky-400 dark:text-[#0f172a] dark:hover:bg-blue-400"
          >
            Ver Planes
          </a>
          <a
            href="#simulador"
            className="inline-flex w-full items-center justify-center rounded-xl border border-[#c5d4e6] bg-[#f4f7fb] px-6 py-3 text-sm font-semibold text-[#0f2238] transition hover:bg-[#dde6f0] sm:w-auto dark:border-[#2a4361] dark:bg-[#17283d] dark:text-[#e8eef5] dark:hover:bg-[#1e334d]"
          >
            Probar Simulador
          </a>
        </div>
      </div>
    </section>
  );
}
