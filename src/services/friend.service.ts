import { IFriendService } from '../interfaces/friend.interface';
import { FriendRepository } from '../repositories/friend.repository';
import { FriendDTO } from '../dtos/friend.dto';


export class FriendService implements IFriendService {

  private friendRepository = new FriendRepository();

  getFriendById = async (id: number) => 
    this.friendRepository.findById(id);
   
  createFriend = async (data: FriendDTO) =>
    this.friendRepository.create(data)

  updateFriend = async (id: number, data: FriendDTO) => 
  this.friendRepository.update(id, data);
   
  getAllFriends = async () => 
    this.friendRepository.getAllFriends();
   
  deleteFriend = async (id: number) => 
   this.friendRepository.delete(id);

}
   



