import prisma from '../database/prisma';
import { User } from '../generated/prisma';
import { UserDTO } from '../dtos/user.dto';


export class UserRepository {
  async findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  getAllUsers = async () => {
    return prisma.user.findMany();
  }

   async update(id: number, data: UserDTO): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

 async create(data: UserDTO): Promise<User> {
    return prisma.user.create({ data });
  }

  async delete(id:number): Promise<User> {
    return prisma.user.delete({ where: { id }});
  }

}

