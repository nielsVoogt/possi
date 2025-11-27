import { Button, Textarea } from "@mantine/core";

import { ChevronLeft } from "lucide-react";
import type { OrderLine } from "../../../types/order";
import { formatPrice } from "../../../utils/formatPrice";

interface EditOrderLineProps {
  orderLine: OrderLine;
  onBackClick: () => void;
}

const EditOrderLine = ({ orderLine, onBackClick }: EditOrderLineProps) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center w-full h-20 px-6 border-b border-white/20">
        <div className="flex items-center w-full gap-4">
          <Button
            variant="primary"
            onClick={() => onBackClick()}
            className="flex items-center justify-center w-10 h-10 p-0 shrink-0"
          >
            <ChevronLeft />
          </Button>
          <div className="w-full leading-none">
            <h2 className="text-xl font-medium">{orderLine.product.name}</h2>
            <div className="flex justify-between">
              <div className="text-sm opacity-70">{orderLine.quantity}x</div>
              <div className="font-medium">
                {formatPrice(orderLine.product.price)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-4">
        <Textarea
          label="Notes or special instructions"
          placeholder="E.g. extra spicy, etc."
          size="md"
        />

        {orderLine.product.allergens.map((allergen) => (
          <div key={allergen} className="mt-2 text-sm opacity-70">
            • {allergen}
          </div>
        ))}
      </div>

      <section className="p-5 border-t bg-white/5 border-white/10">
        <div className="flex justify-between gap-5">
          <Button variant="light" size="md" className="shrink-0 min-w-36">
            <span className="text-sm!">Cancel</span>
          </Button>

          <Button variant="primary" size="md" className="w-full ">
            <span className="text-sm!">Save changes</span>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default EditOrderLine;
