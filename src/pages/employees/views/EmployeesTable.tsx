import { DataTable, type DataTableColumn } from "mantine-datatable";
import type { Employee } from "../../../types/employee";
import ContextActionButton from "../../../components/buttons/ContextActionButton";
import ResendInviteEmailButton from "../components/ResendInviteEmailButton";

interface EmployeesTableProps {
  filteredEmployees: Employee[];
  // @TODO: IMPLEMENT OR REMOVE THIS
  onEditClick: (employee: Employee) => void;
}

const EmployeesTable = ({
  filteredEmployees,
  onEditClick,
}: EmployeesTableProps) => {
  const columns: DataTableColumn<Employee>[] = [
    { accessor: "name", title: "Name", width: "25%" },
    { accessor: "email", title: "Email", width: "25%" },
    { accessor: "role", title: "Role", width: "25%" },
    {
      accessor: "inviteCode",
      width: "25%",
      title: "Status",
      render: (employee) => (
        <span>{employee.inviteCode ? "Invited" : "Active"}</span>
      ),
    },
    {
      accessor: "",
      textAlign: "right",
      render: (employee: Employee) => (
        <div className="flex items-center justify-end gap-4 whitespace-nowrap">
          {employee.inviteCode && (
            <ResendInviteEmailButton employee={employee} />
          )}

          <ContextActionButton
            variant="EDIT"
            onClick={() => onEditClick(employee)}
            label="Edit"
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        withTableBorder
        borderRadius="md"
        striped
        highlightOnHover
        records={filteredEmployees || []}
        columns={columns}
        onRowClick={({ record }) => onEditClick(record as Employee)}
      />
    </>
  );
};

export default EmployeesTable;
