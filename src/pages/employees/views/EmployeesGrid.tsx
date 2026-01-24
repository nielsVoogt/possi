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
  if (filteredEmployees?.length === 0) {
    return (
      <EmptyMessage
        heading="No employees found"
        subtitle="Try adjusting your search or filter to find employees."
      />
    );
  }

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4">
      {filteredEmployees.map((employee: Employee) => (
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
