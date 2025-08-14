import { IShareService } from '../interfaces/share.interface';
import { ShareRepository } from '../repositories/share.repository';
import { ShareDTO } from '../dtos/share.dto';


export class ShareService implements IShareService {

  private shareRepository = new ShareRepository();

  getShareById = async (id: number) => 
    this.shareRepository.findById(id);
   
  createShare = async (data: ShareDTO) =>
    this.shareRepository.create(data)

  updateShare = async (id: number, data: ShareDTO) => 
  this.shareRepository.update(id, data);
   
  getAllShares = async () => 
    this.shareRepository.getAllShares();
   
  deleteShare = async (id: number) => 
   this.shareRepository.delete(id);

}
   



