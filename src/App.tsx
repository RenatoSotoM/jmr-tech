import { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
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
import { ReceiptGenerator } from './components/ReceiptGenerator';
import {
  obtenerTemporadaActiva,
  aplicarTemaGlobal,
  calcularPrecio,
} from "./config/temporadas";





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
  instagramStatus: "Disponible",
  instagramHandle: "@jmrtech.cl",
  instagramUrl: "https://instagram.com/jmrtech.cl",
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
    name: "Landing Simple",
    basePrice: 80000,
    suffix: "CLP · pago único",
    description: "Página informativa de una sola vista para presentar tu negocio.",
    highlight: false,
    items: [
      "Diseño adaptable a celular y PC",
      "Presentación, servicios, galería breve y contacto",
      "Botones directos a WhatsApp e Instagram",
      "Sin carrito, sin base de datos ni dominio propio",
    ],
    cta: "Cotizar Landing Simple",
  },
  {
    name: "Plan Emprende (WSP)",
    basePrice: 100000,
    suffix: "CLP · pago único",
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
    basePrice: 120000,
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
    basePrice: 180000,
    desde: true,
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
    details:
      "No necesitas tener todo listo ni saber de programación. Con una conversación breve definimos la estructura de tu página, qué secciones conviene incluir y el plan exacto según tu presupuesto.",
    points: [
      "Nombre del negocio, logo (si tienes) y tus colores",
      "Fotos, precios y descripción breve de lo que vendes",
      "Tu número de WhatsApp e Instagram para recibir pedidos",
    ],
  },
  {
    step: "02",
    icon: Clock,
    title: "Desarrollo ágil",
    description:
      "Armo tu página según el alcance acordado y la agenda disponible. El plazo exacto te lo confirmo al cotizar.",
    details:
      "Construyo el sitio optimizado para que cargue rápido en celular y PC. Te comparto un enlace de vista previa para que veas el avance real antes de publicarla definitivamente.",
    points: [
      "Diseño limpio y adaptable a cualquier pantalla",
      "Configuración de carrito o botones directos a WhatsApp",
      "Pruebas de velocidad y enlaces antes de tu revisión",
    ],
  },
  {
    step: "03",
    icon: RefreshCw,
    title: "Cambios sin límite",
    description:
      "La revisas con calma y ajustamos textos, fotos, precios o diseño todas las veces que quieras hasta la entrega final.",
    details:
      "Puedes probar la página como si fueras uno de tus clientes y decirme cualquier ajuste que necesites. Iteramos hasta que te sientas 100% conforme con el resultado.",
    points: [
      "Ajustes de textos, precios y orden de productos",
      "Cambios de fotos, colores o tipografías",
      "Revisión final en celular antes de salir en vivo",
    ],
  },
  {
    step: "04",
    icon: Rocket,
    title: "Entrega o avances semanales",
    description:
      "Se publica lista para vender. Si tu proyecto es un sistema más grande, trabajamos con entregas semanales según lo que necesites.",
    details:
      "Publicamos tu página con enlace listo para compartir en Instagram, WhatsApp o tarjetas. Si elegiste dominio .cl, queda configurado y registrado a tu nombre.",
    points: [
      "Publicación lista y funcionando con certificado HTTPS",
      "Configuración de dominio .cl si tu plan lo incluye",
      "Soporte inicial post-entrega y opción de mejoras futuras",
    ],
  },
];



const FAQS = [
  {
    q: "¿Cuánto tiempo se demora la entrega?",
    a: "El plazo es variable y se confirma al cotizar. Depende del plan elegido, la entrega oportuna del material (fotos, precios y textos) y la agenda disponible, por lo que no se garantizan entregas en un fin de semana.",
  },
  {
    q: "¿Cuántos cambios puedo pedir antes de que se entregue?",
    a: "Todas las veces que quieras hasta la entrega final. La idea es que quedes conforme con cómo se ve y funciona en celular y PC.",
  },
  {
    q: "¿Qué pasa si necesito cambiar precios o agregar productos después?",
    a: "Sin mensualidades. Cuando necesites actualizar tu página, los cambios puntuales (precios, horarios, textos, agregar/quitar productos o cambiar fotos) tienen un valor único de $5.000 CLP por solicitud. Si en algún momento necesitas un cambio mayor —como agregar secciones nuevas, rediseñar el sitio o sumar funciones adicionales— se cotiza aparte según alcance.",
  },
  {
    q: "¿El dominio .cl queda a mi nombre?",
    a: "Sí. Si eliges un plan con dominio .cl, queda registrado a tu nombre para que mantengas el control total de tu marca.",
  },
];


export default function App() {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqEmail, setFaqEmail] = useState("");
  const [faqStatus, setFaqStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [activeStep, setActiveStep] = useState<number>(0);

  const [projectIndex, setProjectIndex] = useState(0);

  const temporada = obtenerTemporadaActiva();

  useEffect(() => {
    aplicarTemaGlobal(temporada);
  }, [temporada]);

  const [showReceipt, setShowReceipt] = useState(
    window.location.hash === "#comprobante"
  );

  useEffect(() => {
    const handleHashChange = () => {
      setShowReceipt(window.location.hash === "#comprobante");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (showReceipt) {
    return <ReceiptGenerator />;
  }


const nextProject = () =>
  setProjectIndex((prev) => (prev + 1) % PROJECTS.length);

const prevProject = () =>
  setProjectIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);

const activeProject = PROJECTS[projectIndex];



  const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    CONTACT.whatsappMessage
  )}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

      const handleFaqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim()) return;

    const mensaje = `Hola JMR Tech, tengo una consulta desde la web:\n\n"${faqQuestion.trim()}"${
      faqEmail.trim() ? `\n\nCorreo: ${faqEmail.trim()}` : ""
    }`;

    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setFaqStatus("sent");
    setFaqQuestion("");
    setFaqEmail("");
  };



  return (
    <div
      className="min-h-screen text-slate-100"
      style={{ background: "var(--bg-gradient)" }}
    >
      {/* Navbar */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg-base) 85%, transparent)",
          borderColor: "var(--border-accent)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src="/Logo.jpg"
              alt="JMR Tech"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-700/80"
            />
            <span className="text-lg font-bold tracking-tight text-white">
              JMR <span className="font-normal" style={{ color: "var(--accent)" }}>Tech</span>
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
            <a href="#nosotros" className="transition hover:text-white">
              Sobre nosotros
            </a>
            <a href="#contacto" className="transition hover:text-white">
              Contacto
            </a>
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--btn-text)",
              boxShadow: "var(--glow)",
            }}
          >
            <MessageCircle className="h-4 w-4" />
            <span>Cotizar</span>
          </a>
        </div>
      </header>

      {/* Banner de temporada */}
      {temporada.descuento > 0 && (
        <section className="px-5 pt-6">
          <div
            className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl border p-5 sm:flex-row sm:px-7"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-accent)",
              boxShadow: "var(--glow)",
            }}
          >
            <div className="text-center sm:text-left">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--btn-text)",
                }}
              >
                {temporada.icono} {temporada.nombre} ·{" "}
                {Math.round(temporada.descuento * 100)}% OFF
              </span>
              {temporada.titulo && (
                <h2 className="mt-2.5 text-xl font-extrabold text-white sm:text-2xl">
                  {temporada.titulo}
                </h2>
              )}
              {temporada.mensaje && (
                <p className="mt-1 text-sm text-slate-300">{temporada.mensaje}</p>
              )}
            </div>

            {temporada.imagen && (
              <img
                src={temporada.imagen}
                alt={temporada.nombre}
                className="max-h-40 w-auto shrink-0 rounded-xl object-contain"
              />
            )}
          </div>
        </section>
      )}

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden px-5 py-20 md:py-28">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: "var(--accent)" }}
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
            style={{
              borderColor: "var(--border-accent)",
              backgroundColor: "var(--card-bg)",
              color: "var(--accent)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Desarrollo web para pymes en Chile</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Páginas web y sistemas a medida para tu{" "}
            <span style={{ color: "var(--accent)" }}>negocio</span>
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition hover:opacity-90 sm:w-auto"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--btn-text)",
                boxShadow: "var(--glow)",
              }}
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
                className="rounded-2xl border p-4"
                style={{
                  borderColor: "var(--border-accent)",
                  backgroundColor: "var(--card-bg)",
                }}
              >
                <item.icon className="mb-2 h-5 w-5" style={{ color: "var(--accent)" }} />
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
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Casos de éxito
              </h2>
              <p className="mt-2 text-slate-400">
                Proyectos reales funcionando. Usa las flechas para recorrer los negocios
                que confían en JMR Tech.
              </p>
            </div>

            {PROJECTS.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevProject}
                  aria-label="Proyecto anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="min-w-[3.5rem] text-center text-xs font-medium text-slate-400">
                  {projectIndex + 1} / {PROJECTS.length}
                </span>
                <button
                  type="button"
                  onClick={nextProject}
                  aria-label="Siguiente proyecto"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Tarjeta activa del carrusel */}
            <article
              key={activeProject.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-cyan-500/40"
            >
              <div>
                {activeProject.image && (
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="mb-5 h-52 w-full rounded-xl border border-slate-800 object-cover object-top"
                  />
                )}

                <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                  {activeProject.category}
                </span>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeProject.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {activeProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {activeProject.testimonial && (
                  <blockquote className="mt-6 rounded-xl border border-slate-800 bg-slate-950/50 p-4 text-xs italic text-slate-300">
                    “{activeProject.testimonial.quote}”
                    <footer className="mt-1.5 not-italic font-semibold text-cyan-400">
                      — {activeProject.testimonial.author}
                    </footer>
                  </blockquote>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Ver página en vivo
                  <ExternalLink className="h-4 w-4" />
                </a>

                {PROJECTS.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {PROJECTS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setProjectIndex(idx)}
                        aria-label={`Ver ${p.title}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === projectIndex
                            ? "w-6 bg-cyan-400"
                            : "w-2 bg-slate-700 hover:bg-slate-500"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </article>

            {/* Tarjeta para el próximo cliente */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/20 p-8 text-center">
              <div className="mb-4 rounded-full bg-cyan-500/10 p-3 text-cyan-400">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Tu negocio puede estar aquí</h3>
              <p className="mt-2 max-w-sm text-sm text-slate-400">
                ¿Vendes productos por WhatsApp o Instagram? Armemos tu catálogo web para
                que recibas pedidos más rápido y con imagen profesional.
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
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">Planes a tu medida</h2>
            <p className="mt-2 text-slate-400">
              Elige la base que necesita tu negocio. Cambios o mejoras posteriores desde $15.000 CLP.
            </p>

            {temporada.descuento > 0 && (
              <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
                {temporada.personajePlanes && (
                  <img
                    src={temporada.personajePlanes}
                    alt={temporada.nombre}
                    className="h-24 w-24 object-contain sm:h-28 sm:w-28"
                    style={{ filter: "drop-shadow(0 0 18px var(--accent))" }}
                  />
                )}
                <div className="text-center sm:text-left">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--btn-text)",
                    }}
                  >
                    {temporada.icono} {Math.round(temporada.descuento * 100)}% OFF activo
                  </span>
                  {temporada.textoPoder && (
                    <p className="mt-1.5 text-sm text-slate-300">{temporada.textoPoder}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => {
              const precio = calcularPrecio(plan.basePrice, temporada.descuento);
              return (
                <div
                  key={plan.name}
                  className="flex flex-col justify-between rounded-2xl border p-7 transition-transform hover:-translate-y-1"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: plan.highlight
                      ? "var(--accent)"
                      : "var(--border-accent)",
                    boxShadow: plan.highlight ? "var(--glow)" : undefined,
                  }}
                >
                  <div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{plan.description}</p>

                    <div className="mt-5">
                      {precio.tieneDescuento ? (
                        <div className="flex flex-col">
                          <span className="precio-borrado w-fit text-sm">
                            {precio.original}
                          </span>
                          <span className="precio-nuevo mt-1 text-3xl font-extrabold">
                            {plan.desde ? `Desde ${precio.final}` : precio.final}
                          </span>
                        </div>
                      ) : (
                        <span className="text-3xl font-extrabold text-white">
                          {plan.desde ? `Desde ${precio.original}` : precio.original}
                        </span>
                      )}
                      <p className="mt-1 text-xs text-slate-400">{plan.suffix}</p>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: "var(--accent)" }}
                          />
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
                        ? "hover:opacity-90"
                        : "border border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                    }`}
                    style={
                      plan.highlight
                        ? {
                            backgroundColor: "var(--accent)",
                            color: "var(--btn-text)",
                          }
                        : undefined
                    }
                  >
                    <MessageCircle className="h-4 w-4" />
                    {plan.cta}
                  </a>
                </div>
              );
            })}
          </div>

                    <p className="mt-8 text-center text-sm text-slate-400">
            ¿Necesitas algo distinto? Escríbeme y armamos un presupuesto según tus funciones.
          </p>

          <p className="mt-3 text-center text-xs text-slate-500">
            Los plazos de entrega son variables según la complejidad del proyecto, la
            recepción del material (fotos, textos y precios) y la agenda disponible. La
            fecha estimada se confirma al momento de cotizar y no se garantiza entrega en
            un fin de semana.
          </p>
        </div>
      </section>


            {/* Cómo trabajamos */}
      <section id="proceso" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">Cómo trabajamos</h2>
            <p className="mt-2 text-slate-400">
              Haz clic en cada paso para ver en detalle cómo avanzamos con tu proyecto.
            </p>
          </div>

          {/* Pasos seleccionables */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`group relative flex flex-col items-start rounded-2xl border p-6 text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-cyan-500/70 bg-slate-900/90 shadow-lg shadow-cyan-500/10 -translate-y-1"
                      : "border-slate-800 bg-slate-900/40 hover:border-cyan-500/40 hover:bg-slate-900/70"
                  }`}
                >
                  <div className="mb-4 flex w-full items-center justify-between">
                    <div
                      className={`rounded-xl p-2 transition-colors ${
                        isActive
                          ? "bg-cyan-500/20 text-cyan-300"
                          : "bg-slate-800/70 text-cyan-400 group-hover:bg-cyan-500/10"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-xs font-bold tracking-wider transition-colors ${
                        isActive ? "text-cyan-400" : "text-slate-500"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>

                  {/* Indicador activo inferior */}
                  <span
                    className={`mt-4 h-1 rounded-full transition-all duration-300 ${
                      isActive ? "w-12 bg-cyan-400" : "w-4 bg-slate-700 group-hover:w-8 group-hover:bg-cyan-500/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Panel de detalle dinámico */}
          {(() => {
            const current = PROCESS_STEPS[activeStep];
            const CurrentIcon = current.icon;
            return (
              <div
                key={current.step}
                className="mt-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-6 md:p-8 shadow-xl shadow-cyan-500/5 transition-all duration-300 animate-in fade-in"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-xl">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      <CurrentIcon className="h-3.5 w-3.5" />
                      Paso {current.step} de 04
                    </div>
                    <h3 className="text-2xl font-bold text-white">{current.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {current.details}
                    </p>
                  </div>

                  <ul className="space-y-2.5 md:min-w-[300px]">
                    {current.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3 text-sm text-slate-200"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })()}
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
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        style={{ color: "var(--accent)" }}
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
                Escríbela aquí y se abrirá tu WhatsApp con el mensaje listo para enviarme.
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--btn-text)",
                  }}
                >
                  <Send className="h-4 w-4" />
                  {faqStatus === "sending" ? "Enviando..." : "Enviar por WhatsApp"}
                </button>

                {faqStatus === "sent" && (
  <p className="text-xs font-medium text-emerald-400">
    ¡Listo! Se abrió WhatsApp con tu pregunta lista para enviar.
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

      {/* Sobre nosotros */}
      <section id="nosotros" className="border-t border-slate-800/70 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div
            className="grid grid-cols-1 items-center gap-8 rounded-3xl border p-6 md:grid-cols-12 md:p-10"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--border-accent)",
              boxShadow: "var(--glow)",
            }}
          >
            {/* Foto */}
            <div className="flex justify-center md:col-span-4">
              <div
                className="relative h-56 w-56 overflow-hidden rounded-2xl border-2 sm:h-64 sm:w-64"
                style={{ borderColor: "var(--border-accent)" }}
              >
                <img
                  src="/img/renato.jpg"
                  alt="Renato Soto - Owner de JMR Tech"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Bio + Datos de contacto */}
            <div className="space-y-5 text-center md:col-span-8 md:text-left">
              <div>
                <span
                  className="inline-block rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{
                    borderColor: "var(--border-accent)",
                    color: "var(--accent)",
                  }}
                >
                  Sobre nosotros
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                  Renato Soto
                </h2>
                <p className="mt-1 text-sm font-medium" style={{ color: "var(--accent)" }}>
                  Ingeniero en Informática (egresado UBO) · Owner de JMR Tech
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                En <strong className="text-white">JMR Tech</strong> En JMR Tech ayudo a pymes y emprendedores en Chile a digitalizar su negocio con páginas web rápidas, claras y sin comisiones por venta. Cuento con experiencia en IBM Consulting trabajando en proyectos para el sector financiero (Banco Itaú), lo que me permite entregar soluciones ordenadas, seguras y adaptadas a lo que realmente necesitas, con trato directo desde la idea hasta la publicación.
              </p>

              {/* Botones de contacto directo */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--btn-text)",
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>

                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {CONTACT.instagramHandle}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
                >
                  {copied ? (
                    <Check className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  <span>{copied ? "Correo copiado" : CONTACT.email}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contacto"
        className="border-t border-slate-800/70 px-5 py-8 text-center text-xs text-slate-500"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>© {new Date().getFullYear()} JMR Tech · Desarrollo web para pymes en Chile</span>
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-white"
            style={{ color: "var(--accent)" }}
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>{CONTACT.instagramHandle}</span>
          </a>
        </div>
      </footer>

      <ChatWidget
        whatsappNumber={CONTACT.whatsappNumber}
        mycUrl="https://myc-limpieza.vercel.app/"
      />
    </div>
  );
}
