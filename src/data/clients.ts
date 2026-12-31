export interface LoyalClient {
  id: string;
  nombre: string;
  rubro: string;
  logoUrl: string;
  link?: string;
}

/**
 * Lista de clientes que ya fidelizaron con JMR Tech.
 * Para sumar uno nuevo:
 * 1. Guarda su logo en `public/logos/` o `public/clientes/` (ej: `/logos/mi-cliente.png`).
 * 2. Agrega un objeto aquí con `nombre`, `rubro`, `logoUrl` y `link` (opcional).
 */
export const LOYAL_CLIENTS: LoyalClient[] = [
  {
    id: "myc-limpieza",
    nombre: "M&C Productos de Limpieza",
    rubro: "Productos de limpieza",
    logoUrl: "/clientes/logo-myc.jpg",
    link: "https://myc-limpieza.vercel.app/",
  },
];
