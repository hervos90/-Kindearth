/*
  Warnings:

  - You are about to drop the column `backgroundColor` on the `Post` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Post" DROP COLUMN "backgroundColor",
ADD COLUMN     "background_color" TEXT;
