import prisma from '../database/prisma';
import { User } from '../generated/prisma';
import { UserDTO } from '../dtos/user.dto';
import { UserRegisterDTO } from '../dtos/user-register.dto';
import { UserOtpDTO } from '../dtos/user-otp.dto';


export class UserRepository {
  async findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
   
      return prisma.user.findUnique({ where: { email:email } });
   
  }

  getAllUsers = async () => {
    return prisma.user.findMany();
  }

  async update(id: number, data: UserDTO): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

  async updateRegisterUser(id: number, data: UserRegisterDTO): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

    async updateUserOtp(id: number, data: UserOtpDTO): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }
 async create(data: UserDTO): Promise<User> {
    return prisma.user.create({ data });
  }

  async delete(id:number): Promise<User> {
    return prisma.user.delete({ where: { id }});
  }

}

