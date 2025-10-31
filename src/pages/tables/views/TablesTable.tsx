import type { Dispatch, SetStateAction } from "react";

import type { Table } from "../../../types/table";

interface TablesTableProps {
  filteredTables: Table[];
  setSelectedTable: Dispatch<SetStateAction<Table | null>>;
}

const TablesTable = ({
  filteredTables,
  setSelectedTable,
}: TablesTableProps) => {
  console.log("TABLE VIEW RENDERED");
  console.log({ filteredTables, setSelectedTable });
  return <>I AM TABLE</>;
};

export default TablesTable;
