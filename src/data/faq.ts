export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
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
