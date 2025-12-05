import type { Order } from "../../types/order";
import { formatPrice } from "../../utils/formatPrice";

interface OrderTotalsProps {
  order: Omit<Order, "createdAt" | "updatedAt"> | null;
}

const OrderTotals = ({ order }: OrderTotalsProps) => {
  return (
    <dl>
      <div className="flex items-center text-base">
        <dt>Subtotal</dt>
        <dd className="ml-auto">
          {formatPrice(order ? order.subtotalAmount : 0)}
        </dd>
      </div>
      <div className="flex items-center text-base">
        <dt>VAT</dt>
        <dd className="ml-auto">{formatPrice(order ? order.vatAmount : 0)}</dd>
      </div>
      <hr className="my-4 border border-dashed border-white/20" />

      <div className="flex items-center text-lg font-medium">
        <dt>Total</dt>
        <dd className="ml-auto">
          {formatPrice(order ? order.totalAmount : 0)}
        </dd>
      </div>
    </dl>
  );
};

export default OrderTotals;
