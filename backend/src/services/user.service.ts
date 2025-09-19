import { CreateUserDto } from '../dto/createUser.dto';
import { userRepo } from '../repositories/user.repo';

export class UserService {

  async createUser(createUserDto: CreateUserDto) {
    const newUser = await userRepo.create(createUserDto.username);
    return newUser;
  }
  async findUsernameOrCreate(createUserDto: CreateUserDto) {
    const user = userRepo.findUsernameOrCreate(createUserDto.username);
    return user;
  }
  
}
