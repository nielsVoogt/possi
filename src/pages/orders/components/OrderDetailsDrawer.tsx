import { Drawer } from "@mantine/core";
import type { Order } from "../../../types/order";
import OrderDetailsOrderLines from "./OrderDetailsOrderLines";
import { formatPrice } from "../../../utils/formatPrice";

interface OrderDetailDrawerProps {
  opened: boolean;
  close: () => void;
  order: Order | null;
}

const OrderDetailDrawer = ({
  opened,
  close,
  order,
}: OrderDetailDrawerProps) => {
  return (
    <Drawer
      opened={opened}
      onClose={close}
      title="Order Details"
      position="right"
      className="text-white"
    >
      <OrderDetailsOrderLines orderLines={order?.orderLines} />

      <section className="p-5 border-white/10">
        <dl>
          <div className="flex items-center text-base">
            <dt>Subtotal</dt>
            <dd className="ml-auto">
              {formatPrice(order ? order.subtotalAmount : 0)}
            </dd>
          </div>
          <div className="flex items-center text-base">
            <dt>VAT</dt>
            <dd className="ml-auto">
              {formatPrice(order ? order.vatAmount : 0)}
            </dd>
          </div>
          <hr className="my-4 border border-dashed border-white/20" />

          <div className="flex items-center text-lg font-medium">
            <dt>Total</dt>
            <dd className="ml-auto">
              {formatPrice(order ? order.totalAmount : 0)}
            </dd>
          </div>
        </dl>
      </section>
    </Drawer>
  );
};

export default OrderDetailDrawer;
