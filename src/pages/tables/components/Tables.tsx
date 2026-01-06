import type { Dispatch, SetStateAction } from "react";
import { LoadingOverlay, ScrollArea } from "@mantine/core";

import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import type { Table } from "../../../types/table";
import TablesGrid from "../views/TablesGrid";
import TablesTable from "../views/TablesTable";
import { VIEW_PREFERENCES } from "../../../constants/viewPreferences";
import { matchSorter } from "match-sorter";
import { readLocalStorageValue } from "@mantine/hooks";
import { useTables } from "../../../hooks/useTables";

interface TablesProps {
  searchTerm: string;
  setSelectedTable: Dispatch<SetStateAction<Table | null>>;
  localStorageKey: string;
  selectedLocation: string | null;
}

const Tables = ({
  searchTerm,
  setSelectedTable,
  localStorageKey,
  selectedLocation,
}: TablesProps) => {
  const { tables, isLoading } = useTables();

  const preferredView =
    readLocalStorageValue({ key: localStorageKey }) ?? VIEW_PREFERENCES.GRID;

  const tablesByLocation = selectedLocation
    ? tables?.filter((table) => table.location === selectedLocation)
    : tables;

  const filteredTables =
    tables && searchTerm
      ? matchSorter(tablesByLocation ?? [], searchTerm, { keys: ["name"] })
      : tablesByLocation || [];

  if (isLoading) return <LoadingOverlay />;

  if (tables && tables.length === 0) {
    return (
      <div className="p-5">
        <EmptyMessage
          heading="No tables found"
          subtitle="Click 'Add table' to create your first table"
        />
      </div>
    );
  }

  if (preferredView === VIEW_PREFERENCES.GRID) {
    return (
      <ScrollArea
        className="absolute top-0 bottom-0 left-0 right-0 overflow-x-hidden"
        type="always"
        h="100%"
      >
        <div className="p-5">
          <TablesGrid
            filteredTables={filteredTables}
            setSelectedTable={setSelectedTable}
          />
        </div>
      </ScrollArea>
    );
  }

  if (preferredView === VIEW_PREFERENCES.TABLE) {
    return (
      <TablesTable
        filteredTables={filteredTables}
        setSelectedTable={setSelectedTable}
      />
    );
  }
};

export default Tables;
