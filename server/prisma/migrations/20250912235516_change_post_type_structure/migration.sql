/*
  Warnings:

  - You are about to drop the column `post_type_id` on the `Post` table. All the data in the column will be lost.
  - You are about to drop the `post_types` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `post_type` to the `Post` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."PostType" AS ENUM ('BOOSTER', 'EMOTION', 'GRATITUDE', 'CHRISTIAN');

-- DropForeignKey
ALTER TABLE "public"."Post" DROP CONSTRAINT "Post_post_type_id_fkey";

-- AlterTable
ALTER TABLE "public"."Post" DROP COLUMN "post_type_id",
ADD COLUMN     "post_type" "public"."PostType" NOT NULL;

-- DropTable
DROP TABLE "public"."post_types";
