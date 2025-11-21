import { readLocalStorageValue, useDisclosure } from "@mantine/hooks";

import type { Employee } from "../../../types/employee";
import EmployeesGrid from "../views/EmployeesGrid";
import EmployeesTable from "../views/EmployeesTable";
import { LoadingOverlay } from "@mantine/core";
import UpsertEmployeeModal from "./UpsertEmployeeModal";
import { VIEW_PREFERENCES } from "../../../constants/viewPreferences";
import { matchSorter } from "match-sorter";
import { useEmployees } from "../../../hooks/useEmployees";
import { useState } from "react";

interface EmployeesProps {
  searchTerm: string;
  localStorageKey: string;
}

const Employees = ({ searchTerm, localStorageKey }: EmployeesProps) => {
  const { data: employees, isLoading } = useEmployees();
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  const preferredView =
    readLocalStorageValue({ key: localStorageKey }) ?? VIEW_PREFERENCES.GRID;

  const filteredEmployees =
    employees && searchTerm
      ? matchSorter(employees, searchTerm, { keys: ["name"] })
      : employees || [];

  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    open();
  };

  if (isLoading) return <LoadingOverlay />;

  return (
    <div>
      {preferredView === VIEW_PREFERENCES.GRID && (
        <EmployeesGrid
          filteredEmployees={filteredEmployees}
          onEditClick={handleEditClick}
        />
      )}

      {preferredView === VIEW_PREFERENCES.TABLE && (
        <EmployeesTable
          filteredEmployees={filteredEmployees}
          onEditClick={handleEditClick}
        />
      )}

      <UpsertEmployeeModal
        opened={opened}
        close={close}
        employee={selectedEmployee}
      />
    </div>
  );
};

export default Employees;
