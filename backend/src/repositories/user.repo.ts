import { User } from "../models/user.model";
import { generateRandomString,generateId } from "../utils/random";

class UserRepo {
    users: User[] = [];

  async findUsernameOrCreate(username: string) {
    let user = await this.findByUsername(username);
    if (!user){
      user = await this.create(username);
    
    }
    return user || null;
  }

  async findByUsername(username: string) {
    const user = this.users.find((user: User) => user.username === username);
    return user || null;
  }

  async findByKey(key: string) {
    const user = this.users.find((user: User) => user.key === key);
    return user || null;
  }
  
  async create(username: string) {
    const id =  generateId();
    const key = generateRandomString(32);;
    
    const newUser: User = { 
      id,
      key,
      username
    };
    
    this.users.push(newUser);
    return newUser;
  }
  
}

export const userRepo = new UserRepo();
