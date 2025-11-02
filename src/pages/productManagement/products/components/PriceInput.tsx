import { NumberInput } from "@mantine/core";
import type { UpsertProductFormValues } from "./UpsertProductModal";
import type { UseFormReturnType } from "@mantine/form";
import { omit } from "lodash-es";

interface PriceInputProps {
  form: UseFormReturnType<UpsertProductFormValues>;
  vatRate?: number;
}

const PriceInput = ({ form, vatRate }: PriceInputProps) => {
  return (
    <div className="flex gap-5">
      <NumberInput
        {...omit(form.getInputProps("price"), ["onChange"])}
        label="Price ex. VAT"
        placeholder="0,00"
        hideControls
        leftSection={<span>€</span>}
        onChange={(value) => {
          form.setFieldValue("price", value.toString());
        }}
        decimalScale={2}
        decimalSeparator=","
        fixedDecimalScale
        min={0}
      />

      {vatRate && (
        <NumberInput
          label={`Price incl. ${vatRate}% VAT`}
          placeholder="0,00"
          hideControls
          disabled
          leftSection={<span>€</span>}
          value={
            form.values.price
              ? (Number(form.values.price) * (1 + vatRate / 100)).toFixed(2)
              : ""
          }
          decimalScale={2}
          decimalSeparator=","
          fixedDecimalScale
          min={0}
        />
      )}
    </div>
  );
};

export default PriceInput;
