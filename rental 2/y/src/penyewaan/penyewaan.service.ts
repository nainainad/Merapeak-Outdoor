import {
  BadRequestException,
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePenyewaanDto } from './dto/create-penyewaan.dto';
import { UpdateStatusPenyewaanDto } from '../status-penyewaan/dto/update-status-penyewaan.dto';
import { UpdatePenyewaanDto } from './dto/update-penyewaan.dto';
import { CustomerService } from 'src/customer/customer.service';
import { StatusLogService } from 'src/status-log/status-log.service';
import { EmailService } from 'src/email/email.service';

@Injectable()
export class PenyewaanService {
  constructor(
    private emailService: EmailService,
    private statusLogService: StatusLogService,
    private readonly prisma: PrismaService,
    private readonly customerService: CustomerService,
  ) {}

  // penyewaan.service.ts

  async create(createPenyewaanDto: CreatePenyewaanDto) {
    const {
      nama,
      noHp,
      email,
      alamat,
      tanggalAmbil,
      jamAmbilBarang,
      durasiPenyewaan,
      detailSewa,
    } = createPenyewaanDto;

    if (!detailSewa || detailSewa.length === 0) {
      throw new BadRequestException('Detail sewa tidak boleh kosong');
    }

    const combinedTanggalAmbil = new Date(
      `${tanggalAmbil}T${jamAmbilBarang}:00`,
    );
    if (isNaN(combinedTanggalAmbil.getTime())) {
      throw new BadRequestException(
        'Format tanggal atau jam ambil tidak valid.',
      );
    }

    // Buat customer baru untuk setiap pemesanan, agar transaksi independen
    const customer = await this.prisma.customer.create({
      data: { nama, noHp, email, alamat },
    });

    // Validasi stok
    for (const item of detailSewa) {
      const alat = await this.prisma.alatCamping.findUnique({
        where: { alatCampingId: item.alatCampingId },
      });

      if (!alat) {
        throw new NotFoundException(
          `Alat ID ${item.alatCampingId} tidak ditemukan`,
        );
      }
      if (alat.stok < item.jumlah) {
        throw new BadRequestException(
          `Stok ${alat.nama} tidak cukup. Sisa: ${alat.stok}, diminta: ${item.jumlah}`,
        );
      }
    }

    // Hitung total biaya
    const detailItems = await Promise.all(
      detailSewa.map(async (item) => {
        const alat = await this.prisma.alatCamping.findUnique({
          where: { alatCampingId: item.alatCampingId },
        });

        if (!alat) {
          throw new NotFoundException(
            `Alat ID ${item.alatCampingId} tidak ditemukan`,
          );
        }

        const hargaSewa = alat.hargaSewaPerHari;
        const totalHarga = hargaSewa * item.jumlah * durasiPenyewaan;

        return {
          alatCampingId: item.alatCampingId,
          jumlah: item.jumlah,
          hargaSewa,
          totalHarga,
        };
      }),
    );
    const totalBiaya = detailItems.reduce((sum, i) => sum + i.totalHarga, 0);

    // Status awal
    let statusAwal = await this.prisma.statusPenyewaan.findFirst({
      where: { urutanProses: 1 },
    });
    if (!statusAwal) {
      statusAwal = await this.prisma.statusPenyewaan.create({
        data: {
          namaStatus: 'Diproses',
          deskripsi: 'Pesanan sedang diproses admin',
          warnaLabel: 'gray',
          isFinal: false,
          urutanProses: 1,
        },
      });
    }

    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const penyewaan = await tx.penyewaan.create({
          data: {
            customerId: customer.customerId,
            nama: nama,
            tanggalAmbil: combinedTanggalAmbil,
            jamAmbilBarang: combinedTanggalAmbil,
            durasiPenyewaan,
            totalBiaya,
            processedByAdmin: false,
            statusId: statusAwal.statusPenyewaanId,
          },
        });

        await Promise.all(
          detailItems.map((item) =>
            tx.detailSewa.create({
              data: {
                penyewaanId: penyewaan.penyewaanId,
                alatCampingId: item.alatCampingId,
                jumlah: item.jumlah,
                hargaSewa: item.hargaSewa,
                totalHarga: item.totalHarga,
              },
            }),
          ),
        );

        // Kurangi stok
        await Promise.all(
          detailSewa.map((item) =>
            tx.alatCamping.update({
              where: { alatCampingId: item.alatCampingId },
              data: { stok: { decrement: item.jumlah } },
            }),
          ),
        );

        return penyewaan;
      });

      const penyewaanLengkap = await this.prisma.penyewaan.findUnique({
        where: { penyewaanId: result.penyewaanId },
        include: {
          status: true,
          DetailSewa: { include: { alatCamping: true } },
          customer: true,
        },
      });

      if (!penyewaanLengkap)
        throw new InternalServerErrorException('Gagal ambil data penyewaan');

      await this.prisma.notifikasi.create({
        data: {
          pesan: `Penyewaan baru dari ${penyewaanLengkap.nama} (${customer.email})`,
          penyewaanId: penyewaanLengkap.penyewaanId,
          adminId: 1, // TODO: sesuaikan dengan admin login
        },
      });

      if (!customer.email) {
        throw new Error(
          'Customer tidak punya email, tidak bisa kirim notifikasi',
        );
      }

      // === Kirim email konfirmasi ===
      if (customer.email) {
        const status = penyewaanLengkap.status?.namaStatus ?? 'Diproses';
        const detailBarang = penyewaanLengkap.DetailSewa.map(
          (detail) => `- ${detail.alatCamping.nama} (${detail.jumlah} pcs)`,
        ).join('\n');

      await this.emailService.sendMail(
        customer.email,
        'Konfirmasi Booking Peralatan Camping',
        `
Halo ${penyewaanLengkap.nama},

Terima kasih sudah booking peralatan camping!

Detail Booking:
- ID Booking: #${penyewaanLengkap.penyewaanId}
- Status: ${status}
- Tanggal Ambil: ${new Date(penyewaanLengkap.tanggalAmbil).toLocaleDateString('id-ID')}
- Jam Ambil: ${new Date(penyewaanLengkap.jamAmbilBarang).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
- Durasi: ${penyewaanLengkap.durasiPenyewaan} hari

Barang:
${detailBarang}

Total Biaya: Rp${totalBiaya.toLocaleString('id-ID')}

Catatan:
- Pesanan sedang diproses tim kami
- Pembayaran COD saat ambil barang
- Bawa identitas diri
- Kami akan hubungi Anda untuk konfirmasi

Terima kasih 🙏
Tim Rental Camping
        `,
        );
      }
      if (process.env.GMAIL_USER) {
        await this.emailService.sendMail(
          process.env.GMAIL_USER,
          '🔔 Ada Pemesanan Baru',
          `
      Halo Admin,

      Ada pemesanan baru dari ${penyewaanLengkap.nama} (${penyewaanLengkap.customer.email}).
      
      Detail:
      - Penyewaan ID: ${penyewaanLengkap.penyewaanId}
      - Status: Pending
      - Total Biaya: Rp${totalBiaya.toLocaleString('id-ID')}
      - Ambil: ${new Date(penyewaanLengkap.tanggalAmbil).toLocaleDateString('id-ID')} 
           jam ${new Date(penyewaanLengkap.jamAmbilBarang).toLocaleTimeString('id-ID')}

      Mohon segera siapkan barang dan tunggu customer datang untuk transaksi.
      `,
        );
      }

      return {
        success: true,
        message: 'Booking berhasil! Tunggu email konfirmasi dari kami.',
        data: penyewaanLengkap,
      };
    } catch (error) {
      console.error('Error creating penyewaan:', error);
      const errorMessage =
        error &&
        typeof error === 'object' &&
        error !== null &&
        'message' in error
          ? (error as { message: string }).message
          : 'Gagal membuat booking';
      throw new BadRequestException(errorMessage);
    }
  }

  async findAll() {
    return this.prisma.penyewaan.findMany({
      include: {
        customer: true,
        status: true,
        DetailSewa: {
          include: {
            alatCamping: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }

  async findOne(penyewaanId: number) {
    const penyewaan = await this.prisma.penyewaan.findUnique({
      where: { penyewaanId },
      include: {
        customer: true,
        status: true,
        DetailSewa: {
          include: {
            alatCamping: true,
          },
        },
      },
    });
    if (!penyewaan) {
      throw new NotFoundException(
        `Penyewaan dengan ID ${penyewaanId} tidak ditemukan`,
      );
    }
    return penyewaan;
  }

  async updateStatus(
    penyewaanId: number,
    dto: UpdateStatusPenyewaanDto,
    adminEmail: string,
  ) {
    const penyewaan = await this.prisma.penyewaan.findUnique({
      where: { penyewaanId },
      include: {
        customer: true, // ✅ biar bisa akses email & nama customer
        DetailSewa: true, // ✅ biar bisa looping alat
      },
    });

    if (!penyewaan) {
      throw new NotFoundException(
        `Penyewaan ID ${penyewaanId} tidak ditemukan`,
      );
    }

    const now = new Date();
    const jakartaTime = new Date(
      now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }),
    );

    // Update status penyewaan
    const updated = await this.prisma.penyewaan.update({
      where: { penyewaanId },
      data: {
        statusId: dto.statusId,
        processedByAdmin: true,
        updatedAt: jakartaTime,
      },
    });

    // Ambil status baru
    const newStatus = await this.prisma.statusPenyewaan.findUnique({
      where: { statusPenyewaanId: dto.statusId },
    });

    // Buat log status
    await this.statusLogService.createLog(
      penyewaanId,
      `Status berubah ke: ${newStatus?.namaStatus || 'Unknown'}`,
      adminEmail,
    );

    // Logic untuk stok dan rentCount
    if (dto.statusId === 2) {
      // ✅ Saat status = 2 (Sedang Disewa) → naikkan rentCount
      for (const item of penyewaan.DetailSewa) {
        await this.prisma.alatCamping.update({
          where: { alatCampingId: item.alatCampingId },
          data: { rentCount: { increment: item.jumlah } },
        });
      }
    } else if (dto.statusId === 3) {
      for (const item of penyewaan.DetailSewa) {
        await this.prisma.alatCamping.update({
          where: { alatCampingId: item.alatCampingId },
          data: {},
        });
      }
    } else if (dto.statusId === 4) {
      for (const item of penyewaan.DetailSewa) {
        await this.prisma.alatCamping.update({
          where: { alatCampingId: item.alatCampingId },
          data: {
            stok: { increment: item.jumlah },
          },
        });
      }
    } else if (dto.statusId === 5) {
      for (const item of penyewaan.DetailSewa) {
        await this.prisma.alatCamping.update({
          where: { alatCampingId: item.alatCampingId },
          data: {
            stok: { increment: item.jumlah },
          },
        });
      }
    }

    // Kirim email notifikasi ke customer
    if (penyewaan.customer?.email) {
      const subject = `Update Status Booking #${penyewaan.penyewaanId}`;
      const message =
        `Halo ${penyewaan.nama},\n\n` +
        `Status booking Anda telah diupdate:\n` +
        `Status: ${newStatus?.namaStatus || 'Unknown'}\n` +
        `${newStatus?.deskripsi || ''}\n\n` +
        `Silakan hubungi kami jika ada pertanyaan.\n\nTerima kasih!`;

      await this.emailService.sendMail(
        penyewaan.customer.email,
        subject,
        message,
      );
    }
    await this.prisma.notifikasi.create({
      data: {
        pesan: `Status penyewaan #${penyewaanId} berubah menjadi ${newStatus?.namaStatus}`,
        penyewaanId: penyewaanId,
        adminId: 1, // TODO: sesuaikan admin login
      },
    });

    return updated;
  }

  async updateFull(
    penyewaanId: number,
    dto: UpdatePenyewaanDto,
    adminEmail: string,
  ) {
    const penyewaan = await this.prisma.penyewaan.findUnique({
      where: { penyewaanId },
      include: {
        customer: true,
        DetailSewa: true,
      },
    });

    if (!penyewaan) {
      throw new NotFoundException(
        `Penyewaan ID ${penyewaanId} tidak ditemukan`,
      );
    }

    const now = new Date();
    const jakartaTime = new Date(
      now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }),
    );

    // Prepare update data
    const updateData: any = {
      updatedAt: jakartaTime,
    };

    // Update KTP photo URL if provided
    if (dto.ktpPhotoUrl !== undefined) {
      updateData.ktpPhotoUrl = dto.ktpPhotoUrl;
    }

    // Update penyewaan nama if provided
    if (dto.nama) {
      updateData.nama = dto.nama;
    }

    // Update customer info if provided (kecuali nama)
    if (dto.noHp || dto.email !== undefined || dto.alamat !== undefined) {
      await this.prisma.customer.update({
        where: { customerId: penyewaan.customerId },
        data: {
          ...(dto.noHp && { noHp: dto.noHp }),
          ...(dto.email !== undefined && { email: dto.email }),
          ...(dto.alamat !== undefined && { alamat: dto.alamat }),
        },
      });
    }

    // Update rental info if provided
    if (dto.tanggalAmbil && dto.jamAmbilBarang) {
      const combinedTanggalAmbil = new Date(
        `${dto.tanggalAmbil}T${dto.jamAmbilBarang}:00`,
      );
      if (!isNaN(combinedTanggalAmbil.getTime())) {
        updateData.tanggalAmbil = combinedTanggalAmbil;
        updateData.jamAmbilBarang = combinedTanggalAmbil;
      }
    }

    if (dto.durasiPenyewaan) {
      updateData.durasiPenyewaan = dto.durasiPenyewaan;
    }

    if (dto.tanggalKembaliActual) {
      const actualReturnDate = new Date(dto.tanggalKembaliActual);
      if (!isNaN(actualReturnDate.getTime())) {
        updateData.tanggalKembaliActual = actualReturnDate;
      }
    }

    // Validate statusId if provided
    if (dto.statusId) {
      const statusExists = await this.prisma.statusPenyewaan.findUnique({
        where: { statusPenyewaanId: dto.statusId },
      });

      if (!statusExists) {
        throw new BadRequestException(
          `Status dengan ID ${dto.statusId} tidak ditemukan`,
        );
      }

      updateData.statusId = dto.statusId;
      updateData.processedByAdmin = true;

      // Handle status change logic (similar to updateStatus)
      const newStatus = statusExists;

      await this.statusLogService.createLog(
        penyewaanId,
        `Status berubah ke: ${newStatus?.namaStatus || 'Unknown'}`,
        adminEmail,
      );

      // Logic untuk stok dan rentCount
      if (dto.statusId === 2) {
        // Saat status = 2 (Sedang Disewa) → naikkan rentCount
        for (const item of penyewaan.DetailSewa) {
          await this.prisma.alatCamping.update({
            where: { alatCampingId: item.alatCampingId },
            data: { rentCount: { increment: item.jumlah } },
          });
        }
      } else if (dto.statusId === 3) {
        // Saat status = 3 (Dikembalikan) → kembalikan stok
        for (const item of penyewaan.DetailSewa) {
          await this.prisma.alatCamping.update({
            where: { alatCampingId: item.alatCampingId },
            data: { stok: { increment: item.jumlah } },
          });
        }
      } else if (dto.statusId === 4) {
        // Saat status = 4 (Dibatalkan) → kembalikan stok
        for (const item of penyewaan.DetailSewa) {
          await this.prisma.alatCamping.update({
            where: { alatCampingId: item.alatCampingId },
            data: { stok: { increment: item.jumlah } },
          });
        }
      }
    }

    // Update penyewaan
    const updated = await this.prisma.penyewaan.update({
      where: { penyewaanId },
      data: updateData,
      include: {
        customer: true,
        status: true,
        DetailSewa: {
          include: {
            alatCamping: true,
          },
        },
      },
    });

    // Send notification
    await this.prisma.notifikasi.create({
      data: {
        pesan: `Penyewaan #${penyewaanId} telah diupdate`,
        penyewaanId: penyewaanId,
        adminId: 1, // TODO: sesuaikan dengan admin login
      },
    });

    return updated;
  }

  async remove(penyewaanId: number) {
    const penyewaan = await this.prisma.penyewaan.findUnique({
      where: { penyewaanId },
      include: {
        DetailSewa: true,
      },
    });

    if (!penyewaan) {
      throw new NotFoundException(
        `Penyewaan dengan ID ${penyewaanId} tidak ditemukan`,
      );
    }

    await Promise.all(
      penyewaan.DetailSewa.map((detail) =>
        this.prisma.alatCamping.update({
          where: { alatCampingId: detail.alatCampingId },
          data: {
            stok: {
              increment: detail.jumlah,
            },
          },
        }),
      ),
    );

    await this.prisma.statusLog.deleteMany({
      where: { penyewaanId: penyewaanId },
    });

    await this.prisma.detailSewa.deleteMany({
      where: { penyewaanId },
    });

    return this.prisma.penyewaan.delete({
      where: { penyewaanId },
    });
  }

  async uploadKtpPhoto(penyewaanId: number, filename: string) {
    const penyewaan = await this.prisma.penyewaan.findUnique({
      where: { penyewaanId },
    });

    if (!penyewaan) {
      throw new NotFoundException(
        `Penyewaan dengan ID ${penyewaanId} tidak ditemukan`,
      );
    }

    const updated = await this.prisma.penyewaan.update({
      where: { penyewaanId },
      data: { ktpPhotoUrl: filename },
    });

    return {
      message: 'Foto KTP berhasil diupload!',
      data: updated,
    };
  }

  async getReports() {
    const totalItems = await this.prisma.detailSewa.aggregate({
      _sum: {
        jumlah: true,
      },
    });

    const top3Items = await this.prisma.detailSewa.groupBy({
      by: ['alatCampingId'],
      _sum: {
        jumlah: true,
      },
      orderBy: {
        _sum: {
          jumlah: 'desc',
        },
      },
      take: 3,
    });

    const detailedTop3 = await Promise.all(
      top3Items.map(async (item) => {
        const alat = await this.prisma.alatCamping.findUnique({
          where: { alatCampingId: item.alatCampingId },
          select: {
            nama: true,
            hargaSewaPerHari: true,
          },
        });
        return {
          ...item,
          namaAlat: alat?.nama,
          hargaSewaPerHari: alat?.hargaSewaPerHari,
        };
      }),
    );

    return {
      totalSemuaBarang: totalItems._sum.jumlah || 0,
      top3BarangPalingLaku: detailedTop3,
    };
  }
}
