import type { Dispatch, SetStateAction } from "react";

import { Button } from "@mantine/core";
import type { Order } from "../../../types/order";
import { closeOrder } from "../../../api/orders";
import { formatPrice } from "../../../utils/formatPrice";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useServiceStore } from "../store/serviceStore";

interface OrderSummaryProps {
  order?: Omit<Order, "createdAt" | "updatedAt">;
  setClosingOrder?: Dispatch<SetStateAction<boolean>>;
}

const OrderSummary = ({ order, setClosingOrder }: OrderSummaryProps) => {
  const { companyData } = useAuth();
  const { setSelectedTable } = useServiceStore();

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

      modals.closeAll();

      showNotification({
        title: "Success",
        message: "Order has been successfully closed.",
        color: "green",
      });

      setSelectedTable(null);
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
