import { useEffect, useState } from "react";

import { Button } from "@mantine/core";
import type { Table } from "../../types/table";
import TableList from "./components/TableList";
import UpsertTableModal from "./components/UpsertTableModal";
import { useDisclosure } from "@mantine/hooks";

const ManageTables = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  useEffect(() => {
    if (selectedTable) {
      open();
    }
  }, [selectedTable, open]);

  const handleClose = () => {
    setSelectedTable(null);
    close();
  };

  return (
    <div>
      <Button variant="default" onClick={open}>
        Add table
      </Button>
      <UpsertTableModal
        opened={opened}
        close={handleClose}
        table={selectedTable}
      />
      <TableList onTableSelect={setSelectedTable} />
    </div>
  );
};

export default ManageTables;
