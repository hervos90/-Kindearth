import { User } from '../generated/prisma';
import { UserDTO } from '../dtos/user.dto';

export interface IUserService{
    getUserById(id: number): Promise<User | null>;
    createUser(data: UserDTO): Promise<User>;
    updateUser(id: number, data: UserDTO): Promise<User | null>;
    getAllUsers():Promise<User[] | null>;
    deleteUser(id: number): Promise<User>;
}