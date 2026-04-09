-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "PamirLanguage" AS ENUM ('SHUGNAN', 'RUSHANI', 'BARTANGI', 'YAZGULYAMI', 'ISHKASHIMI');

-- CreateEnum
CREATE TYPE "LanguageCode" AS ENUM ('SHUGNAN', 'RUSHANI', 'BARTANGI', 'YAZGULYAMI', 'ISHKASHIMI', 'RUSSIAN', 'TAJIK', 'ENGLISH');

-- CreateTable
CREATE TABLE "words" (
    "id" SERIAL NOT NULL,
    "text" TEXT NOT NULL,
    "language" "PamirLanguage" NOT NULL,
    "transcription" TEXT NOT NULL DEFAULT '',
    "description" TEXT NOT NULL DEFAULT '',
    "audio_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "words_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "translations" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "language" "LanguageCode" NOT NULL,
    "text" TEXT NOT NULL DEFAULT '',
    "transcription" TEXT NOT NULL DEFAULT '',
    "description" TEXT NOT NULL DEFAULT '',
    "audio_url" TEXT,

    CONSTRAINT "translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "examples" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "text" TEXT NOT NULL,

    CONSTRAINT "examples_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "translations_word_id_language_key" ON "translations"("word_id", "language");

-- AddForeignKey
ALTER TABLE "translations" ADD CONSTRAINT "translations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "examples" ADD CONSTRAINT "examples_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;
