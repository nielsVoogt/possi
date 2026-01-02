import { Button, LoadingOverlay } from "@mantine/core";

import type { Order } from "../../../types/order";
import { closeOrder } from "../../../api/orders";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";
import { useState } from "react";

const ProceedToPayment = ({ order }: { order: Partial<Order> }) => {
  const { companyData } = useAuth();
  const { setSelectedTable } = useServiceStore();
  const clearCart = useCartStore((state) => state.clearCart);
  const [closingOrder, setClosingOrder] = useState<boolean>(false);

  const handleOnCloseOrder = async () => {
    if (!setClosingOrder || !order || !companyData?.id) {
      return;
    }

    try {
      setClosingOrder(true);

      await closeOrder({
        companyId: companyData.id,
        order,
      });

      setSelectedTable(null);

      modals.closeAll();

      showNotification({
        title: "Success",
        message: "Order has been successfully closed.",
        color: "green",
      });
      clearCart();
    } catch {
      showNotification({
        title: "Error",
        message: `Failed to close order`,
        color: "red",
      });
    } finally {
      setClosingOrder(false);
    }
  };

  const handleOnProceedToPaymentClick = () => {
    modals.open({
      title: <div className="text-lg font-semibold">Proceed to payment</div>,
      size: "sm",
      children: (
        <>
          <div className="text-sm">
            This is where the payment processing would take place. Because I
            consider this to be outside of the scope for a portfolio project,
            this functionality is not yet implemented.
          </div>
          <Button
            variant="primary"
            onClick={handleOnCloseOrder}
            className="mt-5"
            fullWidth
            loading={closingOrder}
            disabled={closingOrder}
          >
            I understand, close order
          </Button>
        </>
      ),
      padding: "lg",
    });
  };

  return (
    <Button
      variant="primary"
      size="md"
      className="w-full"
      disabled={!order || order.orderLines?.length === 0}
      onClick={handleOnProceedToPaymentClick}
    >
      <span className="text-sm!">Proceed to payment</span>
    </Button>
  );
};

export default ProceedToPayment;
