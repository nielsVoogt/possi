import useOrder from "../hooks/useOrder";
import { useServiceStore } from "../store/serviceStore";

const ServiceCart = () => {
  const { selectedTable } = useServiceStore();
  const { order } = useOrder({ orderId: selectedTable?.orderId });

  if (!selectedTable) {
    return <div>Please select a table to start an order</div>;
  }

  console.log(selectedTable, order);

  if (selectedTable.orderId) {
    return (
      <div>
        Table {selectedTable.name} has an active order (Order ID:{" "}
        {selectedTable.orderId}){JSON.stringify(order)}
        {order && (
          <>
            {order?.orderLines?.map((line, idx) => (
              <div key={idx}>
                {line.product.name} - Quantity: {line.quantity}
              </div>
            ))}
          </>
        )}
      </div>
    );
  }

  return <div>Service Cart Component</div>;
};

export default ServiceCart;
