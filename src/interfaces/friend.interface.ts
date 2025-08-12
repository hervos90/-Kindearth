import { Friend } from '../generated/prisma';
import { FriendDTO } from '../dtos/friend.dto';

export interface IFriendService{
    getFriendById(id: number): Promise<Friend | null>;
    createFriend(data: FriendDTO): Promise<Friend>;
    updateFriend(id: number, data: FriendDTO): Promise<Friend | null>;
    getAllFriends():Promise<Friend[] | null>;
    deleteFriend(id: number): Promise<Friend>;
}