import type { Employee } from "../../../types/employee";
import EmployeeTile from "../components/EmployeeTile";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";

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
      {!!filteredEmployees?.length ? (
        filteredEmployees.map((employee: Employee) => (
          <EmployeeTile
            key={employee.email}
            employee={employee}
            onEditClick={() => onEditClick(employee)}
          />
        ))
      ) : (
        <EmptyMessage
          heading="No employees found"
          subtitle="No employees found for this role"
        />
      )}
    </ul>
  );
};

export default EmployeesGrid;
