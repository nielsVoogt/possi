import { OrderLine } from "./components/OrderLine";
import type { OrderLine as OrderLineType } from "../../../types/order";
import OrderSummary from "./components/OrderSummary";
import ScrollableContainer from "../components/ScrollableContainer";
import { useCartStore } from "../store/cartStore";
import useOrder from "../hooks/useOrder";
import { useServiceStore } from "../store/serviceStore";

const ServiceCart = () => {
  const { selectedTable } = useServiceStore();
  const { loadingOrder } = useOrder();

  const { order } = useCartStore();

  if (selectedTable?.orderId) {
    return (
      <div className="relative flex flex-col h-full">
        <ScrollableContainer className="flex-1 pb-10" loading={loadingOrder}>
          <ul className="space-y-3">
            {order.orderLines?.map((orderLine: OrderLineType, idx) => (
              <OrderLine key={idx} orderLine={orderLine} />
            ))}
          </ul>
        </ScrollableContainer>
        <OrderSummary order={order} />
      </div>
    );
  }

  return <div>Service Cart Component {selectedTable?.orderId}</div>;
};

export default ServiceCart;
