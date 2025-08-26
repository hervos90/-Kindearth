/*
  Warnings:

  - You are about to drop the column `createdAt` on the `post_categories` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `post_categories` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `post_types` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `post_types` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "post_categories" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "post_types" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
