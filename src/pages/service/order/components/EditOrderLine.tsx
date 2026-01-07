import { Button, Chip, InputWrapper, Textarea } from "@mantine/core";
import { ChevronLeft, Skull } from "lucide-react";

import { ALLERGENS } from "../../../../constants/allergens";
import type { Allergen } from "../../../../types/allergen";
import type { OrderLine } from "../../../../types/order";
import { formatPrice } from "../../../../utils/formatPrice";
import { modals } from "@mantine/modals";
import { useCartStore } from "../../store/cartStore";
import { useForm } from "@mantine/form";

interface EditOrderLineProps {
  orderLine: OrderLine;
  onBackClick: () => void;
}

const EditOrderLine = ({ orderLine, onBackClick }: EditOrderLineProps) => {
  const { updateOrderLine } = useCartStore();

  const form = useForm({
    initialValues: {
      note: orderLine.note || "",
      omittedAllergens: orderLine.omittedAllergens || [],
    },
  });

  const handleOnAllergenChange = (allergen: Allergen) => {
    const omittedAllergens = form.values.omittedAllergens.includes(allergen)
      ? form.values.omittedAllergens.filter((a) => a !== allergen)
      : [...form.values.omittedAllergens, allergen];
    form.setFieldValue("omittedAllergens", omittedAllergens);
  };

  const handleBackClick = () => {
    if (form.isDirty()) {
      modals.openConfirmModal({
        title: (
          <div className="text-lg font-semibold">You have unsaved changes</div>
        ),
        children: (
          <div className="text-sm">
            Are you sure you want to discard your changes?
          </div>
        ),
        padding: "lg",
        labels: { confirm: "Discard changes", cancel: "Cancel" },
        confirmProps: { color: "red" },
        onConfirm: () => {
          onBackClick();
        },
      });
    } else {
      onBackClick();
    }
  };

  const handleSaveChanges = () => {
    const { note, omittedAllergens } = form.values;
    updateOrderLine(orderLine.id, { note, omittedAllergens });
    onBackClick();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center w-full h-20 px-6 border-b border-white/20">
        <div className="flex items-center w-full gap-4">
          <Button
            variant="primary"
            onClick={handleBackClick}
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

      <div className="flex-1 px-6 py-4 space-y-4">
        <Textarea
          placeholder="E.g. serve mayonaise on the side"
          description="Add notes for this orderline"
          label="Notes or special instructions"
          {...form.getInputProps("note")}
          classNames={{ input: "mt-3" }}
          size="md"
        />
        {orderLine.product.allergens.length > 0 && (
          <InputWrapper
            label="Omit allergens"
            size="md"
            description="Select any allergens to omit from this orderline"
          >
            <ul className="flex gap-2 mt-3">
              {orderLine.product.allergens.map((allergen) => (
                <li key={allergen}>
                  <Chip
                    checked={form.values.omittedAllergens.includes(allergen)}
                    color="red"
                    classNames={{ iconWrapper: "overflow-visible" }}
                    icon={
                      <Skull size={17} className="relative -top-px -left-0.5" />
                    }
                    onChange={() => handleOnAllergenChange(allergen)}
                  >
                    {ALLERGENS[allergen as keyof typeof ALLERGENS]}
                  </Chip>
                </li>
              ))}
            </ul>
          </InputWrapper>
        )}
      </div>

      <section className="p-5 border-t bg-white/5 border-white/10">
        <div className="flex justify-between gap-5">
          <Button
            color="rgba(255, 255, 255, 1)"
            className="shrink-0 min-w-36"
            onClick={handleBackClick}
            variant="light"
            type="button"
            size="md"
          >
            <span className="text-sm">Cancel</span>
          </Button>

          <Button
            disabled={!form.isDirty()}
            className="w-full"
            variant="primary"
            size="md"
            onClick={handleSaveChanges}
          >
            <span className="text-sm!">Save changes</span>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default EditOrderLine;
