# Order Status

A small TypeScript example that lists orders and prints each order's current status.

## Order statuses

The script demonstrates these statuses:

- Pending
- Processing
- Shipped
- Delivered
- Cancelled

## Requirements

- Node.js 18 or later
- Internet access the first time you use `npx` to download `tsx`

## Run the script

From the project directory, run:

```powershell
npx --yes tsx .\Order_Status.ts
```

The script prints the order ID and status for every entry in the `orders` array in `Order_Status.ts`. Edit that array to add or change example orders.

## Example output

```text
Order ID: 12345 has been updated to status: Shipped
Order ID: 12346 has been updated to status: Cancelled
Order ID: 12347 has been updated to status: Pending
Order ID: 12348 has been updated to status: Processing
Order ID: 12349 has been updated to status: Delivered
```
