import type { Dispatch, SetStateAction } from "react";

import type { OrderLine as OrderLineType } from "../../../types/order";
import { SquarePen } from "lucide-react";
import { formatPrice } from "../../../utils/formatPrice";

interface OrderLineProps {
  orderLine: OrderLineType;
  onEditOrderLine: Dispatch<SetStateAction<OrderLineType | null>>;
}

const OrderLine = ({ orderLine, onEditOrderLine }: OrderLineProps) => {
  return (
    <li className="grid grid-cols-[24px_1fr_80px] w-full gap-3 p-3 transition-colors border rounded-sm bg-white/5 border-white/10">
      <div className="flex items-center justify-center w-6 h-6 leading-6 text-black bg-white rounded-sm">
        {orderLine.quantity}
      </div>
      <div className="grid grid-cols-[1fr_30px] items-center gap-2 border-r border-r-white/20">
        <div className="text-sm">{orderLine.product.name}</div>

        <SquarePen size={14} onClick={() => onEditOrderLine(orderLine)} />
      </div>
      <div className="text-right">{formatPrice(orderLine.product.price)}</div>
    </li>
  );
};

export { OrderLine };
