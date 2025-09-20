import { z } from 'zod';
 import { PostType} from '../generated/prisma';
 import { Mode} from '../generated/prisma';
 const PostTypeEnum = z.enum(
    [
        PostType.CHRISTIAN,
        PostType.BOOSTER,
        PostType.EMOTION,
        PostType.GRATITUDE
    ]);
    const ModeEnum = z.enum(
    [
        Mode.TEXT,
        Mode.MEDIA
    ]);
 

export const post = z.object({
  content:          z.string().nullable(),
  authorId:         z.int(),
  postType:         PostTypeEnum,
  backgroundColor:  z.string().nullable(),
  mode:             ModeEnum,
  postCategoryId:   z.int().nullable(),
  selectedImages: z.array(z.string()).optional()
});

export type PostDTO = z.infer<typeof post>;

