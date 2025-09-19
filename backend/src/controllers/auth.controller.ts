
import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { ErrorResponse, SuccessResponse } from "../utils/response";

const authService = new AuthService();

export class AuthController {
  async auth(req: Request, res: Response) {
    try {
      const { key } = req.body;
      const user = await authService.auth(key);

      const response = new SuccessResponse("Authentication successful", user);
      res.status(200).json(response);
    } catch (err: any) {
      const response = new ErrorResponse("Authentication failed", err.message || err);
      res.status(401).json(response);
    }
  }
}