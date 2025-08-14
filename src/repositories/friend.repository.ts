import prisma from '../database/prisma';
import { Friend } from '../generated/prisma';
import { FriendDTO } from '../dtos/friend.dto';


export class FriendRepository {

  async findById(id: number): Promise<Friend | null> {
    return prisma.friend.findUnique({ where: { id } });
  }

  getAllFriends = async () => {
    return prisma.friend.findMany();
  }

  async update(id: number, data: FriendDTO): Promise<Friend> {
    return prisma.friend.update({ where: { id }, data });
  }

  async create(data: FriendDTO): Promise<Friend> {
    return prisma.friend.create({ data });
  }

  async delete(id:number): Promise<Friend> {
    return prisma.friend.delete({ where: { id }});
  }


  async findBySenderIdAndReceiverId(senderId: number, receiverId: number): Promise<Friend | null> {
    return prisma.friend.findFirst({
      where: {
        senderId: senderId,
        receiverId: receiverId,
          status: {
            in: ["ACCEPTED", "REJECTED"]
          }
      },
    })
  }
}

