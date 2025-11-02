import type { Employee } from "../../../types/employee";
import EmployeeTile from "../components/EmployeeTile";

interface EmployeesGridProps {
  filteredEmployees: Employee[];
  onEditClick: (employee: Employee) => void;
}

const EmployeesGrid = ({
  filteredEmployees,
  onEditClick,
}: EmployeesGridProps) => {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4">
      {!!filteredEmployees?.length &&
        filteredEmployees.map((employee: Employee) => (
          <EmployeeTile
            key={employee.email}
            employee={employee}
            onEditClick={() => onEditClick(employee)}
          />
        ))}
    </ul>
  );
};

export default EmployeesGrid;
