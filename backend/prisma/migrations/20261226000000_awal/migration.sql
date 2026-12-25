-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "peran_tim" AS ENUM ('ADMIN', 'LAB', 'KONTEN');

-- CreateEnum
CREATE TYPE "zona" AS ENUM ('BORAKS', 'FORMALIN');

-- CreateEnum
CREATE TYPE "metode_baca" AS ENUM ('LAB', 'MAGENTA');

-- CreateEnum
CREATE TYPE "kategori" AS ENUM ('TIDAK_TERINDIKASI', 'MERAGUKAN', 'TERINDIKASI', 'TIDAK_DIKENALI');

-- CreateEnum
CREATE TYPE "kelompok_data" AS ENUM ('KALIBRASI', 'UJI');

-- CreateTable
CREATE TABLE "profil" (
    "id" UUID NOT NULL,
    "nama_tampilan" VARCHAR(60),
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profil_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anggota_tim" (
    "profil_id" UUID NOT NULL,
    "peran" "peran_tim" NOT NULL,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "anggota_tim_pkey" PRIMARY KEY ("profil_id")
);

-- CreateTable
CREATE TABLE "hasil_uji" (
    "id" UUID NOT NULL,
    "profil_id" UUID NOT NULL,
    "versi_id" UUID NOT NULL,
    "makanan" VARCHAR(60) NOT NULL,
    "diuji_pada" TIMESTAMPTZ(3) NOT NULL,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "hasil_uji_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pembacaan_zona" (
    "hasil_id" UUID NOT NULL,
    "zona" "zona" NOT NULL,
    "kategori" "kategori" NOT NULL,
    "skor" SMALLINT NOT NULL,
    "jarak" SMALLINT,
    "rgb_asli" SMALLINT[],
    "rgb" SMALLINT[],

    CONSTRAINT "pembacaan_zona_pkey" PRIMARY KEY ("hasil_id","zona")
);

-- CreateTable
CREATE TABLE "versi_kalibrasi" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kode" VARCHAR(40) NOT NULL,
    "tervalidasi" BOOLEAN NOT NULL DEFAULT false,
    "catatan" TEXT,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diterbitkan_pada" TIMESTAMPTZ(3),

    CONSTRAINT "versi_kalibrasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aturan_zona" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "versi_id" UUID NOT NULL,
    "zona" "zona" NOT NULL,
    "metode" "metode_baca" NOT NULL,
    "satuan" VARCHAR(40) NOT NULL,
    "sumber" TEXT NOT NULL,
    "batas_bawah" SMALLINT NOT NULL,
    "batas_atas" SMALLINT NOT NULL,
    "jarak_maks" SMALLINT NOT NULL,

    CONSTRAINT "aturan_zona_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "titik_kalibrasi" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "aturan_id" UUID NOT NULL,
    "kadar" DECIMAL(10,3) NOT NULL,
    "skor" SMALLINT NOT NULL,
    "lab" DECIMAL(6,2)[],
    "magenta" DECIMAL(5,2),
    "rgb" SMALLINT[],

    CONSTRAINT "titik_kalibrasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pengaturan_aplikasi" (
    "id" SMALLINT NOT NULL DEFAULT 1,
    "kalibrasi_aktif_id" UUID NOT NULL,
    "diperbarui_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pengaturan_aplikasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "batch_strip" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kode" VARCHAR(40) NOT NULL,
    "dibuat_tgl" DATE NOT NULL,
    "catatan" TEXT,
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "batch_strip_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "strip_uji" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "batch_id" UUID NOT NULL,
    "zona" "zona" NOT NULL,
    "kadar" DECIMAL(10,3) NOT NULL,
    "satuan" VARCHAR(40) NOT NULL,
    "ulangan" SMALLINT NOT NULL,
    "kelompok" "kelompok_data" NOT NULL,

    CONSTRAINT "strip_uji_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "foto_lab" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "strip_id" UUID NOT NULL,
    "hp" VARCHAR(60) NOT NULL,
    "cahaya" VARCHAR(40) NOT NULL,
    "menit_baca" DECIMAL(5,1) NOT NULL,
    "rgb_asli" SMALLINT[],
    "rgb" SMALLINT[],
    "dibuat_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "foto_lab_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "artikel_edukasi" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" VARCHAR(80) NOT NULL,
    "judul" VARCHAR(120) NOT NULL,
    "isi" TEXT NOT NULL,
    "sumber" TEXT NOT NULL,
    "urutan" SMALLINT NOT NULL DEFAULT 0,
    "terbit" BOOLEAN NOT NULL DEFAULT false,
    "diperbarui_pada" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "artikel_edukasi_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "hasil_uji_profil_id_diuji_pada_idx" ON "hasil_uji"("profil_id", "diuji_pada" DESC);

-- CreateIndex
CREATE INDEX "hasil_uji_versi_id_idx" ON "hasil_uji"("versi_id");

-- CreateIndex
CREATE UNIQUE INDEX "versi_kalibrasi_kode_key" ON "versi_kalibrasi"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "aturan_zona_versi_id_zona_key" ON "aturan_zona"("versi_id", "zona");

-- CreateIndex
CREATE UNIQUE INDEX "titik_kalibrasi_aturan_id_kadar_key" ON "titik_kalibrasi"("aturan_id", "kadar");

-- CreateIndex
CREATE INDEX "pengaturan_aplikasi_kalibrasi_aktif_id_idx" ON "pengaturan_aplikasi"("kalibrasi_aktif_id");

-- CreateIndex
CREATE UNIQUE INDEX "batch_strip_kode_key" ON "batch_strip"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "strip_uji_batch_id_zona_kadar_satuan_ulangan_key" ON "strip_uji"("batch_id", "zona", "kadar", "satuan", "ulangan");

-- CreateIndex
CREATE INDEX "foto_lab_strip_id_idx" ON "foto_lab"("strip_id");

-- CreateIndex
CREATE UNIQUE INDEX "artikel_edukasi_slug_key" ON "artikel_edukasi"("slug");

-- CreateIndex
CREATE INDEX "artikel_edukasi_terbit_urutan_idx" ON "artikel_edukasi"("terbit", "urutan");

-- AddForeignKey
ALTER TABLE "anggota_tim" ADD CONSTRAINT "anggota_tim_profil_id_fkey" FOREIGN KEY ("profil_id") REFERENCES "profil"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hasil_uji" ADD CONSTRAINT "hasil_uji_profil_id_fkey" FOREIGN KEY ("profil_id") REFERENCES "profil"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hasil_uji" ADD CONSTRAINT "hasil_uji_versi_id_fkey" FOREIGN KEY ("versi_id") REFERENCES "versi_kalibrasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembacaan_zona" ADD CONSTRAINT "pembacaan_zona_hasil_id_fkey" FOREIGN KEY ("hasil_id") REFERENCES "hasil_uji"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aturan_zona" ADD CONSTRAINT "aturan_zona_versi_id_fkey" FOREIGN KEY ("versi_id") REFERENCES "versi_kalibrasi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "titik_kalibrasi" ADD CONSTRAINT "titik_kalibrasi_aturan_id_fkey" FOREIGN KEY ("aturan_id") REFERENCES "aturan_zona"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pengaturan_aplikasi" ADD CONSTRAINT "pengaturan_aplikasi_kalibrasi_aktif_id_fkey" FOREIGN KEY ("kalibrasi_aktif_id") REFERENCES "versi_kalibrasi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "strip_uji" ADD CONSTRAINT "strip_uji_batch_id_fkey" FOREIGN KEY ("batch_id") REFERENCES "batch_strip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "foto_lab" ADD CONSTRAINT "foto_lab_strip_id_fkey" FOREIGN KEY ("strip_id") REFERENCES "strip_uji"("id") ON DELETE CASCADE ON UPDATE CASCADE;
