import { IMessageService } from '../interfaces/message.interface';
import { MessageRepository } from '../repositories/message.repository';
import { MessageDTO } from '../dtos/message.dto';


export class MessageService implements IMessageService {

  private messageRepository = new MessageRepository();

  getMessageById = async (id: number) => 
    this.messageRepository.findById(id);
   
  createMessage = async (data: MessageDTO) =>
    this.messageRepository.create(data)

  updateMessage = async (id: number, data: MessageDTO) => 
  this.messageRepository.update(id, data);
   
  getAllMessages = async () => 
    this.messageRepository.getAllMessages();
   
  deleteMessage = async (id: number) => 
   this.messageRepository.delete(id);

}
   



