// Fictional values shared by the static preview and the two interactive controls.
export const stock = 52;
const boxes = 12;
const unitPrice = 80;
const weekdays = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const baseline = [1380, 2060, 1520, 1920, 1360];
const maxSale = Math.max(...baseline, baseline[4] + boxes * unitPrice);
const format = new Intl.NumberFormat("es-PE").format;

const stages = [
  {
    status: "Por confirmar",
    action: "Registrar pedido",
    stockText: "Al confirmar el pedido se reservarán las 12 cajas marcadas en dorado.",
    response: "Recibimos su pedido de 12 cajas para Miraflores. Falta confirmar el registro.",
  },
  {
    status: "En preparación",
    action: "Marcar como entregado",
    stockText: "Hay 12 cajas reservadas para el pedido #1042 y 40 disponibles para vender.",
    response:
      "Estamos preparando sus 12 cajas de café. La entrega en Miraflores está prevista para mañana.",
  },
  {
    status: "Entregado",
    action: "Reiniciar demo",
    stockText: "Se entregaron las 12 cajas del pedido #1042. Quedan 40 disponibles.",
    response: "Las 12 cajas se entregaron en Miraflores. ¡Gracias por su compra!",
  },
];

export const orderStates = stages.map((stage, index) => {
  const registered = index > 0;
  const amounts = [...baseline];
  if (registered) amounts[4] += boxes * unitPrice;
  return {
    ...stage,
    registered,
    qty: `${stock - (registered ? boxes : 0)} cajas`,
    total: `S/ ${format(amounts.reduce((sum, amount) => sum + amount))}`,
    sales: amounts.map((value, i) => ({
      day: weekdays[i],
      amount: format(value),
      height: `${((5.1 * value) / maxSale).toFixed(2)}em`,
    })),
    saleText: registered
      ? "El viernes incluye S/ 960 del pedido #1042."
      : "Registre el pedido para sumar 12 cajas de S/ 80 a las ventas del viernes.",
  };
});
