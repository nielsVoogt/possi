import { LoadingOverlay, ScrollArea } from "@mantine/core";
import { readLocalStorageValue, useDisclosure } from "@mantine/hooks";

import type { Employee } from "../../../types/employee";
import EmployeesGrid from "../views/EmployeesGrid";
import EmployeesTable from "../views/EmployeesTable";
import UpsertEmployeeModal from "./UpsertEmployeeModal";
import { VIEW_PREFERENCES } from "../../../constants/viewPreferences";
import { matchSorter } from "match-sorter";
import { useEmployees } from "../../../hooks/useEmployees";
import { useState } from "react";

interface EmployeesProps {
  searchTerm: string;
  localStorageKey: string;
  selectedRole: string | null;
}

const Employees = ({
  searchTerm,
  localStorageKey,
  selectedRole,
}: EmployeesProps) => {
  const { data: employees, isLoading } = useEmployees();
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  const preferredView =
    readLocalStorageValue({ key: localStorageKey }) ?? VIEW_PREFERENCES.GRID;

  const employeesByRole = selectedRole
    ? employees?.filter(
        (employee) => employee.role === selectedRole.toUpperCase()
      )
    : employees;

  const filteredEmployees =
    employeesByRole && searchTerm
      ? matchSorter(employeesByRole ?? [], searchTerm, { keys: ["name"] })
      : employeesByRole || [];

  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    open();
  };

  if (isLoading) return <LoadingOverlay />;

  return (
    <>
      {preferredView === VIEW_PREFERENCES.GRID && (
        <ScrollArea
          className="absolute top-0 bottom-0 left-0 right-0 overflow-x-hidden"
          type="always"
          h="100%"
        >
          <div className="p-5">
            <EmployeesGrid
              filteredEmployees={filteredEmployees}
              onEditClick={handleEditClick}
            />
          </div>
        </ScrollArea>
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
    </>
  );
};

export default Employees;
