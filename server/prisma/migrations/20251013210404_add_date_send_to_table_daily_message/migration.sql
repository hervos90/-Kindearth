-- AlterTable
ALTER TABLE "public"."daily_messages" ADD COLUMN     "date_send" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
