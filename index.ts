type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === '') {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const delivery = order.delivery === "pickup" ? 0 : 300;
  const urgency  = order.urgent ? 500 : 0;
  const total    = subtotal + delivery + urgency;

  return { subtotal, delivery, urgency, total };
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }
  const { subtotal, delivery, urgency, total } = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${delivery} | срочность: ${urgency} | итого: ${total}`
  );
}

const order1: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false,
};

const order2: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true,
};

const order3: Order = {
  name: "Значок",
  price: 150,
  quantity: 0,
  delivery: "pickup",
  urgent: false,
};

const order4: Order = {
  name: "Плакат",
  price: -100,
  quantity: 1,
  delivery: "courier",
  urgent: false,
};

printOrder(order1);
printOrder(order2);
printOrder(order3);
printOrder(order4);