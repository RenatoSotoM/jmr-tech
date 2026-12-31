const STEPS = [
  {
    number: "01",
    title: "Me cuentas tu idea",
    text: "Nos escribes por WhatsApp con tu rubro, necesidad o referencia.",
  },
  {
    number: "02",
    title: "Desarrollo ágil",
    text: "Armamos tu sitio web, cotizador PWA o llavero NFC a pedido con estructura clara.",
  },
  {
    number: "03",
    title: "Revisión",
    text: "Validas cada detalle antes de publicar o programar tu entrega.",
  },
  {
    number: "04",
    title: "Entrega lista",
    text: "Recibes tu web funcionando, tu herramienta lista o tu llavero NFC programado.",
  },
] as const;

export function HomeAboutSection() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-heading"
      className="scroll-mt-20 border-t py-12 lg:py-16"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Izquierda: Presentación breve */}
        <div className="lg:col-span-5">
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            Nosotros
          </span>
          <h2
            id="nosotros-heading"
            className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Tecnología simple, cercana y sin vueltas
          </h2>
          <p
            className="mt-4 text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            En <strong style={{ color: "var(--text-primary)" }}>JMR Tech</strong> ayudamos a
            emprendedores, pymes y clientes en Chile con{" "}
            <strong style={{ color: "var(--text-primary)" }}>sitios web rápidos</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              generador de cotizaciones PWA
            </strong>{" "}
            y{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              llaveros NFC personalizados a pedido
            </strong>
            , con trato directo y precios claros desde el primer día.
          </p>
        </div>

        {/* Derecha: Lista vertical minimalista de 4 pasos separados por border-b */}
        <div className="lg:col-span-7">
          <div
            className="divide-y border-y"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="flex items-baseline gap-4 py-4 sm:gap-6 sm:py-5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <span
                  className="shrink-0 font-mono text-xs font-bold sm:text-sm"
                  style={{ color: "var(--accent)" }}
                >
                  {step.number}
                </span>
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-sm font-semibold sm:text-base"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="mt-0.5 text-xs sm:text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
