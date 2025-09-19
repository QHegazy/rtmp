import { Router } from "express";
import { UserController } from "../../controllers/user.controller";

const userRouter = Router();
const userController = new UserController(); 


userRouter.post('/', (req, res) => {
  userController.createUser(req, res);
});

userRouter.post('/find-or-create', (req, res) => {
  userController.getUserOrCreate(req, res);
});

export default userRouter;