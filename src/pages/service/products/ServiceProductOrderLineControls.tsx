import { MinusIcon, PlusIcon } from "lucide-react";

import type { OrderLine } from "../../../types/order";
import type { Product } from "../../../types/product";
import { UnstyledButton } from "@mantine/core";
import { clsx } from "clsx";
import { createInitialOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";

const ServiceProductOrderLineControls = ({ product }: { product: Product }) => {
  const { companyData } = useAuth();
  const { selectedTable } = useServiceStore();

  const {
    order,
    incrementProductQuantity,
    decrementProductQuantity,
    addProductToCart,
  } = useCartStore();

  const orderLine = order.orderLines.find(
    (orderline: OrderLine) => orderline.product.id === product.id
  );

  const handleOnPlusClick = async () => {
    if (orderLine && orderLine.id) {
      incrementProductQuantity(orderLine.id);
    } else {
      if (!selectedTable?.id || !companyData?.id || !selectedTable.name) return;

      if (!selectedTable.orderId) {
        console.log("No active order for table, creating one...");

        // Creating the order
        await createInitialOrder({
          table: {
            id: selectedTable.id,
            name: selectedTable.name,
          },
          companyId: companyData.id,
        });
      }

      addProductToCart(product, 1);
    }
  };

  return (
    <div className="grid grid-cols-[repeat(3,32px)] items-center gap-1.5">
      <UnstyledButton
        className="flex items-center justify-center w-8 h-8 bg-black rounded-sm"
        onClick={() => handleOnPlusClick()}
      >
        <PlusIcon size={15} />
      </UnstyledButton>

      <div
        className={clsx(
          "flex items-center justify-center w-8 h-8  rounded-sm",
          !orderLine || orderLine.quantity === 0
            ? "bg-white/10"
            : "bg-white text-black"
        )}
      >
        {orderLine?.quantity ?? 0}
      </div>

      <UnstyledButton
        className="flex items-center justify-center w-8 h-8 bg-black rounded-sm"
        onClick={() => orderLine && decrementProductQuantity(orderLine.id!)}
      >
        <MinusIcon size={15} />
      </UnstyledButton>
    </div>
  );
};

export { ServiceProductOrderLineControls };
