import { DataTable, type DataTableColumn } from "mantine-datatable";
import type { Employee } from "../../../types/employee";
import ContextActionButton from "../../../components/buttons/ContextActionButton";
import ResendInviteEmailButton from "../components/ResendInviteEmailButton";
import DeleteEmployeeButton from "../components/DeleteEmployeeButton";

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
    { accessor: "name", title: "Name", width: "20%" },
    { accessor: "email", title: "Email", width: "20%" },
    { accessor: "role", title: "Role", width: "20%" },
    {
      accessor: "inviteCode",
      width: "20%",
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
            <span className="pr-4 border-r border-r-white/20">
              <ResendInviteEmailButton employee={employee} />
            </span>
          )}

          <ContextActionButton
            variant="EDIT"
            onClick={() => onEditClick(employee)}
            label="Edit"
          />

          <DeleteEmployeeButton employee={employee} />
        </div>
      ),
    },
  ];

  return (
    <div className="absolute top-0 bottom-0 left-0 right-0 p-5">
      <DataTable
        withTableBorder
        borderRadius="md"
        striped
        highlightOnHover
        records={filteredEmployees || []}
        columns={columns}
      />
    </div>
  );
};

export default EmployeesTable;
