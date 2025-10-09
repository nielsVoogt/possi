import { Button } from "@mantine/core";
import type { Employee } from "../../../types/company";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import { useDisclosure } from "@mantine/hooks";
import useEmployees from "./hooks/useEmployees";

const Users = () => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <div>
      <Button variant="default" onClick={open}>
        Open modal
      </Button>
      <InviteEmployeeModal opened={opened} close={close} />
      <EmployeesList />
    </div>
  );
};

const EmployeesList = () => {
  const { employees } = useEmployees();

  return (
    <div>
      <h1>Employees:</h1>
      {employees?.map((employee: Employee) => (
        <div key={employee.userId}>
          <div>{employee.name}</div>
          <div>{employee.userId === "" && "INVITED"}</div>
        </div>
      ))}
    </div>
  );
};

export default Users;
