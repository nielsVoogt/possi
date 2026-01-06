import { Button } from "@mantine/core";
import Employees from "./components/Employees";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import { LOCALSTORAGE_KEYS } from "../../constants/localStorageKeys";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import TabFilter from "../../components/tabFilter/TabFilter";
import ViewControl from "../../components/viewControl/ViewControl";
import type { ViewPreference } from "../../types/viewPreference";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

const ManageEmployees = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [, setPreferredView] = useState<ViewPreference | undefined>(undefined);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  return (
    <>
      <PageHeader title="Employees" subtitle="Invite and manage employees">
        <Button variant="primary" onClick={open}>
          Add employee
        </Button>
      </PageHeader>

      <div className="flex flex-col h-[calc(100vh-96px)]">
        <div className="flex items-center justify-between p-5 border-b border-b-white/20">
          <SearchField
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search employees..."
          />
          <ViewControl
            localStorageKey={LOCALSTORAGE_KEYS.EMPLOYEES}
            setPreferredView={setPreferredView}
          />
        </div>

        <TabFilter
          setSelected={setSelectedRole}
          selected={selectedRole}
          tabs={["Admin", "Service", "Kitchen"]}
        />

        <div className="relative flex-1">
          <Employees
            searchTerm={searchTerm}
            localStorageKey={LOCALSTORAGE_KEYS.EMPLOYEES}
            selectedRole={selectedRole}
          />

          <InviteEmployeeModal opened={opened} close={close} />
        </div>
      </div>
    </>
  );
};

export default ManageEmployees;
