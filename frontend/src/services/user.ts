import { User } from "@/types/user";
import { SuccessResponse } from "@/types/response";

class UserService {
  baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL
      ? `${process.env.NEXT_PUBLIC_API_URL}/v1/user`
      : "http://localhost:9090/v1/user";
  }

  // Create a user
  async createUser(username: string): Promise<SuccessResponse<User>> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      body: JSON.stringify({ username }),
    });

    const data: SuccessResponse<User> = await response.json();
    return data;
  }

  // Find or create a user
  async findOrCreateUser(username: string): Promise<SuccessResponse<User>> {
    const response = await fetch(`${this.baseUrl}/find-or-create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      body: JSON.stringify({ username }),
    });

    const data: SuccessResponse<User> = await response.json();
    return data;
  }
}

export const userService = new UserService();
