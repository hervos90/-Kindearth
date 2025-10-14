import { IDailyMessageService } from '../interfaces/daily-message.interface';
import { DailyMessageRepository } from '../repositories/daily-message.repository';
import { DailyMessageDTO } from '../dtos/daily-message.dto';


export class DailyMessageService implements IDailyMessageService {

  private DailyMessageRepository = new DailyMessageRepository();

  getDailyMessageById = async (id: number) => 
    this.DailyMessageRepository.findById(id);
   
  createDailyMessage = async (data: DailyMessageDTO) =>
    this.DailyMessageRepository.create(data)

  updateDailyMessage = async (id: number, data: DailyMessageDTO) => 
  this.DailyMessageRepository.update(id, data);
   
  getAllDailyMessages = async () => 
    this.DailyMessageRepository.getAllDailyMessages();
   
  deleteDailyMessage = async (id: number) => 
   this.DailyMessageRepository.delete(id);

}
   



