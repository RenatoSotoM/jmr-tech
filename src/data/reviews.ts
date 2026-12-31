export interface HomeReview {
  id: string;
  client: string;
  initials: string;
  service: string;
  servicio?: string;
  rating: number;
  quote: string;
  logoUrl?: string;
}

export const HOME_REVIEWS: HomeReview[] = [
  {
    id: "mc-limpieza",
    client: "M&C",
    initials: "M&C",
    service: "Productos de limpieza",
    servicio: "Sitio Web",
    rating: 5,
    logoUrl: "/clientes/logo-myc.jpg",
    quote:
      "Ahora es mucho más organizado para los clientes y sus pedidos, ayudó bastante.",
  },
];
