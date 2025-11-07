import type { Employee } from "../../../types/employee";
import EmployeesGrid from "../views/EmployeesGrid";
import EmployeesTable from "../views/EmployeesTable";
import { LoadingOverlay } from "@mantine/core";
import { VIEW_PREFERENCES } from "../../../constants/viewPreferences";
import { matchSorter } from "match-sorter";
import { readLocalStorageValue } from "@mantine/hooks";
import { useEmployees } from "../../../hooks/useEmployees";

interface EmployeesProps {
  searchTerm: string;
  localStorageKey: string;
}

const Employees = ({ searchTerm, localStorageKey }: EmployeesProps) => {
  const { data: employees, isLoading } = useEmployees();
  const preferredView =
    readLocalStorageValue({ key: localStorageKey }) ?? VIEW_PREFERENCES.GRID;

  const filteredEmployees =
    employees && searchTerm
      ? matchSorter(employees, searchTerm, { keys: ["name"] })
      : employees || [];

  const handleEditClick = (employee: Employee) => {
    console.log("Edit employee:", employee);
  };

  if (isLoading) return <LoadingOverlay />;

  if (preferredView === VIEW_PREFERENCES.GRID) {
    return (
      <EmployeesGrid
        filteredEmployees={filteredEmployees}
        onEditClick={handleEditClick}
      />
    );
  }

  if (preferredView === VIEW_PREFERENCES.TABLE) {
    return (
      <EmployeesTable
        filteredEmployees={filteredEmployees}
        onEditClick={handleEditClick}
      />
    );
  }
};

export default Employees;
