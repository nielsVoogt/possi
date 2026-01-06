import { Button } from "@mantine/core";
import { createTable } from "../../../api/tables";
import { tables } from "../data/tables";
import { useAuth } from "../../../context/useAuth";

const SeedTables = ({
  setLoading,
}: {
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { companyData } = useAuth();

  const handleSeedTableData = async () => {
    if (!companyData) return;
    try {
      setLoading(true);
      for (const table of tables) {
        await createTable({
          companyId: companyData.id!,
          table: {
            name: table.name,
            capacity: Number(table.capacity),
            location: table.location,
          },
        });

        console.log(`Added table: ${table.name}`);
      }
    } catch (error) {
      console.error("Error seeding table data:", error);
    } finally {
      setLoading(false);
      console.log("Table seeding process completed.");
    }
  };

  return (
    <div className="p-5">
      <Button variant="primary" onClick={handleSeedTableData}>
        Seed tables
      </Button>
    </div>
  );
};

export default SeedTables;
