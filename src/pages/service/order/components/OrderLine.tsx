import { Badge, UnstyledButton } from "@mantine/core";
import type { Dispatch, SetStateAction } from "react";

import { ALLERGENS } from "../../../../constants/allergens";
import MEAL_COURSES from "../../../../constants/mealCourses";
import type { OrderLine as OrderLineType } from "../../../../types/order";
import { SquarePen } from "lucide-react";
import { formatPrice } from "../../../../utils/formatPrice";
import { useServiceStore } from "../../store/serviceStore";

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
      <meter className="flex items-center justify-center w-6 h-6 leading-6 text-black bg-white rounded-sm" data-testid="orderline-quantity">
        {orderLine.quantity}
      </meter>
      <div className="grid grid-cols-[1fr_30px] items-start gap-2 border-r border-r-white/20">
        <UnstyledButton className="text-sm" onClick={handleOnOrderLineClick}>
          <>
            <div
              className="flex items-center h-6 font-medium"
              data-testid="orderline-product-name"
            >
              {orderLine.product.name}
            </div>

            {orderLine.note && (
              <div className="mt-0 text-xs italic text-white/70">
                {orderLine.note}
              </div>
            )}

            {orderLine.omittedAllergens &&
              orderLine.omittedAllergens.length > 0 && (
                <div className="flex gap-1.5 mt-1.5">
                  {orderLine.omittedAllergens.map((allergen, index) => (
                    <Badge key={index} color="red" radius={"sm"} size="xs">
                      {ALLERGENS[allergen as keyof typeof ALLERGENS]}
                    </Badge>
                  ))}
                </div>
              )}
          </>
        </UnstyledButton>

        <SquarePen
          size={14}
          onClick={() => onEditOrderLine(orderLine)}
          className="mt-1.5"
        />
      </div>
      <div className="text-right">{formatPrice(orderLine.product.price)}</div>
    </>
  );
};

export default OrderLine;
