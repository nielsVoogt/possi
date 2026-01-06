import { Button, Progress } from "@mantine/core";
import { collection, doc, setDoc } from "firebase/firestore";
import { generateSeedOrder, getDays } from "../utils/orderSeedUtils";

import type { Order } from "../../../types/order";
import { db } from "../../../firebase";
import { random } from "lodash-es";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useState } from "react";

const SeedOrders = ({
  setLoading,
}: {
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const [percentageCompleted, setPercentageCompleted] = useState(0);

  const upsertOrder = async (order: Order) => {
    if (!companyId) return;

    const orderRef = doc(collection(db, "orders", companyId, "2025"));
    await setDoc(orderRef, {
      ...order,
    });
  };

  const handleOnSeedOrdersClick = () => {
    const days = getDays();

    days.forEach(async (date) => {
      try {
        setLoading(true);
        const orders: Order[] = [];

        [...Array(random(1, 3))].forEach(() => {
          orders.push(generateSeedOrder(date));
        });

        for (const order of orders) {
          await upsertOrder(order);
          setPercentageCompleted(
            (prev) => prev + 100 / (days.length * orders.length)
          );
        }

        showNotification({
          title: "Seeding Complete",
          message: "Seed orders have been added successfully.",
        });
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div className="p-5">
      <div className="flex items-center gap-2">
        <Button variant="primary" onClick={handleOnSeedOrdersClick}>
          Seed Orders
        </Button>
        <div className="flex-1">
          <Progress value={percentageCompleted} />
        </div>
      </div>
    </div>
  );
};

export default SeedOrders;
