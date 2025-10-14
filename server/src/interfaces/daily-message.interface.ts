import { DailyMessage } from '../generated/prisma';
import { DailyMessageDTO } from '../dtos/daily-message.dto';

export interface IDailyMessageService{
    getDailyMessageById(id: number): Promise<DailyMessage | null>;
    createDailyMessage(data: DailyMessageDTO): Promise<DailyMessage>;
    updateDailyMessage(id: number, data: DailyMessageDTO): Promise<DailyMessage | null>;
    getAllDailyMessages():Promise<DailyMessage[] | null>;
    deleteDailyMessage(id: number): Promise<DailyMessage>;
}