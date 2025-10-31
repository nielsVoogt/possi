import { Button } from "@mantine/core";
import Employees from "./components/Employees";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import ViewControl from "../../components/viewControl/ViewControl";
import type { ViewPreference } from "../../types/preferences";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

const LOCALSTORAGE_KEY = "employees-view";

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

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <SearchField
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search employees..."
          />
          <ViewControl
            localStorageKey={LOCALSTORAGE_KEY}
            setPreferredView={setPreferredView}
          />
        </div>

        <Employees searchTerm={searchTerm} localStorageKey={LOCALSTORAGE_KEY} />

        <InviteEmployeeModal opened={opened} close={close} />
      </div>
    </>
  );
};

export default ManageEmployees;
