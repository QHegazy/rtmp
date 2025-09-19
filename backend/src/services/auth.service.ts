
import { userRepo } from "../repositories/user.repo";
import { User } from "../models/user.model";
import { SmartRTMPEncoder } from "../utils/videoEncoding";

export class AuthService {
  async auth(key: string): Promise<User> {
    const user = await userRepo.findByKey(key);
    return user;
  }
}