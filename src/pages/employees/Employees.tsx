import { Button } from "@mantine/core";
import EmployeesList from "./components/EmployeesList";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import ViewControl from "../../components/viewControl/ViewControl";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

const Employees = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [searchTerm, setSearchTerm] = useState<string>("");

  return (
    <>
      <PageHeader title="Employees" subtitle="Invite and manage employees">
        <Button variant="primary" onClick={open}>
          Add employee
        </Button>
      </PageHeader>

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <SearchField searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <ViewControl />
        </div>

        <EmployeesList searchTerm={searchTerm} />

        <InviteEmployeeModal opened={opened} close={close} />
      </div>
    </>
  );
};

export default Employees;
