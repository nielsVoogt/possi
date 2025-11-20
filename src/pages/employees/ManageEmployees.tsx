import { Button } from "@mantine/core";
import Employees from "./components/Employees";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import { LOCALSTORAGE_KEYS } from "../../constants/localStorageKeys";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import ViewControl from "../../components/viewControl/ViewControl";
import type { ViewPreference } from "../../types/viewPreference";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

const ManageEmployees = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [, setPreferredView] = useState<ViewPreference | undefined>(undefined);

  return (
    <>
      <PageHeader title="Employees" subtitle="Invite and manage employees">
        <Button variant="primary" onClick={open}>
          Add employee
        </Button>
      </PageHeader>

      {/* {JSON.stringify(import.meta.env.DEV)} */}
      <div className="flex items-center justify-between p-6 border-b border-b-white/20">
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

      <div className="p-6">
        <Employees
          searchTerm={searchTerm}
          localStorageKey={LOCALSTORAGE_KEYS.EMPLOYEES}
        />

        <InviteEmployeeModal opened={opened} close={close} />
      </div>
    </>
  );
};

export default ManageEmployees;
