-- CreateTable
CREATE TABLE "KategoriAlat" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "deskripsi" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KategoriAlat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlatCamping" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "kategoriId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AlatCamping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "KategoriAlat_nama_key" ON "KategoriAlat"("nama");

-- AddForeignKey
ALTER TABLE "AlatCamping" ADD CONSTRAINT "AlatCamping_kategoriId_fkey" FOREIGN KEY ("kategoriId") REFERENCES "KategoriAlat"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
