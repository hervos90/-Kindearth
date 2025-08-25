import { Share } from '../generated/prisma';
import { ShareDTO } from '../dtos/share.dto';

export interface IShareService{
    getShareById(id: number): Promise<Share | null>;
    createShare(data: ShareDTO): Promise<Share>;
    updateShare(id: number, data: ShareDTO): Promise<Share | null>;
    getAllShares():Promise<Share[] | null>;
    deleteShare(id: number): Promise<Share>;
}