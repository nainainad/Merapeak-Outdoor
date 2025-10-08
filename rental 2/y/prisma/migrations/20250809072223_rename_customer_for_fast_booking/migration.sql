/*
  Warnings:

  - You are about to drop the column `password` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `Customer` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "password",
DROP COLUMN "role",
ALTER COLUMN "email" DROP NOT NULL,
ALTER COLUMN "alamat" DROP NOT NULL;
