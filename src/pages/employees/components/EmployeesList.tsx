import type { Employee } from "../../../types/employee";
import { LoadingOverlay } from "@mantine/core";
import { ROLES } from "../../../types/roles";
import useEmployees from "../hooks/useEmployees";

const EmployeesList = () => {
  const { employees, loading } = useEmployees();

  const filteredEmployees = employees?.filter(
    (employee: Employee) => employee.role !== ROLES.ADMIN
  );

  return (
    <div>
      <h1>Employees:</h1>
      <LoadingOverlay visible={loading} />
      {filteredEmployees.length === 0 && <div>No employees yet.</div>}

      {!!filteredEmployees.length &&
        filteredEmployees.map((employee: Employee) => (
          <div key={employee.userId}>
            <div>{employee.name}</div>
            <div>{employee.email}</div>
            <div>{employee.userId === "" && "INVITED"}</div>
          </div>
        ))}
    </div>
  );
};

export default EmployeesList;
