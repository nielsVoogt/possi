import { useState, type Dispatch, type SetStateAction } from "react";

import { Button, LoadingOverlay } from "@mantine/core";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { closeOrder } from "../../../../api/orders";
import OrderTotals from "../../../../components/orderTotals/OrderTotals";
import { useAuth } from "../../../../context/useAuth";
import type { Order } from "../../../../types/order";
import { useCartStore } from "../../store/cartStore";
import { useServiceStore } from "../../store/serviceStore";

interface OrderSummaryProps {
  order?: Omit<Order, "createdAt" | "updatedAt">;
  setClosingOrder?: Dispatch<SetStateAction<boolean>>;
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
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
          {closingOrder && <LoadingOverlay visible={true} />}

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
          >
            I understand, close order
          </Button>
        </>
      ),
      padding: "lg",
    });
  };

  return (
    <section className="p-5 border-t bg-white/5 border-white/10">
      <OrderTotals order={order || null} />
      <div className="flex justify-between gap-5 mt-5">
        <Button
          variant="primary"
          size="md"
          className="w-full"
          disabled={!order || order.orderLines.length === 0}
          onClick={handleOnProceedToPaymentClick}
        >
          <span className="text-sm!">Proceed to payment</span>
        </Button>
      </div>
    </section>
  );
};

export default OrderSummary;
