import { Button, Input, LoadingOverlay, Select } from "@mantine/core";

import { addProduct } from "../../api/products";
import { seedCategories } from "./data/seed";
import { useAuth } from "../../context/useAuth";
import { useState } from "react";

const Seed = () => {
  const { companyData } = useAuth();
  const [seedData, setSeedData] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [vatRate, setVatRate] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const handleCategorySelect = (value: string | null) => {
    if (value) setSeedData(value);
  };

  const handleSeedData = async () => {
    if (!seedData || !categoryId || !companyData) return;

    try {
      setLoading(true);
      for (const item of JSON.parse(seedData)) {
        await addProduct({
          categoryId,
          name: item.name,
          price: item.price,
          allergens: item.allergens,
          description: item.description,
          companyId: companyData.id!,
          vatRate: vatRate ? parseFloat(vatRate) : undefined,
          isOrderable: item.isOrderable,
        });

        console.log(`Added product: ${item.name}`);
      }
    } catch (error) {
      console.error("Error seeding data:", error);
    } finally {
      setLoading(false);
      console.log("Seeding process completed.");
    }
  };

  return (
    <div className="flex gap-2">
      <LoadingOverlay visible={loading} />
      <Select
        data={seedCategories.map((category, i) => ({
          label: `${seedCategories[i]}`,
          value: JSON.stringify(category),
        }))}
        onChange={handleCategorySelect}
      />

      <Input
        type="text"
        placeholder="Category ID"
        onChange={(e) => setCategoryId(e.target.value)}
      />

      <Input
        type="text"
        placeholder="vatRate"
        onChange={(e) => setVatRate(e.target.value)}
      />

      <Button variant="primary" onClick={handleSeedData}>
        Seed Data
      </Button>
    </div>
  );
};

export default Seed;
