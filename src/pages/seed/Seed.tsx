import { Button, Input, LoadingOverlay, Select } from "@mantine/core";

import { tables } from "./data/tables";

import { addProduct } from "../../api/products";
import { createTable } from "../../api/tables";

import { useAuth } from "../../context/useAuth";
import { useState } from "react";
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
} from "./data/products";
import SeedOrders from "./components/SeedOrders";

const Seed = () => {
  const { companyData } = useAuth();
  const [productSeedData, setProductSeedData] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [vatRate, setVatRate] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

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
    <>
      <div className="flex gap-2 p-5">
        <LoadingOverlay visible={loading} />
        <Select data={data} onChange={handleCategorySelect} />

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

      <div className="p-5">
        <Button variant="primary" onClick={handleSeedTableData}>
          Seed tables
        </Button>
      </div>

      <div className="p-5">
        <SeedOrders />
      </div>
    </>
  );
};

const data = [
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

export default Seed;
