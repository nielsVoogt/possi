import { Drawer, ScrollArea } from "@mantine/core";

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
    <Drawer.Root
      opened={opened}
      onClose={close}
      position="right"
      className="relative"
      classNames={{
        content: "h-screen grid grid-rows-[60px_auto]",
        body: "grid grid-rows-[auto_142px] p-0",
      }}
    >
      <Drawer.Overlay />
      <Drawer.Content>
        <Drawer.Header className="bg-[#2f2f2f] sticky top-0 z-10">
          <Drawer.Title>Order details</Drawer.Title>
          <Drawer.CloseButton />
        </Drawer.Header>
        <Drawer.Body>
          <div className="relative">
            <ScrollArea
              className="absolute top-0 bottom-0 left-0 right-0 pl-4 pr-4"
              offsetScrollbars
            >
              <OrderDetailsOrderLines orderLines={order?.orderLines} />
            </ScrollArea>
          </div>
          <OrderDetailsDrawerFooter order={order} />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  );
};

export default OrderDetailDrawer;

const OrderDetailsDrawerFooter = ({ order }: { order: Order | null }) => {
  return (
    <section className="bg-[#2f2f2f] p-4">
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
  );
};

// const OrderDetailsDrawerHeader = () => {
//   return <div>Header</div>;
// };
