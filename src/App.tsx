import { useState } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  RefreshCw,
  Rocket,
  Send,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

import { ChatWidget } from "./components/ChatWidget";

const InstagramIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  url: string;
  image?: string;
  testimonial?: {
    quote: string;
    author: string;
  };
}

const CONTACT = {
  whatsappNumber: "56937419552",
  whatsappMessage: "Hola JMR Tech, me interesa cotizar una página.",
  email: "jmrtech.cl@gmail.com",
  instagramStatus: "Próximamente (@jmrtech.cl)",
  personalInstagramHandle: "@_m.i.n.i_s.o.t.o_",
  personalInstagramUrl: "https://instagram.com/_m.i.n.i_s.o.t.o_",
};

const PROJECTS: Project[] = [
  {
    id: "myc-limpieza",
    title: "MyC Productos de Limpieza",
    category: "Catálogo Web + Carrito WhatsApp",
    description:
      "Tienda catálogo estática pensada para celular y PC. Los clientes eligen sus productos, arman el carrito y envían el pedido listo directo al WhatsApp del negocio, sin comisiones ni pasarelas de pago.",
    features: [
      "Catálogo con precios en CLP y filtros rápidos",
      "Carrito persistente con opción de efectivo o transferencia",
      "Pedido armado automático directo a WhatsApp",
    ],
    url: "https://myc-limpieza.vercel.app/",
    image: "/myc-limpieza-hogar.png",
    testimonial: {
      quote:
        "Ahora es mucho más organizado para los clientes y sus pedidos, ayudó bastante.",
      author: "MyC Productos de Limpieza",
    },
  },
];

const PLANS = [
  {
    name: "Plan Emprende (WSP)",
    price: "$120.000",
    suffix: "CLP · pago único (o $150k según catálogo)",
    description: "Ideal para pymes que venden directo por Instagram o WhatsApp.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Catálogo con carrito y pedido directo a WhatsApp",
      "Sin comisiones por venta ni mensualidades",
      "Publicación lista en internet (sin dominio propio)",
    ],
    cta: "Cotizar Plan Emprende",
  },
  {
    name: "Plan Negocio (.cl)",
    price: "$180.000",
    suffix: "CLP · primer año",
    description: "Catálogo con carrito a WhatsApp y dirección propia para tu marca.",
    highlight: true,
    items: [
      "Todo lo incluido en Plan Emprende",
      "Configuración de dominio .cl a tu nombre",
      "Renovación anual posterior a tu nombre",
      "Soporte inicial post-publicación",
    ],
    cta: "Cotizar Plan Negocio",
  },
  {
    name: "Plan Sistema Completo",
    price: "Desde $320.000",
    suffix: "CLP · según alcance",
    description: "Para negocios que necesitan cuentas, base de datos o gestión interna.",
    highlight: false,
    items: [
      "Todo lo anterior + dominio .cl",
      "Inicio de sesión y cuentas de usuario",
      "Panel para gestionar productos, stock o pedidos",
      "Integraciones a medida (correos, reportes, etc.)",
    ],
    cta: "Cotizar a medida",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: MessageCircle,
    title: "Me cuentas tu negocio",
    description:
      "Conversamos por WhatsApp qué productos o servicios vendes, tus colores, logo y qué plan se adapta mejor a ti.",
  },
  {
    step: "02",
    icon: Clock,
    title: "Desarrollo rápido",
    description:
      "Como base, tu página se arma en un día (o durante un fin de semana) para que al día siguiente ya esté lista para desplegar.",
  },
  {
    step: "03",
    icon: RefreshCw,
    title: "Cambios sin límite",
    description:
      "La revisas con calma y ajustamos textos, fotos, precios o diseño todas las veces que quieras hasta la entrega final.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Entrega o avances semanales",
    description:
      "Se publica lista para vender. Si tu proyecto es un sistema más grande, trabajamos con entregas semanales según lo que necesites.",
  },
];

const FAQS = [
  {
    q: "¿Cuánto se demora en estar lista mi página?",
    a: "Para catálogos web (Plan Emprende y Plan Negocio), la base se crea en un día o un fin de semana y al día siguiente ya puede quedar desplegada. En sistemas a medida, coordinamos entregas semanales.",
  },
  {
    q: "¿Cuántos cambios puedo pedir antes de que se entregue?",
    a: "Todas las veces que quieras hasta la entrega final. La idea es que quedes conforme con cómo se ve y funciona en celular y PC.",
  },
  {
    q: "¿Qué pasa si necesito cambiar precios o agregar productos después?",
    a: "Puedes escribirme cuando lo necesites. Las actualizaciones posteriores parten desde $15.000 CLP según la cantidad de cambios.",
  },
  {
    q: "¿El dominio .cl queda a mi nombre?",
    a: "Sí. Si eliges un plan con dominio .cl, queda registrado a tu nombre para que mantengas el control total de tu marca.",
  },
  {
  q: "¿Cuánto tiempo se demora la entrega?",
  a: "El plazo es variable y se confirma al cotizar. Depende del plan elegido, la entrega oportuna del material (fotos, precios y textos) y la agenda disponible, por lo que no se garantizan entregas en un fin de semana.",
},

];

export default function App() {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqEmail, setFaqEmail] = useState("");
  const [faqStatus, setFaqStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    CONTACT.whatsappMessage
  )}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

    const handleFaqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim()) return;

    setFaqStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        keepalive: true, // <-- esta es la línea que se agrega
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "Nueva pregunta desde la web de JMR Tech",
          pregunta: faqQuestion,
          correo_contacto: faqEmail || "No indicado",
        }),
      });

      if (res.ok) {
        setFaqStatus("sent");
        setFaqQuestion("");
        setFaqEmail("");
      } else {
        setFaqStatus("error");
      }
    } catch {
      setFaqStatus("error");
    }
  };


  return (
    <div className="min-h-screen bg-[#0a1024] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#0a1024]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src="/Logo.jpg"
              alt="JMR Tech"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-700/80"
            />
            <span className="text-lg font-bold tracking-tight text-white">
              JMR <span className="font-normal text-cyan-400">Tech</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#portafolio" className="transition hover:text-white">
              Casos de éxito
            </a>
            <a href="#precios" className="transition hover:text-white">
              Precios
            </a>
            <a href="#proceso" className="transition hover:text-white">
              Proceso
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
            <a href="#contacto" className="transition hover:text-white">
              Contacto
            </a>
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Cotizar</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden px-5 py-20 md:py-28">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Desarrollo web para pymes en Chile</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Páginas web y sistemas a medida para tu{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              negocio
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            Desde catálogos con carrito directo a WhatsApp hasta plataformas con inicio de
            sesión y panel de administración. Sin comisiones por venta y listo para celular y PC.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-400 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Hablar por WhatsApp
            </a>
            <a
              href="#portafolio"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 sm:w-auto"
            >
              Ver casos de éxito
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {[
              { icon: Smartphone, title: "100% adaptable", text: "Se ve rápido y limpio en celular y PC." },
              { icon: Zap, title: "Sin mensualidades", text: "Pagas una vez por tu catálogo publicado." },
              { icon: Check, title: "Dominio a tu nombre", text: "Si eliges .cl, queda registrado para ti." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-4"
              >
                <item.icon className="mb-2 h-5 w-5 text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portafolio / Casos de éxito */}
      <section id="portafolio" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">Casos de éxito</h2>
            <p className="mt-2 text-slate-400">
              Proyectos reales funcionando. Haz clic para probar el catálogo en vivo.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-cyan-500/40"
              >
                <div>
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="mb-5 h-52 w-full rounded-xl border border-slate-800 object-cover object-top"
                    />
                  )}

                  <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                    {project.category}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {project.testimonial && (
                    <blockquote className="mt-6 rounded-xl border border-slate-800 bg-slate-950/50 p-4 text-xs italic text-slate-300">
                      “{project.testimonial.quote}”
                      <footer className="mt-1.5 not-italic font-semibold text-cyan-400">
                        — {project.testimonial.author}
                      </footer>
                    </blockquote>
                  )}
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    Ver página en vivo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}

            {/* Tarjeta para el próximo cliente */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/20 p-8 text-center">
              <div className="mb-4 rounded-full bg-cyan-500/10 p-3 text-cyan-400">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Tu negocio puede estar aquí</h3>
              <p className="mt-2 max-w-sm text-sm text-slate-400">
                ¿Vendes productos por WhatsApp o Instagram? Armemos tu catálogo web para que
                recibas pedidos más rápido y con imagen profesional.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Quiero mi catálogo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">Planes a tu medida</h2>
            <p className="mt-2 text-slate-400">
              Elige la base que necesita tu negocio. Cambios o mejoras posteriores desde $15.000 CLP.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  plan.highlight
                    ? "border-cyan-500/60 bg-slate-900/80 shadow-lg shadow-cyan-500/10"
                    : "border-slate-800 bg-slate-900/40"
                }`}
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{plan.description}</p>

                  <div className="mt-5">
                    <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                    <p className="mt-1 text-xs text-slate-400">{plan.suffix}</p>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    `Hola JMR Tech, me interesa el plan "${plan.name}".`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    plan.highlight
                      ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                      : "border border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-400">
            ¿Necesitas algo distinto? Escríbeme y armamos un presupuesto según tus funciones.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
  Los plazos de entrega son variables según la complejidad del proyecto, la
  recepción del material (fotos, textos y precios) y la agenda disponible. La
  fecha estimada se confirma al momento de cotizar y no se garantiza entrega en
  un fin de semana.
</p>

      </section>

      {/* Cómo trabajamos */}
      <section id="proceso" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">Cómo trabajamos</h2>
            <p className="mt-2 text-slate-400">
              Enfoque 100% en lo que necesitas: plazos rápidos y cambios ilimitados hasta la entrega.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-cyan-500/40"
              >
                <div className="mb-4 flex items-center justify-between">
                  <item.icon className="h-5 w-5 text-cyan-400" />
                  <span className="text-xs font-bold tracking-wider text-slate-500">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes + Formulario */}
      <section id="faq" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Acordeón */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Preguntas frecuentes
            </h2>
            <p className="mt-2 text-slate-400">
              Respuestas rápidas antes de partir con tu proyecto.
            </p>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition hover:bg-slate-800/40 cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-cyan-400 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-800/80 px-5 py-4 text-sm leading-relaxed text-slate-300">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formulario para enviar dudas */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleFaqSubmit}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="text-xl font-bold text-white">¿Tienes otra duda?</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Escríbela aquí. Me llega directo al correo para responderte y sumarla a la página.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Tu pregunta
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={faqQuestion}
                    onChange={(e) => setFaqQuestion(e.target.value)}
                    placeholder="Ej: ¿Se puede agregar pago con transferencia o despacho?"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Tu correo (opcional, si quieres respuesta)
                  </label>
                  <input
                    type="email"
                    value={faqEmail}
                    onChange={(e) => setFaqEmail(e.target.value)}
                    placeholder="tu@correo.cl"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={faqStatus === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {faqStatus === "sending" ? "Enviando..." : "Enviar pregunta"}
                </button>

                {faqStatus === "sent" && (
                  <p className="text-xs font-medium text-emerald-400">
                    ¡Listo! Tu pregunta fue enviada. Gracias por escribir.
                  </p>
                )}
                {faqStatus === "error" && (
                  <p className="text-xs font-medium text-rose-400">
                    No se pudo enviar. Intenta de nuevo o escríbeme por WhatsApp.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Red de contacto */}
      <section id="contacto" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950 p-8 text-center md:p-12">
          <h2 className="text-3xl font-bold text-white">Hablemos de tu página</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            Escríbeme directo por cualquiera de estos canales y cuéntame qué vende tu negocio.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-cyan-500/50"
            >
              <MessageCircle className="h-6 w-6 text-cyan-400" />
              <span className="text-sm font-semibold text-white">WhatsApp</span>
              <span className="text-xs text-slate-400">Respuesta rápida</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-cyan-500/50 cursor-pointer"
            >
              <Mail className="h-6 w-6 text-cyan-400" />
              <span className="text-sm font-semibold text-white">Correo</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                {copied ? "¡Copiado!" : CONTACT.email}
                {!copied && <Copy className="h-3 w-3" />}
              </span>
            </button>

            <a
              href={CONTACT.personalInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-cyan-500/50"
            >
              <InstagramIcon className="h-6 w-6 text-cyan-400" />
              <span className="text-sm font-semibold text-white">Instagram</span>
              <span className="text-[11px] font-medium text-amber-400">
                {CONTACT.instagramStatus}
              </span>
              <span className="text-xs text-slate-400">
                Mientras tanto: {CONTACT.personalInstagramHandle}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 px-5 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} JMR Tech · Desarrollo web para pymes en Chile
      </footer>

      <ChatWidget
        whatsappNumber={CONTACT.whatsappNumber}
        mycUrl="https://myc-limpieza.vercel.app/"
      />
    </div>
  );
}
