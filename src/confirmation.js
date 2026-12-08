export function createOrderConfirmation(order) {
  if(!order?.id||!order.customerEmail||!Number.isFinite(order.total)) throw new TypeError('Недостаточно данных для подтверждения заказа');
  return {to:order.customerEmail,subject:`Подтверждение заказа №${order.id}`,body:`Заказ №${order.id} получен. Стоимость: ${order.total.toFixed(2)}. Способ оплаты: ${order.paymentMethod}.`};
}
