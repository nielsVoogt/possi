import {
  CheckIcon,
  Combobox,
  Group,
  Pill,
  PillsInput,
  useCombobox,
} from "@mantine/core";

import type { UpsertTableFormValues } from "./UpsertTableModal";
import type { UseFormReturnType } from "@mantine/form";
import uniq from "lodash-es/uniq";
import { useState } from "react";
import { useTables } from "../../../hooks/useTables";

const LocationInput = ({
  form,
}: {
  form: UseFormReturnType<UpsertTableFormValues>;
}) => {
  const { data: tables } = useTables();

  const existingTableLocations = uniq(
    tables?.map((table) => table.location)
  ) as string[];

  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
    onDropdownOpen: () => combobox.updateSelectedOptionIndex("active"),
  });

  const [search, setSearch] = useState<string>("");
  const [data, setData] = useState<string[]>(
    existingTableLocations.length ? existingTableLocations : []
  );
  const [value, setValue] = useState<string[]>(
    form.values.location !== "" ? [form.values.location] : []
  );

  const exactOptionMatch = data.some((item) => item === search);

  const handleValueSelect = (val: string) => {
    setSearch("");

    if (val === "$create") {
      setData((current) => [...current, search]);
      setValue((current) => [...current, search]);
    } else {
      setValue((current) =>
        current.includes(val)
          ? current.filter((v) => v !== val)
          : [...current, val]
      );
    }
    combobox.closeDropdown();

    form.setFieldValue("location", val === "$create" ? search : val);
  };

  const handleValueRemove = (val: string) => {
    setValue((current) => current.filter((v) => v !== val));
    form.setFieldValue(
      "location",
      value.length === 1 && value[0] === val ? "" : value[0]
    );
  };

  const values = value.map((item) => (
    <Pill
      key={item}
      withRemoveButton
      onRemove={() => handleValueRemove(item)}
      radius={"sm"}
      classNames={{
        root: "bg-black text-white",
        label: "leading-none pl-0.5 pr-0.5 py-1",
      }}
    >
      {item}
    </Pill>
  ));

  const options = data
    ? data
        .filter((item) =>
          item?.toLowerCase().includes(search.trim().toLowerCase())
        )
        .map((item) => {
          if (!item) return null;
          return (
            <Combobox.Option
              value={item}
              key={item}
              active={value.includes(item)}
              disabled={value.length >= 1 && !value.includes(item)}
            >
              <Group gap="sm">
                {value.includes(item) ? <CheckIcon size={12} /> : null}
                <span>{item}</span>
              </Group>
            </Combobox.Option>
          );
        })
    : null;

  return (
    <Combobox
      store={combobox}
      onOptionSubmit={handleValueSelect}
      withinPortal={true}
    >
      <Combobox.DropdownTarget>
        <PillsInput onClick={() => combobox.openDropdown()}>
          <Pill.Group>
            {values}

            <Combobox.EventsTarget>
              <PillsInput.Field
                onFocus={() => combobox.openDropdown()}
                onBlur={() => combobox.closeDropdown()}
                value={search}
                placeholder={
                  !value.length ? "Search or create a new location" : ""
                }
                onChange={(event) => {
                  combobox.updateSelectedOptionIndex();
                  if (value.length >= 1) return;
                  setSearch(event.currentTarget.value);
                }}
                onKeyDown={(event) => {
                  if (
                    event.key === "Backspace" &&
                    search.length === 0 &&
                    value.length > 0
                  ) {
                    event.preventDefault();
                    handleValueRemove(value[value.length - 1]);
                  }
                }}
              />
            </Combobox.EventsTarget>
          </Pill.Group>
        </PillsInput>
      </Combobox.DropdownTarget>

      <Combobox.Dropdown>
        <Combobox.Options>
          {options}

          {!exactOptionMatch && search.trim().length > 0 && (
            <Combobox.Option value="$create">+ Create {search}</Combobox.Option>
          )}

          {exactOptionMatch &&
            search.trim().length > 0 &&
            options?.length === 0 && (
              <Combobox.Empty>Nothing found</Combobox.Empty>
            )}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default LocationInput;
