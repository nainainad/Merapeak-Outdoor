/*
  Warnings:

  - The primary key for the `Admin` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Admin` table. All the data in the column will be lost.
  - The primary key for the `AlatCamping` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `AlatCamping` table. All the data in the column will be lost.
  - The primary key for the `Customer` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Customer` table. All the data in the column will be lost.
  - The primary key for the `DetailSewa` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `DetailSewa` table. All the data in the column will be lost.
  - The primary key for the `KategoriAlat` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `KategoriAlat` table. All the data in the column will be lost.
  - The primary key for the `Penyewaan` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Penyewaan` table. All the data in the column will be lost.
  - The `processedByAdmin` column on the `Penyewaan` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `StatusPenyewaan` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `StatusPenyewaan` table. All the data in the column will be lost.
  - Added the required column `durasiPenyewaan` to the `Penyewaan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `jamAmbilBarang` to the `Penyewaan` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."AlatCamping" DROP CONSTRAINT "AlatCamping_kategoriId_fkey";

-- DropForeignKey
ALTER TABLE "public"."DetailSewa" DROP CONSTRAINT "DetailSewa_alatCampingId_fkey";

-- DropForeignKey
ALTER TABLE "public"."DetailSewa" DROP CONSTRAINT "DetailSewa_penyewaanId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Penyewaan" DROP CONSTRAINT "Penyewaan_customerId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Penyewaan" DROP CONSTRAINT "Penyewaan_statusId_fkey";

-- AlterTable
ALTER TABLE "Admin" DROP CONSTRAINT "Admin_pkey",
DROP COLUMN "id",
ADD COLUMN     "address" TEXT,
ADD COLUMN     "adminId" SERIAL NOT NULL,
ADD COLUMN     "firstName" TEXT,
ADD COLUMN     "gender" TEXT,
ADD COLUMN     "lastName" TEXT,
ADD COLUMN     "phone" TEXT,
ALTER COLUMN "nama" DROP NOT NULL,
ADD CONSTRAINT "Admin_pkey" PRIMARY KEY ("adminId");

-- AlterTable
ALTER TABLE "AlatCamping" DROP CONSTRAINT "AlatCamping_pkey",
DROP COLUMN "id",
ADD COLUMN     "alatCampingId" SERIAL NOT NULL,
ADD COLUMN     "rentCount" INTEGER NOT NULL DEFAULT 0,
ADD CONSTRAINT "AlatCamping_pkey" PRIMARY KEY ("alatCampingId");

-- AlterTable
ALTER TABLE "Customer" DROP CONSTRAINT "Customer_pkey",
DROP COLUMN "id",
ADD COLUMN     "customerId" SERIAL NOT NULL,
ADD CONSTRAINT "Customer_pkey" PRIMARY KEY ("customerId");

-- AlterTable
ALTER TABLE "DetailSewa" DROP CONSTRAINT "DetailSewa_pkey",
DROP COLUMN "id",
ADD COLUMN     "detailSewaId" SERIAL NOT NULL,
ADD CONSTRAINT "DetailSewa_pkey" PRIMARY KEY ("detailSewaId");

-- AlterTable
ALTER TABLE "KategoriAlat" DROP CONSTRAINT "KategoriAlat_pkey",
DROP COLUMN "id",
ADD COLUMN     "kategoriAlatId" SERIAL NOT NULL,
ADD CONSTRAINT "KategoriAlat_pkey" PRIMARY KEY ("kategoriAlatId");

-- AlterTable
ALTER TABLE "Penyewaan" DROP CONSTRAINT "Penyewaan_pkey",
DROP COLUMN "id",
ADD COLUMN     "durasiPenyewaan" INTEGER NOT NULL,
ADD COLUMN     "jamAmbilBarang" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "ktpPhotoUrl" TEXT,
ADD COLUMN     "penyewaanId" SERIAL NOT NULL,
DROP COLUMN "processedByAdmin",
ADD COLUMN     "processedByAdmin" BOOLEAN,
ADD CONSTRAINT "Penyewaan_pkey" PRIMARY KEY ("penyewaanId");

-- AlterTable
ALTER TABLE "StatusPenyewaan" DROP CONSTRAINT "StatusPenyewaan_pkey",
DROP COLUMN "id",
ADD COLUMN     "statusPenyewaanId" SERIAL NOT NULL,
ADD CONSTRAINT "StatusPenyewaan_pkey" PRIMARY KEY ("statusPenyewaanId");

-- CreateTable
CREATE TABLE "StatusLog" (
    "id" SERIAL NOT NULL,
    "penyewaanId" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "changedBy" TEXT,

    CONSTRAINT "StatusLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notifikasi" (
    "id" SERIAL NOT NULL,
    "pesan" TEXT NOT NULL,
    "dibaca" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "penyewaanId" INTEGER,
    "adminId" INTEGER NOT NULL,

    CONSTRAINT "Notifikasi_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "AlatCamping" ADD CONSTRAINT "AlatCamping_kategoriId_fkey" FOREIGN KEY ("kategoriId") REFERENCES "KategoriAlat"("kategoriAlatId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penyewaan" ADD CONSTRAINT "Penyewaan_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("customerId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penyewaan" ADD CONSTRAINT "Penyewaan_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "StatusPenyewaan"("statusPenyewaanId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StatusLog" ADD CONSTRAINT "StatusLog_penyewaanId_fkey" FOREIGN KEY ("penyewaanId") REFERENCES "Penyewaan"("penyewaanId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetailSewa" ADD CONSTRAINT "DetailSewa_penyewaanId_fkey" FOREIGN KEY ("penyewaanId") REFERENCES "Penyewaan"("penyewaanId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetailSewa" ADD CONSTRAINT "DetailSewa_alatCampingId_fkey" FOREIGN KEY ("alatCampingId") REFERENCES "AlatCamping"("alatCampingId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notifikasi" ADD CONSTRAINT "Notifikasi_penyewaanId_fkey" FOREIGN KEY ("penyewaanId") REFERENCES "Penyewaan"("penyewaanId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notifikasi" ADD CONSTRAINT "Notifikasi_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("adminId") ON DELETE RESTRICT ON UPDATE CASCADE;
