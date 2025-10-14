import type { Employee } from "../../../types/employee";
import { LoadingOverlay } from "@mantine/core";
import { ROLES } from "../../../types/roles";
import { useAuth } from "../../../context/useAuth";
import { useEmployees } from "../../../hooks/useEmployees";

const EmployeesList = () => {
  const { companyData } = useAuth();
  const { data: employees, isLoading } = useEmployees(companyData?.id);

  const filteredEmployees =
    employees?.filter((employee: Employee) => employee.role !== ROLES.ADMIN) ||
    [];

  if (isLoading) return <LoadingOverlay visible={isLoading} />;

  return (
    <div>
      <h1>Employees:</h1>
      {filteredEmployees.length === 0 && <div>No employees yet.</div>}

      {!!filteredEmployees.length &&
        filteredEmployees.map((employee: Employee) => (
          <div key={employee.email}>
            <div>{employee.name}</div>
            <div>{employee.email}</div>
            <div>{employee.userId === "" && "INVITED"}</div>
          </div>
        ))}
    </div>
  );
};

export default EmployeesList;
