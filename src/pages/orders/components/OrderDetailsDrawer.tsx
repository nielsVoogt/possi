import { Drawer } from "@mantine/core";
import type { Order } from "../../../types/order";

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
      className="text-black"
    >
      {/* Drawer content */}
      {order && JSON.stringify(order)}
    </Drawer>
  );
};

export default OrderDetailDrawer;
