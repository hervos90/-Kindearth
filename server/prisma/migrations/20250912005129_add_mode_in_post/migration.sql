/*
  Warnings:

  - Added the required column `mode` to the `Post` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."Mode" AS ENUM ('TEXT', 'MEDIA');

-- AlterTable
ALTER TABLE "public"."Post" ADD COLUMN     "backgroundColor" TEXT,
ADD COLUMN     "mode" "public"."Mode" NOT NULL;
