import { Badge } from "@mantine/core";
import ContextActionButton from "../../../components/buttons/ContextActionButton";
import DeleteEmployeeButton from "./DeleteEmployeeButton";
import type { Employee } from "../../../types/employee";
import ResendInviteEmailButton from "./ResendInviteEmailButton";

interface EmployeeTileProps {
  employee: Employee;
  onEditClick: () => void;
}

const EmployeeTile = ({ employee, onEditClick }: EmployeeTileProps) => {
  return (
    <li className="w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium ">
            {employee.name}

            {employee.inviteCode && (
              <Badge
                size="xs"
                radius="sm"
                color="green"
                variant="dot"
                className="relative -top-0.75 left-2 "
                classNames={{ label: "font-normal" }}
              >
                INVITED
              </Badge>
            )}
          </h3>
          <p className="text-sm text-white/70">{employee.email}</p>
        </div>
        <div className="shrink-0"></div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <ContextActionButton
            variant="EDIT"
            onClick={onEditClick}
            label="Edit"
          />

          <DeleteEmployeeButton employee={employee} />

          {employee.inviteCode && (
            <ResendInviteEmailButton employee={employee} />
          )}
        </div>
      </div>
    </li>
  );
};

export default EmployeeTile;
