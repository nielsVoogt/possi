import { Drawer, ScrollArea } from "@mantine/core";

import type { Order } from "../../../types/order";
import OrderDetailsOrderLines from "./OrderDetailsOrderLines";
import OrderTotals from "../../../components/orderTotals/OrderTotals";
import { formatFirestoreDate } from "../../../utils/formatFirestoreDate";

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
        content:
          "h-screen grid grid-rows-[70px_auto] rounded-lg overflow-hidden",
        body: "grid grid-rows-[auto_142px] p-0",
        inner: "p-3.5",
      }}
    >
      <Drawer.Overlay />
      <Drawer.Content>
        <Drawer.Header className="bg-[#2f2f2f] sticky top-0 z-10">
          <Drawer.Title>
            {/* I would've used H1/H2 here, but drawer title is a H2 and doesnt provide props for element */}
            <div className="text-lg font-semibold">Order details</div>
            <div className="block mt-1 text-sm font-normal text-white/60">
              Table {order?.table.name} on{" "}
              {order?.createdAt && (
                <time dateTime={formatFirestoreDate(order.createdAt)}>
                  {formatFirestoreDate(order.createdAt)}
                </time>
              )}
            </div>
          </Drawer.Title>
          <Drawer.CloseButton />
        </Drawer.Header>
        <Drawer.Body>
          <div className="relative">
            <ScrollArea
              className="absolute top-0 bottom-0 left-0 right-0 pl-4 pr-2"
              offsetScrollbars
              type="auto"
            >
              <OrderDetailsOrderLines orderLines={order?.orderLines} />
            </ScrollArea>
          </div>
          <section className="bg-[#2f2f2f] p-4">
            <OrderTotals order={order || null} />
          </section>
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  );
};

export default OrderDetailDrawer;
