import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function formatOrmasRecord(
  item: {
    id: string;
    userId: string | null;
    namaOrmas: string;
    singkatan: string | null;
    jenisOrmas: string;
    kategori: string | null;
    alamatSekretariat: string;
    kelurahanDesa: string | null;
    distrik: string;
    kabupaten: string;
    provinsi: string;
    kodePos: string | null;
    teleponKantor: string | null;
    emailResmi: string | null;
    nomorAktaNotaris: string | null;
    namaNotaris: string | null;
    npwpOrmas: string | null;
    tanggalTerbitSkt: string | null;
    masaBerlakuSkt: string | null;
    statusSkt: string;
    websiteSosmed: string | null;
    visiMisi: string | null;
    tujuanOrganisasi: string | null;
    tanggalPendirian: string | null;
    nomorSkt: string | null;
    createdAt: Date;
  },
  ketua: string,
  teleponUser: string | null | undefined,
  emailUser: string | null | undefined,
  latestPengajuan?: {
    status?: string | null;
    nomorRegistrasi?: string | null;
    nomorTiket?: string | null;
  } | null
) {
  const cleanDistrik = item.distrik || 'Mimika Baru';
  const fullAddress = item.alamatSekretariat
    ? `${item.alamatSekretariat}, Distrik ${cleanDistrik}`
    : `Distrik ${cleanDistrik}`;

  let statusSk = 'Aktif';
  if (item.statusSkt === 'Proses Perpanjangan') statusSk = 'Perpanjangan';
  else if (item.statusSkt === 'Kadaluarsa') statusSk = 'Kadaluarsa';
  else if (item.statusSkt === 'Menunggu Verifikasi') statusSk = 'Menunggu Verifikasi';

  const isResmi =
    item.statusSkt === 'Aktif' ||
    item.statusSkt === 'Resmi' ||
    Boolean(item.nomorSkt) ||
    latestPengajuan?.status === 'resmi' ||
    latestPengajuan?.status === 'disetujui';

  const statusPublik: 'Resmi' | 'Dalam Proses' = isResmi ? 'Resmi' : 'Dalam Proses';
  const nomorSkt =
    item.nomorSkt ||
    latestPengajuan?.nomorRegistrasi ||
    latestPengajuan?.nomorTiket ||
    'Dalam Verifikasi';

  const tglDaftar =
    item.tanggalPendirian ||
    new Date(item.createdAt).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return {
    id: item.id,
    userId: item.userId,
    namaOrmas: item.namaOrmas,
    nama: item.namaOrmas,
    singkatan: item.singkatan || '',
    jenisOrmas: item.jenisOrmas || 'ORMAS',
    jenis: item.jenisOrmas || 'ORMAS',
    kategori: item.kategori || item.jenisOrmas || 'Lembaga Swadaya Masyarakat',
    ketuaUmum: ketua,
    ketua: ketua,
    alamat: fullAddress,
    alamatSekretariat: item.alamatSekretariat,
    distrik: cleanDistrik,
    kodePos: item.kodePos || '99910',
    telepon: item.teleponKantor || teleponUser || '-',
    email: item.emailResmi || emailUser || '-',
    statusSk,
    status: statusPublik,
    nomorSk: nomorSkt,
    noSkt: nomorSkt,
    tanggalBerlaku: item.masaBerlakuSkt || '-',
    tanggalDaftar: tglDaftar,
    alamatSekretariatMurni: item.alamatSekretariat,
    kelurahanDesa: item.kelurahanDesa || '-',
    kabupaten: item.kabupaten || 'Kabupaten Mimika',
    provinsi: item.provinsi || 'Papua Tengah',
    nomorAktaNotaris: item.nomorAktaNotaris || '-',
    namaNotaris: item.namaNotaris || '-',
    npwpOrmas: item.npwpOrmas || '-',
    tanggalTerbitSkt: item.tanggalTerbitSkt || '-',
    masaBerlakuSkt: item.masaBerlakuSkt || '-',
    statusSkt: item.statusSkt || statusSk,
    websiteSosmed: item.websiteSosmed || '-',
    visiMisi: item.visiMisi || '-',
    tujuanOrganisasi: item.tujuanOrganisasi || '-',
    tanggalPendirian: item.tanggalPendirian || tglDaftar,
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const email = searchParams.get('email');

    let whereClause: Record<string, unknown> = {};
    if (userId && email) {
      const cleanEmail = email.toLowerCase().trim();
      whereClause = {
        OR: [
          { userId: userId },
          { emailResmi: cleanEmail },
          { user: { email: cleanEmail } },
        ],
      };
    } else if (userId) {
      whereClause = {
        OR: [{ userId: userId }, { user: { id: userId } }],
      };
    } else if (email) {
      const cleanEmail = email.toLowerCase().trim();
      whereClause = {
        OR: [{ emailResmi: cleanEmail }, { user: { email: cleanEmail } }],
      };
    }

    const list = await prisma.ormas.findMany({
      where: whereClause,
      include: {
        user: true,
        pengurus: true,
        pengajuan: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const formatted = list.map((item) => {
      const ketua =
        item.pengurus.find((p) => p.jabatan === 'Ketua Umum')?.nama ||
        item.pengurus[0]?.nama ||
        item.user?.nama ||
        '-';
      return formatOrmasRecord(
        item,
        ketua,
        item.user?.telepon,
        item.user?.email,
        item.pengajuan[0] || null
      );
    });

    return NextResponse.json({ success: true, data: formatted });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error fetching ormas list:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data ormas', error: message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const namaOrmas = (body.namaOrmas || body.nama || '').trim();
    if (!namaOrmas) {
      return NextResponse.json(
        { success: false, message: 'Nama Organisasi wajib diisi' },
        { status: 400 }
      );
    }

    const cleanDistrik = body.distrik ? String(body.distrik).replace(/^Distrik\s+/i, '').trim() : 'Mimika Baru';
    const ketuaUmum = (body.ketuaUmum || body.ketua || '').trim();
    const statusSkt = body.statusSkt || 'Aktif';
    const nomorSkt =
      body.nomorSkt?.trim() ||
      (statusSkt === 'Aktif'
        ? `220/${Math.floor(100 + Math.random() * 899)}/KESBANGPOL/${new Date().getFullYear()}`
        : null);

    const created = await prisma.ormas.create({
      data: {
        userId: body.userId || null,
        namaOrmas,
        singkatan: body.singkatan?.trim() || null,
        jenisOrmas: body.jenisOrmas || body.jenis || 'ORMAS',
        kategori: body.kategori || body.jenisOrmas || 'Sosial Kemasyarakatan',
        nomorAktaNotaris: body.nomorAktaNotaris?.trim() || null,
        namaNotaris: body.namaNotaris?.trim() || null,
        tanggalPendirian:
          body.tanggalPendirian?.trim() ||
          new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }),
        npwpOrmas: body.npwpOrmas?.trim() || null,
        alamatSekretariat:
          body.alamatSekretariat?.trim() || body.alamat?.trim() || 'Kabupaten Mimika',
        kelurahanDesa: body.kelurahanDesa?.trim() || null,
        distrik: cleanDistrik,
        kodePos: body.kodePos?.trim() || '99910',
        teleponKantor: body.telepon?.trim() || body.teleponKantor?.trim() || null,
        emailResmi: body.email?.trim() || body.emailResmi?.trim() || null,
        nomorSkt,
        masaBerlakuSkt: body.masaBerlakuSkt?.trim() || null,
        statusSkt,
      },
    });

    if (ketuaUmum) {
      await prisma.pengurus.create({
        data: {
          ormasId: created.id,
          nama: ketuaUmum,
          nik: `910901${Math.floor(1000000000 + Math.random() * 9000000000)}`,
          jabatan: 'Ketua Umum',
          telepon: created.teleponKantor || '-',
          alamat: created.alamatSekretariat,
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Data Ormas berhasil ditambahkan ke database',
        data: formatOrmasRecord(created, ketuaUmum || '-', null, null, null),
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error creating ormas:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal menambahkan data ormas', error: message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      id,
      ormasId,
      userEmail,
      previousNamaOrmas,
      namaOrmas,
      namaSingkat,
      singkatan,
      jenisOrganisasi,
      jenisOrmas,
      alamat,
      alamatSekretariat,
      kodePos,
      telepon,
    } = body;

    const targetId = ormasId || id;
    const cleanEmail = userEmail?.toLowerCase().trim();
    const newNama = namaOrmas?.trim();
    const newSingkatan = (namaSingkat ?? singkatan)?.trim();
    const newJenis = (jenisOrganisasi ?? jenisOrmas)?.trim();
    const newAlamat = (alamatSekretariat ?? alamat)?.trim();
    const newKodePos = kodePos?.trim();
    const newTelepon = telepon?.trim();

    const existing = await prisma.ormas.findFirst({
      where: targetId
        ? { id: targetId }
        : cleanEmail
        ? { emailResmi: cleanEmail }
        : previousNamaOrmas
        ? { namaOrmas: previousNamaOrmas }
        : { namaOrmas: newNama },
    });

    if (!existing) {
      return NextResponse.json({
        success: true,
        message: 'Metadata diperbarui secara lokal',
        data: null,
      });
    }

    const updated = await prisma.ormas.update({
      where: { id: existing.id },
      data: {
        namaOrmas: newNama || existing.namaOrmas,
        singkatan: newSingkatan !== undefined ? newSingkatan || null : existing.singkatan,
        jenisOrmas: newJenis || existing.jenisOrmas,
        alamatSekretariat:
          newAlamat !== undefined ? newAlamat || existing.alamatSekretariat : existing.alamatSekretariat,
        kodePos: newKodePos !== undefined ? newKodePos || existing.kodePos : existing.kodePos,
        teleponKantor: newTelepon !== undefined ? newTelepon || existing.teleponKantor : existing.teleponKantor,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Metadata organisasi berhasil diperbarui di database',
      data: updated,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error updating ormas metadata:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal memperbarui metadata ormas', error: message },
      { status: 500 }
    );
  }
}
