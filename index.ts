type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const delivery = order.delivery === "pickup" ? 0 : 300;
  const urgency  = order.urgent ? 500 : 0;
  const total    = subtotal + delivery + urgency;

  return { subtotal, delivery, urgency, total };
}

function printOrder(order: Order): void {
  const { subtotal, delivery, urgency, total } = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${delivery} | срочность: ${urgency} | итого: ${total}`
  );
}