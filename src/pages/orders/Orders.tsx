import { addDoc, collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";

import { db } from "../../firebase";

const Orders = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [order, setOrder] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  const productsCollectionRef = collection(db, "products");
  const ordersCollectionRef = collection(db, "orders");

  const getProducts = async () => {
    const data = await getDocs(productsCollectionRef);
    setProducts(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    getProducts();
  }, []);

  const addToOrder = (product: any) => {
    setOrder([...order, product]);
    setTotal(total + product.price);
  };

  const handlePlaceOrder = async () => {
    await addDoc(ordersCollectionRef, {
      items: order,
      total,
      createdAt: new Date(),
    });
    setOrder([]);
    setTotal(0);
  };

  return (
    <div className="page-container">
      <h2>Orders</h2>
      <div className="order-container">
        <div className="product-list">
          <h3>Products</h3>
          {products.map((product) => (
            <div
              key={product.id}
              className="product-item"
              onClick={() => addToOrder(product)}
            >
              <p>{product.name}</p>
              <p>${product.price}</p>
            </div>
          ))}
        </div>
        <div className="order-summary">
          <h3>Order Summary</h3>
          {order.map((item, index) => (
            <div key={index} className="order-item">
              <p>{item.name}</p>
              <p>${item.price}</p>
            </div>
          ))}
          <div className="order-total">
            <p>Total:</p>
            <p>${total}</p>
          </div>
          <button onClick={handlePlaceOrder} disabled={order.length === 0}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Orders;
