import { Button } from "@mantine/core";
import type { OrderLine } from "../../../types/order";
import { formatPrice } from "../../../utils/formatPrice";
import { useCartStore } from "../store/cartStore";
import useOrder from "../hooks/useOrder";
import { useServiceStore } from "../store/serviceStore";

const ServiceCart = () => {
  const { selectedTable } = useServiceStore();
  const { loadingOrder } = useOrder();

  const {
    order,
    removeProductFromCart,
    incrementProductQuantity,
    decrementProductQuantity,
  } = useCartStore();

  if (selectedTable?.orderId) {
    return (
      <div className="text-white">
        {loadingOrder ? (
          <div>Loading order...</div>
        ) : (
          <div>
            {order.orderLines?.map((orderLine: OrderLine, idx) => (
              <div key={idx}>
                {orderLine.quantity}x {orderLine.product.name}
                <strong>{orderLine.product.price}</strong>
                <div>
                  <Button
                    size="xs"
                    onClick={() => removeProductFromCart(orderLine.id!)}
                  >
                    Remove
                  </Button>
                  <Button
                    size="xs"
                    onClick={() => incrementProductQuantity(orderLine.id!)}
                  >
                    +
                  </Button>
                  <Button
                    size="xs"
                    onClick={() => decrementProductQuantity(orderLine.id!)}
                  >
                    -
                  </Button>
                </div>
              </div>
            ))}

            <div>Subtotal: {formatPrice(order.subtotalAmount)}</div>
            <div>VAT: {formatPrice(order.vatAmount)}</div>
            <div>Total: {formatPrice(order.totalAmount)}</div>
          </div>
        )}
      </div>
    );
  }

  return <div>Service Cart Component {selectedTable?.orderId}</div>;
};

export default ServiceCart;
