import EditOrderLine from "./EditOrderLine";
import { OrderLine } from "./OrderLine";
import type { OrderLine as OrderLineType } from "../../../types/order";
import OrderSummary from "./OrderSummary";
import ScrollableContainer from "../components/ScrollableContainer";
import type { Table } from "../../../types/table";
import { UtensilsCrossed } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import useOrder from "../hooks/useOrder";
import { useServiceStore } from "../store/serviceStore";
import { useState } from "react";

const ServiceCart = () => {
  const { selectedTable } = useServiceStore();
  const { loadingOrder } = useOrder();

  const { order } = useCartStore();

  const [orderLineToBeEdited, setOrderLineToBeEdited] =
    useState<OrderLineType | null>(null);

  if (orderLineToBeEdited) {
    return (
      <div className="relative flex flex-col h-full">
        <EditOrderLine
          orderLine={orderLineToBeEdited}
          onBackClick={() => setOrderLineToBeEdited(null)}
        />
      </div>
    );
  }

  if (selectedTable?.orderId) {
    return (
      <div className="relative flex flex-col h-full">
        <ScrollableContainer className="flex-1 pb-10" loading={loadingOrder}>
          {order.orderLines?.length === 0 ? (
            <EmptyMessage selectedTable={selectedTable} />
          ) : (
            <ul className="space-y-3">
              {order.orderLines?.map((orderLine: OrderLineType, idx) => (
                <OrderLine
                  key={idx}
                  orderLine={orderLine}
                  onEditOrderLine={setOrderLineToBeEdited}
                />
              ))}
            </ul>
          )}
        </ScrollableContainer>
        <OrderSummary order={order} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <EmptyMessage selectedTable={selectedTable} />
      <OrderSummary />
    </div>
  );
};

export default ServiceCart;

const EmptyMessage = ({ selectedTable }: { selectedTable: Table | null }) => {
  return (
    <div className="flex items-center justify-center flex-1 p-4">
      <div className="flex flex-col items-center justify-center p-10 ">
        <UtensilsCrossed size={30} className="mb-5" />
        <h2 className="text-lg font-semibold">No items in order</h2>
        <p className="text-center text-white/70">
          Add items to start a order for {selectedTable?.name}
        </p>
      </div>
    </div>
  );
};
