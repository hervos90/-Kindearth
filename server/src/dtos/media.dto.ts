  import { z } from 'zod';
  import { MediaType} from '../generated/prisma';

   const MediaTypeEnum = z.enum(
      [
        MediaType.AUDIO,
        MediaType.DOCUMENT,
        MediaType.VIDEO,
        MediaType.IMAGE,
      ]);

  export const media = z.object({
    userId:       z.int(),
    postId:       z.int().nullable(),
    messageId:    z.int().nullable(),
    url:          z.string(),
    type:         MediaTypeEnum 
  });
  
  export type MediaDTO = z.infer<typeof media>;
  
