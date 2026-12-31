import { useEffect, useState } from "react";

const SEEN_KEY = "jmr-preloader-seen";

function shouldSkipPreloader(): boolean {
  if (typeof window === "undefined") return true;
  if (sessionStorage.getItem(SEEN_KEY) === "1") return true;
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );
}

export function PagePreloader() {
  const [done, setDone] = useState<boolean>(shouldSkipPreloader);
  const [progress, setProgress] = useState<number>(0);
  const [exiting, setExiting] = useState<boolean>(false);

  useEffect(() => {
    if (done) return;

    const raf = window.requestAnimationFrame(() => {
      setProgress(100);
    });

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 780);

    const doneTimer = window.setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "1");
      setDone(true);
    }, 1080);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 transition-all duration-300 ease-out ${
        exiting ? "pointer-events-none -translate-y-3 opacity-0" : "opacity-100"
      }`}
      style={{
        backgroundColor: "var(--bg-base)",
        color: "var(--text-primary)",
      }}
      role="status"
      aria-label="Cargando JMR Tech"
    >
      <div className="animate-preloader-logo flex flex-col items-center">
        <img
          src="/Logo.jpg"
          alt="JMR Tech"
          className="h-16 w-16 rounded-full border object-cover shadow-sm"
          style={{ borderColor: "var(--border-subtle)" }}
        />
        <p className="mt-3 text-base font-extrabold tracking-tight">
          JMR Tech{" "}
          <span className="font-medium" style={{ color: "var(--accent)" }}>
            @jmrtech.cl
          </span>
        </p>

        {/* Línea fina de progreso 2px */}
        <div
          className="mt-5 h-[2px] w-44 overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--border-subtle)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${progress}%`,
              backgroundColor: "var(--accent)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
