import { Button, LoadingOverlay, SegmentedControl } from "@mantine/core";
import { deleteOrder, updateOrder } from "../../../api/orders";

import { ChevronLeft } from "lucide-react";
import MEAL_COURSES from "../../../constants/mealCourses";
import segmentedControlClasses from "../../../styles/modules/SegmentedControl.module.css";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";
import { useState } from "react";

const OrderViewHeader = () => {
  const { selectedTable, setSelectedTable, mealCourse, setMealCourse } =
    useServiceStore();
  const { companyData } = useAuth();
  const { order, clearCart } = useCartStore();

  const [loading, setLoading] = useState<boolean>(false);

  if (!selectedTable) {
    return null;
  }

  const handleOnBackClick = async () => {
    if (selectedTable?.orderId && companyData?.id) {
      setLoading(true);

      await updateOrder({
        companyId: companyData?.id,
        orderId: selectedTable.orderId,
        order,
      });

      if (order.orderLines.length === 0 && selectedTable.id) {
        await deleteOrder({
          companyId: companyData.id,
          orderId: selectedTable.orderId,
          tableId: selectedTable.id,
        });
      }
    }

    setSelectedTable(null);
    setLoading(false);
    setMealCourse(MEAL_COURSES.STARTER);
    clearCart();
  };

  return (
    <>
      <LoadingOverlay visible={loading} />
      <div className="flex items-center justify-between h-20 px-4 border-b border-white/20">
        <div className="flex items-center gap-4">
          <Button
            variant="primary"
            onClick={handleOnBackClick}
            className="flex items-center justify-center w-10 h-10 p-0"
          >
            <ChevronLeft />
          </Button>
          <div className="leading-none">
            <h2 className="text-xl font-medium">{selectedTable.name}</h2>
            <div className="text-sm opacity-70">
              Seats {selectedTable.capacity}
            </div>
          </div>
        </div>

        <SegmentedControl
          classNames={{
            ...segmentedControlClasses,
          }}
          data={[MEAL_COURSES.STARTER, MEAL_COURSES.MAIN, MEAL_COURSES.DESSERT]}
          withItemsBorders={false}
          onChange={(value) => setMealCourse(value as typeof mealCourse)}
          value={mealCourse}
        />
      </div>
    </>
  );
};

export default OrderViewHeader;
