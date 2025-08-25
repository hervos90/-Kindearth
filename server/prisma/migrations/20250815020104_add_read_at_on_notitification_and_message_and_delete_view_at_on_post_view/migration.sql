/*
  Warnings:

  - You are about to drop the column `veiwed_at` on the `post_view` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Message" ADD COLUMN     "readAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "public"."Notification" ADD COLUMN     "readAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "public"."post_view" DROP COLUMN "veiwed_at";
