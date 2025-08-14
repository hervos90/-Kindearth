import { Message } from '../generated/prisma';
import { MessageDTO } from '../dtos/message.dto';

export interface IMessageService{
    getMessageById(id: number): Promise<Message | null>;
    createMessage(data: MessageDTO): Promise<Message>;
    updateMessage(id: number, data: MessageDTO): Promise<Message | null>;
    getAllMessages():Promise<Message[] | null>;
    deleteMessage(id: number): Promise<Message>;
}