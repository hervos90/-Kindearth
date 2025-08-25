import { IMediaService } from '../interfaces/media.interface';
import { MediaRepository } from '../repositories/media.repository';
import { MediaDTO } from '../dtos/media.dto';


export class MediaService implements IMediaService {

  private mediaRepository = new MediaRepository();

  getMediaById = async (id: number) => 
    this.mediaRepository.findById(id);
   
  createMedia = async (data: MediaDTO) =>
    this.mediaRepository.create(data)

  updateMedia = async (id: number, data: MediaDTO) => 
  this.mediaRepository.update(id, data);
   
  getAllMedias = async () => 
    this.mediaRepository.getAllMedias();
   
  deleteMedia = async (id: number) => 
   this.mediaRepository.delete(id);

}
   



