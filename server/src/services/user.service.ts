import { IUserService } from '../interfaces/user.interface';
import { UserRepository } from '../repositories/user.repository';
import { UserDTO } from '../dtos/user.dto';


export class UserService implements IUserService {

  private userRepository = new UserRepository();

  getUserById = async (id: number) => 
    this.userRepository.findById(id);
   
  createUser = async (data: UserDTO) =>
    this.userRepository.create(data)

  updateUser = async (id: number, data: UserDTO) => 
  this.userRepository.update(id, data);
   
  getAllUsers = async () => 
    this.userRepository.getAllUsers();
   
  deleteUser = async (id: number) => 
   this.userRepository.delete(id);

}
   



