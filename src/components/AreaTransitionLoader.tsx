interface AreaTransitionLoaderProps {
  visible: boolean;
  label?: string;
}

export function AreaTransitionLoader({
  visible,
  label = "Cargando...",
}: AreaTransitionLoaderProps) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-sm transition-opacity duration-200"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-base) 92%, transparent)",
        color: "var(--text-primary)",
      }}
      role="status"
      aria-live="polite"
      aria-label="Cargando sección"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* Aro giratorio */}
        <span
          className="absolute inset-0 animate-spin rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "var(--accent)",
            borderRightColor: "var(--accent)",
          }}
        />
        <img
          src="/Logo.jpg"
          alt="JMR Tech"
          className="h-16 w-16 rounded-full border object-cover shadow-md"
          style={{ borderColor: "var(--border-subtle)" }}
        />
      </div>

      <p className="mt-4 text-sm font-bold tracking-tight">
        JMR Tech · <span style={{ color: "var(--accent)" }}>@jmrtech.cl</span>
      </p>
      <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
        {label}
      </p>
    </div>
  );
}
