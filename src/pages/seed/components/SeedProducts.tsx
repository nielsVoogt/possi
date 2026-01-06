import { Button, Input, Select } from "@mantine/core";
import {
  beers,
  burgers,
  classics,
  cocktails,
  coffeesAndTeas,
  desserts,
  pasta,
  pizzas,
  seafood,
  softDrinks,
  wrapsAndBowls,
} from "../data/products";

import { addProduct } from "../../../api/products";
import { useAuth } from "../../../context/useAuth";
import { useState } from "react";

const SeedProducts = ({
  setLoading,
}: {
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { companyData } = useAuth();
  const [productSeedData, setProductSeedData] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [vatRate, setVatRate] = useState<string | null>(null);

  const handleCategorySelect = (value: string | null) => {
    if (value) setProductSeedData(value);
  };

  const handleSeedProductData = async () => {
    if (!productSeedData || !categoryId || !companyData) return;

    try {
      setLoading(true);
      for (const item of JSON.parse(productSeedData)) {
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
    <div className="flex gap-2 p-5">
      <Select data={categorySelectData} onChange={handleCategorySelect} />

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

      <Button variant="primary" onClick={handleSeedProductData}>
        Seed Data
      </Button>
    </div>
  );
};

export default SeedProducts;

const categorySelectData = [
  { label: "Beers", value: JSON.stringify(beers) },
  { label: "Burgers", value: JSON.stringify(burgers) },
  { label: "Cocktails", value: JSON.stringify(cocktails) },
  { label: "Coffees and Teas", value: JSON.stringify(coffeesAndTeas) },
  { label: "Classics", value: JSON.stringify(classics) },
  { label: "Pasta", value: JSON.stringify(pasta) },
  { label: "Pizzas", value: JSON.stringify(pizzas) },
  { label: "Seafood", value: JSON.stringify(seafood) },
  { label: "Soft Drinks", value: JSON.stringify(softDrinks) },
  { label: "Wraps and Bowls", value: JSON.stringify(wrapsAndBowls) },
  { label: "Desserts", value: JSON.stringify(desserts) },
];
