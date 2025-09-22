-- AlterTable
ALTER TABLE "public"."Like" ADD COLUMN     "comment_id" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Like" ADD CONSTRAINT "Like_comment_id_fkey" FOREIGN KEY ("comment_id") REFERENCES "public"."Comment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
