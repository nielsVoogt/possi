import { DataTable, type DataTableColumn } from "mantine-datatable";
import type { Employee } from "../../../types/employee";

interface EmployeesTableProps {
  filteredEmployees: Employee[];
  onEditClick: (employee: Employee) => void;
}

const EmployeesTable = ({
  filteredEmployees,
  onEditClick,
}: EmployeesTableProps) => {
  const columns: DataTableColumn<Employee>[] = [
    { accessor: "id", hidden: true },
    { accessor: "name", title: "Name" },
    { accessor: "email", title: "Email" },
    { accessor: "role", title: "Role" },
    {
      accessor: "inviteCode",
      title: "Status",
      render: (employee) => (
        <span>{employee.inviteCode ? "Invited" : "Active"}</span>
      ),
    },
  ];

  return (
    <div>
      <DataTable
        withTableBorder
        borderRadius="md"
        striped
        highlightOnHover
        records={filteredEmployees || []}
        columns={columns}
        onRowClick={({ record }) => onEditClick(record as Employee)}
      />
    </div>
  );
};

export default EmployeesTable;
