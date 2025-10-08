/*
  Warnings:

  - Added the required column `nama` to the `Penyewaan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Penyewaan" ADD COLUMN     "nama" TEXT;

-- Backfill nama from customer.nama
UPDATE "Penyewaan" SET "nama" = "Customer"."nama" FROM "Customer" WHERE "Penyewaan"."customerId" = "Customer"."customerId";

-- Make nama NOT NULL
ALTER TABLE "Penyewaan" ALTER COLUMN "nama" SET NOT NULL;
