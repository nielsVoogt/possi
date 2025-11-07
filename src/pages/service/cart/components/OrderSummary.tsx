import type { Order } from "../../../../types/order";
import { formatPrice } from "../../../../utils/formatPrice";

const OrderSummary = ({ order }: { order: Order }) => {
  return (
    <div className="p-4 border-t bg-white/5 border-white/10">
      <div>Subtotal: {formatPrice(order.subtotalAmount)}</div>
      <div>VAT: {formatPrice(order.vatAmount)}</div>
      <div>Total: {formatPrice(order.totalAmount)}</div>
    </div>
  );
};

export default OrderSummary;
