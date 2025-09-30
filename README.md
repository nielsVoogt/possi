### POSSI

#### Point Of Sales MVP

Stack:

- Firebase
- Tailwind
- React
- Typescript
- Mantine

## ROLES

#### admin

- Manage tables

  ```
  {
    id,
    number,
    maxCustomers,
  }
  ```

- Manage employees

  ```
  {
    id,
    name,
    role
  }
  ```

- Manage product categories

  ```
  {
    id,
    name,
    color,
    vatRate,
    productCount
  }

  ```

- Manage products

  ```
  {
    id,
    name,
    price,
    vatRate,
    categoryId,
    allergens,
    description,
  }
  ```

- View orders
  ```
  {
     id,
     table,
     note,
     items: [
       {
        productId
        name
        qty
        subtotal
        vat
        total
        addedBy
        allergens
        note
      }
     ],
     total
     subtotal
     tax
     payment: {
      paymentMethod
      cashierId,
     }
     timestamp
  }
  ```
