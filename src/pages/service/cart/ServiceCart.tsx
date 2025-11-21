import { AnimatePresence, motion } from "motion/react";

import EditOrderLine from "./EditOrderLine";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import { OrderLine } from "./OrderLine";
import type { OrderLine as OrderLineType } from "../../../types/order";
import OrderSummary from "./OrderSummary";
import ScrollableContainer from "../components/ScrollableContainer";
import { groupBy } from "lodash-es";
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

  const orderlinesGroupedByMealCourseType = groupBy(
    order.orderLines,
    (line) => line.mealCourse
  );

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
            <EmptyMessage
              heading="Nothing in the order"
              subtitle="Add items to get started"
            />
          ) : (
            <ul className="space-y-3">
              {Object.entries(orderlinesGroupedByMealCourseType).map(
                ([mealCourse, orderLines]) => (
                  <div key={mealCourse}>
                    <h3>{mealCourse}</h3>
                    <AnimatePresence initial={false}>
                      <ul className="space-y-3">
                        {orderLines.map((orderLine) => (
                          <motion.li
                            className="grid grid-cols-[24px_1fr_80px] w-full gap-3 p-3 transition-colors border rounded-sm bg-white/5 border-white/10"
                            transition={{ duration: 0.15, ease: "easeOut" }}
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            key={orderLine.id}
                          >
                            <OrderLine
                              orderLine={orderLine}
                              onEditOrderLine={setOrderLineToBeEdited}
                            />
                          </motion.li>
                        ))}
                      </ul>
                    </AnimatePresence>
                  </div>
                )
              )}
            </ul>
          )}
        </ScrollableContainer>
        <OrderSummary order={order} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <EmptyMessage
        heading="No Order"
        className="m-4"
        subtitle={
          <>
            Add items to start a order for{" "}
            <span className="font-semibold">{selectedTable?.name}</span>
          </>
        }
      />
      <OrderSummary />
    </div>
  );
};

export default ServiceCart;
