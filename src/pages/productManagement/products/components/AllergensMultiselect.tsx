import {
  CheckIcon,
  Combobox,
  Group,
  Input,
  Pill,
  PillsInput,
  useCombobox,
} from "@mantine/core";

import { ALLERGENS } from "../../../../constants/allergens";
import type { UpsertProductFormValues } from "./UpsertProductModal";
import type { UseFormReturnType } from "@mantine/form";

interface AllergensMultiselectProps {
  form: UseFormReturnType<UpsertProductFormValues>;
}

const AllergensMultiselect = ({ form }: AllergensMultiselectProps) => {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
    onDropdownOpen: () => combobox.updateSelectedOptionIndex("active"),
  });

  const handleValueSelect = (val: string) =>
    form.setFieldValue("allergens", (current) =>
      current.includes(val)
        ? current.filter((v) => v !== val)
        : [...current, val]
    );

  const handleValueRemove = (val: string) =>
    form.setFieldValue("allergens", (current) =>
      current.filter((v) => v !== val)
    );

  const values = form.values.allergens.map((allergen) => (
    <Pill
      key={allergen}
      withRemoveButton
      variant="filled"
      radius="sm"
      onRemove={() => handleValueRemove(allergen)}
      classNames={{
        root: "rounded-[3px] bg-black text-white",
        label: "!leading-[20px]",
      }}
    >
      {ALLERGENS[allergen as keyof typeof ALLERGENS]}
    </Pill>
  ));

  const options = Object.keys(ALLERGENS).map((allergen) => (
    <Combobox.Option
      value={allergen}
      key={allergen}
      active={form.values.allergens.includes(allergen)}
    >
      <Group gap="sm">
        {form.values.allergens.includes(allergen) ? (
          <CheckIcon size={12} />
        ) : null}
        <span>{ALLERGENS[allergen as keyof typeof ALLERGENS]}</span>
      </Group>
    </Combobox.Option>
  ));

  return (
    <Combobox store={combobox} onOptionSubmit={handleValueSelect} withinPortal>
      <Combobox.DropdownTarget>
        <PillsInput pointer onClick={() => combobox.toggleDropdown()}>
          <Pill.Group>
            {values.length > 0 ? (
              values
            ) : (
              <Input.Placeholder>Pick one or more allergens</Input.Placeholder>
            )}

            <Combobox.EventsTarget>
              <PillsInput.Field
                type="hidden"
                onBlur={() => combobox.closeDropdown()}
                onKeyDown={(event) => {
                  if (
                    event.key === "Backspace" &&
                    form.values.allergens.length > 0
                  ) {
                    event.preventDefault();
                    handleValueRemove(
                      form.values.allergens[form.values.allergens.length - 1]
                    );
                  }
                }}
              />
            </Combobox.EventsTarget>
          </Pill.Group>
        </PillsInput>
      </Combobox.DropdownTarget>

      <Combobox.Dropdown>
        <Combobox.Options mah={200} style={{ overflowY: "auto" }}>
          {options}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default AllergensMultiselect;
