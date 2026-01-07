import { LoadingOverlay } from "@mantine/core";
import SeedEmployees from "./components/SeedEmployees";
import SeedOrders from "./components/SeedOrders";
import SeedProducts from "./components/SeedProducts";
import SeedTables from "./components/SeedTables";
import { useState } from "react";

// Page to seed initial data for a test company
// Not linked anywhere in the app, access via /seed route manually

const Seed = () => {
  const [loading, setLoading] = useState<boolean>(false);

  return (
    <div className="p-5">
      <LoadingOverlay visible={loading} />

      <SeedProducts setLoading={setLoading} />
      <SeedTables setLoading={setLoading} />
      <SeedOrders setLoading={setLoading} />
      <SeedEmployees setLoading={setLoading} />
    </div>
  );
};

export default Seed;
