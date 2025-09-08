import { IUserService } from '../interfaces/user.interface';
import { UserRepository } from '../repositories/user.repository';
import { UserDTO } from '../dtos/user.dto';
import { UserRegisterDTO } from '../dtos/user-register.dto';
import { UserOtpDTO } from '../dtos/user-otp.dto';


export class UserService implements IUserService {

  private userRepository = new UserRepository();

  getUserById = async (id: number) => 
    this.userRepository.findById(id);

  getUserByEmail = async (email: string) => 
    this.userRepository.findByEmail(email);
   
   
  createUser = async (data: UserDTO) =>
    this.userRepository.create(data)

  updateUser = async (id: number, data: UserDTO) => 
  this.userRepository.update(id, data);

  updateUserRegister = async (id: number, data: UserRegisterDTO) => 
  this.userRepository.updateRegisterUser(id, data);

  updateUserOtp = async (id: number, data: UserOtpDTO) => 
  this.userRepository.updateUserOtp(id, data);
   
  getAllUsers = async () => 
    this.userRepository.getAllUsers();
   
  deleteUser = async (id: number) => 
   this.userRepository.delete(id);

}
   



