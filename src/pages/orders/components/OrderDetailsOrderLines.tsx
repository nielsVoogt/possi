import { ALLERGENS } from "../../../constants/allergens";
import { Badge } from "@mantine/core";
import type { OrderLine } from "../../../types/order";
import { formatPrice } from "../../../utils/formatPrice";
import groupBy from "lodash-es/groupBy";

const OrderDetailsOrderLines = ({
  orderLines,
}: {
  orderLines?: OrderLine[];
}) => {
  if (!orderLines || orderLines.length === 0) {
    return null;
  }

  return (
    <ul className="mt-4 space-y-4">
      {Object.entries(groupBy(orderLines, (line) => line.mealCourse)).map(
        ([mealCourse, orderLines]) => (
          <div key={mealCourse} className="mb-5">
            <h3 className="pb-2 font-semibold ">{mealCourse}</h3>
            <ul className="space-y-2">
              {orderLines.map((orderLine) => (
                <li
                  className="grid grid-cols-[24px_1fr_80px] w-full gap-3 text-sm"
                  key={orderLine.id}
                >
                  <>
                    <div>{orderLine.quantity}x</div>
                    <div>
                      <div className="leading-snug">
                        <div className="flex items-center">
                          {orderLine.product.name}
                        </div>

                        {orderLine.addedBy && (
                          <div className="text-xs text-white/70">
                            added by {orderLine.addedBy.name}
                          </div>
                        )}
                      </div>

                      {orderLine.note && (
                        <div className="mt-0 text-xs italic text-white/70">
                          {orderLine.note}
                        </div>
                      )}

                      {orderLine.omittedAllergens &&
                        orderLine.omittedAllergens.length > 0 && (
                          <div className="flex gap-1.5 mt-1.5">
                            {orderLine.omittedAllergens.map(
                              (allergen, index) => (
                                <Badge
                                  key={index}
                                  color="red"
                                  radius={"sm"}
                                  size="xs"
                                >
                                  {
                                    ALLERGENS[
                                      allergen as keyof typeof ALLERGENS
                                    ]
                                  }
                                </Badge>
                              )
                            )}
                          </div>
                        )}
                    </div>
                    <div className="text-right">
                      {formatPrice(orderLine.product.price)}
                    </div>
                  </>
                </li>
              ))}
            </ul>
          </div>
        )
      )}
    </ul>
  );
};

export default OrderDetailsOrderLines;
