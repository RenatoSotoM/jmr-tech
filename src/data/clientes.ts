export interface ClienteConfiado {
  id: string;
  nombre: string;
  rubro: string;
  logoUrl: string;
  webUrl?: string;
  instagramUrl?: string;
}

/**
 * Para agregar un nuevo cliente:
 * 1. Guarda su logo en `public/clientes/` (ej. `public/clientes/mi-cliente.png`).
 * 2. Agrega un objeto a este arreglo usando `/clientes/mi-cliente.png` en `logoUrl`.
 * 3. Puedes incluir `webUrl` y/o `instagramUrl` (si tiene web, el clic prioriza `webUrl`;
 *    si no tiene web, abre `instagramUrl`).
 *
 * Ejemplo:
 * {
 *   id: "mi-cliente",
 *   nombre: "Mi Cliente",
 *   rubro: "Pastelería",
 *   logoUrl: "/clientes/mi-cliente.png",
 *   webUrl: "https://micliente.cl",
 *   instagramUrl: "https://instagram.com/micliente",
 * }
 */
export const clientesConfiaron: ClienteConfiado[] = [
  {
    id: "myc-limpieza",
    nombre: "MyC Productos de Limpieza",
    rubro: "Productos de limpieza",
    logoUrl: "/clientes/logo-myc.jpg", // ruta dentro de public/clientes/
    webUrl: "https://myc-limpieza.vercel.app/", // prioridad al hacer clic
    instagramUrl: "https://instagram.com/...", // opcional, se usa si no hay webUrl
  },
];
