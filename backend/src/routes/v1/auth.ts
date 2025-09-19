
import { Router } from "express";
import { AuthController } from "../../controllers/auth.controller";


const authRouter = Router();
const authController = new AuthController();

authRouter.post("/", (req, res) => {
  authController.auth(req, res);
});

export default authRouter;