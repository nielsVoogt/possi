import type { Dispatch, SetStateAction } from "react";

import MEAL_COURSES from "../../../constants/mealCourses";
import type { OrderLine as OrderLineType } from "../../../types/order";
import { SquarePen } from "lucide-react";
import { UnstyledButton } from "@mantine/core";
import { formatPrice } from "../../../utils/formatPrice";
import { useServiceStore } from "../store/serviceStore";

interface OrderLineProps {
  orderLine: OrderLineType;
  onEditOrderLine: Dispatch<SetStateAction<OrderLineType | null>>;
}

const OrderLine = ({ orderLine, onEditOrderLine }: OrderLineProps) => {
  const { setCategoryId, setMealCourse } = useServiceStore();

  const handleOnOrderLineClick = () => {
    if (orderLine.mealCourse && orderLine.mealCourse !== MEAL_COURSES.DRINKS) {
      setMealCourse(orderLine.mealCourse);
    }
    setCategoryId(orderLine.product.categoryId);
  };

  return (
    <>
      <div className="flex items-center justify-center w-6 h-6 leading-6 text-black bg-white rounded-sm">
        {orderLine.quantity}
      </div>
      <div className="grid grid-cols-[1fr_30px] items-center gap-2 border-r border-r-white/20">
        <UnstyledButton className="text-sm" onClick={handleOnOrderLineClick}>
          {orderLine.product.name}
        </UnstyledButton>

        <SquarePen size={14} onClick={() => onEditOrderLine(orderLine)} />
      </div>
      <div className="text-right">{formatPrice(orderLine.product.price)}</div>
    </>
  );
};

export { OrderLine };
