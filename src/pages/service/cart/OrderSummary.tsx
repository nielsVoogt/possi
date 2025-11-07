import { Button } from "@mantine/core";
import type { Order } from "../../../types/order";
import { formatPrice } from "../../../utils/formatPrice";

const OrderSummary = ({ order }: { order: Order }) => {
  return (
    <section className="p-5 border-t bg-white/5 border-white/10">
      <dl>
        <div className="flex items-center text-base">
          <dt>Subtotal</dt>
          <dd className="ml-auto">{formatPrice(order.subtotalAmount)}</dd>
        </div>
        <div className="flex items-center text-base">
          <dt>VAT</dt>
          <dd className="ml-auto">{formatPrice(order.vatAmount)}</dd>
        </div>
        <hr className="my-4 border-dashed border-1 border-white/20" />

        <div className="flex items-center text-lg font-medium">
          <dt>Total</dt>
          <dd className="ml-auto">{formatPrice(order.totalAmount)}</dd>
        </div>
      </dl>

      <div className="flex justify-between gap-5 mt-5">
        <Button variant="light" size="md" className="shrink-0" disabled>
          <span className="!text-sm">Save changes</span>
        </Button>

        <Button variant="primary" size="md" className="w-full ">
          <span className="!text-sm">Proceed to payment</span>
        </Button>
      </div>
    </section>
  );
};

export default OrderSummary;
