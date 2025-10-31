import type { Employee } from "../../../types/employee";
import EmployeeTile from "./EmployeeTile";
import { LoadingOverlay } from "@mantine/core";
import { matchSorter } from "match-sorter";
import { useEmployees } from "../../../hooks/useEmployees";

const EmployeesList = ({ searchTerm }: { searchTerm: string }) => {
  const { data: employees, isLoading } = useEmployees();

  const filteredEmployees = employees
    ? matchSorter(employees, searchTerm, {
        keys: ["name"],
      })
    : [];

  const handleEditClick = (employee: Employee) => {
    console.log("Edit employee:", employee);
  };

  if (isLoading) return <LoadingOverlay visible={isLoading} />;

  return (
    <div>
      {filteredEmployees?.length === 0 && <div>No employees yet.</div>}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4">
        {!!filteredEmployees?.length &&
          filteredEmployees.map((employee: Employee) => (
            <EmployeeTile
              key={employee.email}
              employee={employee}
              onEditClick={() => handleEditClick(employee)}
            />
          ))}
      </div>
    </div>
  );
};

export default EmployeesList;
