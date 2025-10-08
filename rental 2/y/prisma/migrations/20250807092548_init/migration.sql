/*
  Warnings:

  - Added the required column `deskripsi` to the `AlatCamping` table without a default value. This is not possible if the table is not empty.
  - Added the required column `hargaSewaPerHari` to the `AlatCamping` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stok` to the `AlatCamping` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."AlatCamping" ADD COLUMN     "deskripsi" TEXT NOT NULL,
ADD COLUMN     "hargaSewaPerHari" INTEGER NOT NULL,
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "status" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "stok" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "public"."Penyewaan" (
    "id" SERIAL NOT NULL,
    "customerId" INTEGER NOT NULL,
    "tanggalAmbil" TIMESTAMP(3) NOT NULL,
    "tanggalKembaliActual" TIMESTAMP(3),
    "denda" INTEGER NOT NULL DEFAULT 0,
    "totalBiaya" INTEGER NOT NULL,
    "processedByAdmin" TEXT NOT NULL,
    "statusId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Penyewaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StatusPenyewaan" (
    "id" SERIAL NOT NULL,
    "namaStatus" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "warnaLabel" TEXT NOT NULL,
    "isFinal" BOOLEAN NOT NULL DEFAULT false,
    "urutanProses" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StatusPenyewaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DetailSewa" (
    "id" SERIAL NOT NULL,
    "penyewaanId" INTEGER NOT NULL,
    "alatCampingId" INTEGER NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "hargaSewa" INTEGER NOT NULL,
    "totalHarga" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DetailSewa_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StatusPenyewaan_namaStatus_key" ON "public"."StatusPenyewaan"("namaStatus");

-- AddForeignKey
ALTER TABLE "public"."Penyewaan" ADD CONSTRAINT "Penyewaan_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "public"."Customer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Penyewaan" ADD CONSTRAINT "Penyewaan_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "public"."StatusPenyewaan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DetailSewa" ADD CONSTRAINT "DetailSewa_penyewaanId_fkey" FOREIGN KEY ("penyewaanId") REFERENCES "public"."Penyewaan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DetailSewa" ADD CONSTRAINT "DetailSewa_alatCampingId_fkey" FOREIGN KEY ("alatCampingId") REFERENCES "public"."AlatCamping"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
