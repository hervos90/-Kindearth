import { Media } from '../generated/prisma';
import { MediaDTO } from '../dtos/media.dto';

export interface IMediaService{
    getMediaById(id: number): Promise<Media | null>;
    createMedia(data: MediaDTO): Promise<Media>;
    updateMedia(id: number, data: MediaDTO): Promise<Media | null>;
    getAllMedias():Promise<Media[] | null>;
    deleteMedia(id: number): Promise<Media>;
}