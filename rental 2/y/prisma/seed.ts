import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Seed StatusPenyewaan
  const statuses = [
    {
      namaStatus: 'Diproses',
      deskripsi: 'Pesanan sedang diproses admin',
      warnaLabel: 'gray',
      isFinal: false,
      urutanProses: 1,
    },
    {
      namaStatus: 'Sedang Disewa',
      deskripsi: 'Barang sedang disewa oleh customer',
      warnaLabel: 'blue',
      isFinal: false,
      urutanProses: 2,
    },
    {
      namaStatus: 'Dikembalikan',
      deskripsi: 'Barang telah dikembalikan oleh customer',
      warnaLabel: 'green',
      isFinal: true,
      urutanProses: 3,
    },
    {
      namaStatus: 'Dibatalkan',
      deskripsi: 'Pesanan dibatalkan oleh admin',
      warnaLabel: 'red',
      isFinal: true,
      urutanProses: 4,
    },
    {
      namaStatus: 'Selesai',
      deskripsi: 'Pesanan telah selesai dan barang dikembalikan',
      warnaLabel: 'green',
      isFinal: true,
      urutanProses: 5,
    },
  ];

  for (const status of statuses) {
    await prisma.statusPenyewaan.upsert({
      where: { namaStatus: status.namaStatus },
      update: {},
      create: status,
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
