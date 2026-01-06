import { Button } from "@mantine/core";
import { createInvite } from "../../../api/invite";
import { employees } from "../data/employees";
import { useAuth } from "../../../context/useAuth";

const SeedEmployees = ({
  setLoading,
}: {
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { companyData } = useAuth();

  const handleSeedEmployeesData = async () => {
    if (!companyData) return;
    try {
      setLoading(true);
      for (const employee of employees) {
        await createInvite({
          name: employee.name,
          role: employee.role,
          email: employee.email,
          company: {
            id: companyData.id,
            companyName: companyData.companyName,
          },
        });

        console.log(`Added employee: ${employee.name}`);
      }
    } catch (error) {
      console.error("Error seeding employee data:", error);
    } finally {
      setLoading(false);
      console.log("Employee seeding process completed.");
    }
  };

  return (
    <div className="p-5">
      <Button variant="primary" onClick={handleSeedEmployeesData}>
        Seed employees
      </Button>
    </div>
  );
};

export default SeedEmployees;
