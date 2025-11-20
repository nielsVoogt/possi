import type { Dispatch, SetStateAction } from "react";

import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import { LoadingOverlay } from "@mantine/core";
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
}

const Tables = ({
  searchTerm,
  setSelectedTable,
  localStorageKey,
}: TablesProps) => {
  const { data: tables, isLoading } = useTables();

  const preferredView =
    readLocalStorageValue({ key: localStorageKey }) ?? VIEW_PREFERENCES.GRID;

  const filteredTables =
    tables && searchTerm
      ? matchSorter(tables, searchTerm, { keys: ["name"] })
      : tables || [];

  if (isLoading) return <LoadingOverlay />;

  if (tables && tables.length === 0) {
    return (
      <EmptyMessage
        heading="No tables found"
        subtitle="Click 'Add table' to create your first table"
      />
    );
  }

  if (preferredView === VIEW_PREFERENCES.GRID) {
    return (
      <TablesGrid
        filteredTables={filteredTables}
        setSelectedTable={setSelectedTable}
      />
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
