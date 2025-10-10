import type { Employee } from "../../../types/company";
import { LoadingOverlay } from "@mantine/core";
import { ROLES } from "../../../types/roles";
import useEmployees from "../hooks/useEmployees";

const EmployeesList = () => {
  const { employees, loading } = useEmployees();

  return (
    <div>
      <h1>Employees:</h1>
      <LoadingOverlay visible={loading} />

      {employees.length === 0 && <div>No employees found.</div>}

      {employees
        .filter((employee: Employee) => employee.role !== ROLES.ADMIN)
        ?.map((employee: Employee) => (
          <div key={employee.userId}>
            <div>{employee.name}</div>
            <div>{employee.userId === "" && "INVITED"}</div>
          </div>
        ))}
    </div>
  );
};

export default EmployeesList;
