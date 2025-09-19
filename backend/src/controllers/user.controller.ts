import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CreateUserDto } from "../dto/createUser.dto";
import { ErrorResponse,SuccessResponse } from "../utils/response";

const userService = new UserService();

export class UserController {
  async createUser(req: Request, res: Response) {
    try {
      const createUserDto: CreateUserDto = req.body;
      const user = await userService.createUser(createUserDto);

      const response = new SuccessResponse("User created successfully", user);
      res.status(201).json(response);
    } catch (err: any) {
      const response = new ErrorResponse("Failed to create user", err.message || err);
      res.status(500).json(response);
    }
  }

  async getUserOrCreate(req: Request, res: Response) {
    try {
      const createUserDto: CreateUserDto = req.body;
      const user = await userService.findUsernameOrCreate(createUserDto);

      // Use SuccessResponse
      const response = new SuccessResponse("User fetched successfully", user);
      res.status(200).json(response);
    } catch (err: any) {
      // Use ErrorResponse
      const response = new ErrorResponse("Failed to fetch or create user", err.message || err);
      res.status(500).json(response);
    }
  }
}