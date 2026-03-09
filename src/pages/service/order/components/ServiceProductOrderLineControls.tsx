import { MinusIcon, PlusIcon } from "lucide-react";

import MEAL_COURSES from "../../../../constants/mealCourses";
import type { OrderLine } from "../../../../types/order";
import type { Product } from "../../../../types/product";
import { UnstyledButton } from "@mantine/core";
import { clsx } from "clsx";
import { useAuth } from "../../../../context/useAuth";
import { useCartStore } from "../../store/cartStore";
import { useCategories } from "../../../../hooks/useCategories";
import { useServiceStore } from "../../store/serviceStore";

const ServiceProductOrderLineControls = ({ product }: { product: Product }) => {
  const { currentEmployee } = useAuth();
  const { mealCourse, categoryId } = useServiceStore();
  const { getActiveCategoryById } = useCategories();
  const isDrinksCategory = getActiveCategoryById(categoryId!)?.isDrinksCategory;

  const {
    order,
    incrementProductQuantity,
    decrementProductQuantity,
    addProductToCart,
  } = useCartStore();

  const orderLine = order.orderLines.find(
    (orderline: OrderLine) =>
      orderline.product.id === product.id &&
      (orderline.mealCourse === mealCourse || isDrinksCategory),
  );

  const handleOnPlusClick = async () => {
    console.log("moving on to increment/add");

    if (orderLine && orderLine.id) {
      incrementProductQuantity(
        orderLine.id,
        isDrinksCategory ? MEAL_COURSES.DRINKS : mealCourse,
      );
    } else {
      await addProductToCart({
        product,
        quantity: 1,
        mealCourse: isDrinksCategory ? MEAL_COURSES.DRINKS : mealCourse,
        employee: currentEmployee!, // Employee will always be defined here
      });
    }
  };

  // @TODO: add user feedback and hover effects, feels bland and unresponsive currently

  return (
    <div className="grid grid-cols-[repeat(3,32px)] items-center gap-1.5">
      <UnstyledButton
        className="flex items-center justify-center w-8 h-8 bg-black rounded-sm"
        onClick={() => handleOnPlusClick()}
        data-testid="plus-button"
      >
        <PlusIcon size={15} />
      </UnstyledButton>

      <meter
        data-testid="quantity-meter"
        className={clsx(
          "flex items-center justify-center w-8 h-8  rounded-sm",
          !orderLine || orderLine.quantity === 0
            ? "bg-white/10"
            : "bg-white text-black",
        )}
      >
        {orderLine?.quantity ?? 0}
      </meter>

      <UnstyledButton
        className="flex items-center justify-center w-8 h-8 bg-black rounded-sm"
        onClick={() => orderLine && decrementProductQuantity(orderLine.id!)}
        data-testid="minus-button"
      >
        <MinusIcon size={15} />
      </UnstyledButton>
    </div>
  );
};

export default ServiceProductOrderLineControls;
