import { AnimatePresence, motion } from "motion/react";

import EditOrderLine from "./EditOrderLine";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import { LoadingOverlay } from "@mantine/core";
import OrderLine from "./OrderLine";
import type { OrderLine as OrderLineType } from "../../../types/order";
import OrderSummary from "./OrderSummary";
import OrderTotals from "../../../components/orderTotals/OrderTotals";
import ProceedToPayment from "./ProceedToPayment";
import ScrollableContainer from "../components/ScrollableContainer";
import { groupBy } from "lodash-es";
import { useCartStore } from "../store/cartStore";
import useOrder from "../hooks/useOrder";
import { useState } from "react";

const ServiceCart = () => {
  const { loadingOrder } = useOrder();
  const { order } = useCartStore();

  const [closingOrder, setClosingOrder] = useState<boolean>(false);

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

  return (
    <div className="relative flex flex-col h-full">
      <ScrollableContainer className="flex-1 pb-10">
        <LoadingOverlay visible={loadingOrder || closingOrder} />
        {order.orderLines?.length === 0 ? (
          <EmptyMessage
            heading="Nothing in the order"
            subtitle="Add items to get started"
          />
        ) : (
          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {Object.entries(orderlinesGroupedByMealCourseType).map(
                ([mealCourse, orderLines]) => (
                  <motion.div
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    key={mealCourse}
                  >
                    <h3 className="p-1 pb-2 font-semibold">{mealCourse}</h3>
                    <ul className="space-y-3">
                      <AnimatePresence initial={false}>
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
                      </AnimatePresence>
                    </ul>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </ul>
        )}
      </ScrollableContainer>

      <section className="p-5 border-t bg-white/5 border-white/10">
        <OrderTotals order={order || null} />
        <div className="flex justify-between gap-5 mt-5">
          <ProceedToPayment order={order} />
        </div>
      </section>
    </div>
  );
};

export default ServiceCart;
