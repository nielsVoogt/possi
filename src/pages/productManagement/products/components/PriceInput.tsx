import { NumberInput } from "@mantine/core";
import type { UpsertProductFormValues } from "./UpsertProductModal";
import type { UseFormReturnType } from "@mantine/form";
import { omit } from "lodash-es";

interface PriceInputProps {
  form: UseFormReturnType<UpsertProductFormValues>;
  vatRate?: number;
}

const PriceInput = ({ form, vatRate = 0 }: PriceInputProps) => {
  const priceExclVat = Number(form.values.price) / 100 || 0;
  const priceInclVat = vatRate
    ? +(priceExclVat * (1 + vatRate / 100)).toFixed(2)
    : priceExclVat;

  const handlePriceExclVatChange = (value: string | number | null) => {
    const newValue = Math.round((Number(value) || 0) * 100);
    form.setFieldValue("price", newValue.toString());
  };

  const handlePriceInclVatChange = (value: string | number | null) => {
    const newIncl = Number(value) || 0;
    const newExcl = +(newIncl / (1 + vatRate / 100)).toFixed(2);
    form.setFieldValue("price", Math.round(newExcl * 100).toString());
  };

  return (
    <div className="flex gap-5">
      <NumberInput
        {...omit(form.getInputProps("price"), ["onChange", "value"])}
        label="Price ex. VAT"
        placeholder="0,00"
        hideControls
        leftSection={<span>€</span>}
        value={priceExclVat}
        onChange={handlePriceExclVatChange}
        decimalScale={2}
        decimalSeparator=","
        fixedDecimalScale
        min={0}
      />

      {vatRate > 0 && (
        <NumberInput
          label={`Price incl. ${vatRate}% VAT`}
          placeholder="0,00"
          hideControls
          leftSection={<span>€</span>}
          value={priceInclVat}
          onChange={handlePriceInclVatChange}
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
