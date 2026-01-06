import { useEffect, useState } from "react";

import { Button } from "@mantine/core";
import { LOCALSTORAGE_KEYS } from "../../constants/localStorageKeys";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import TabFilter from "../../components/tabFilter/TabFilter";
import type { Table } from "../../types/table";
import Tables from "./components/Tables";
import UpsertTableModal from "./components/UpsertTableModal";
import ViewControl from "../../components/viewControl/ViewControl";
import type { ViewPreference } from "../../types/viewPreference";
import { useDisclosure } from "@mantine/hooks";
import { useTables } from "../../hooks/useTables";

const ManageTables = () => {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [opened, { open: openUpsertTableModal, close: closeUpsertTableModal }] =
    useDisclosure(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [, setPreferredView] = useState<ViewPreference | undefined>(undefined);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const { tableLocations } = useTables();

  useEffect(() => {
    if (selectedTable) {
      openUpsertTableModal();
    }
  }, [selectedTable, openUpsertTableModal]);

  const handleOpenAddTableClick = () => {
    setSelectedTable(null);
    openUpsertTableModal();
  };

  return (
    <>
      <PageHeader title="Tables" subtitle="Manage your tables">
        <Button variant="primary" onClick={handleOpenAddTableClick}>
          Add table
        </Button>
      </PageHeader>

      <div className="flex flex-col h-[calc(100vh-96px)]">
        <div className="flex items-center justify-between p-5 border-b border-b-white/20">
          <SearchField
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search tables..."
          />
          <ViewControl
            localStorageKey={LOCALSTORAGE_KEYS.TABLES}
            setPreferredView={setPreferredView}
          />
        </div>

        <TabFilter
          setSelected={setSelectedLocation}
          selected={selectedLocation}
          tabs={tableLocations}
        />

        <div className="relative flex-1">
          <Tables
            searchTerm={searchTerm}
            localStorageKey={LOCALSTORAGE_KEYS.TABLES}
            setSelectedTable={setSelectedTable}
            selectedLocation={selectedLocation}
          />

          <UpsertTableModal
            opened={opened}
            close={closeUpsertTableModal}
            table={selectedTable}
          />
        </div>
      </div>
    </>
  );
};

export default ManageTables;
