# TODO: Implement Truly Independent Transactions for Orders

## Tasks

- [x] Add nama field to Penyewaan model in schema.prisma.
- [x] Remove unique constraints on email and noHp in Customer model.
- [x] Update penyewaan.service.ts to always create new customer for each order.
- [x] Use create() for customer, not update() or upsert().
- [x] Update emails and responses to use penyewaan.nama.
- [x] Update frontend types to include nama in Penyewaan interface.
- [x] Run prisma migrate dev to apply schema changes.
- [x] Test by creating orders with same email and phone to verify each is independent.
