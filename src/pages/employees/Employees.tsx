import { Button } from "@mantine/core";
import EmployeesList from "./components/EmployeesList";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import { useDisclosure } from "@mantine/hooks";

const Employees = () => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <div>
      <Button variant="default" onClick={open}>
        Invite employee
      </Button>
      <InviteEmployeeModal opened={opened} close={close} />
      <EmployeesList />
    </div>
  );
};

export default Employees;
