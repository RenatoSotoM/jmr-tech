export interface ClienteConfiado {
  id: string;
  nombre: string;
  rubro: string;
  logoUrl: string;
  url?: string;
}

/**
 * Para agregar un nuevo cliente:
 * 1. Guarda su logo en `public/clientes/` (ej. `public/clientes/mi-cliente.png`).
 * 2. Agrega un objeto a este arreglo usando la ruta `/clientes/mi-cliente.png` en `logoUrl`.
 * 3. El campo `url` es opcional (puede ser la web o Instagram del cliente).
 */
export const clientesConfiaron: ClienteConfiado[] = [];
