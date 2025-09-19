import { Router } from "express";
import cors from "cors";
import userRouter from "./user";
import authRouter from "./auth";
import streamRouter from "./stream";


const v1Route = Router();

const allowedOrigin = process.env.CROS || "http://localhost:3000";
v1Route.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true, 
  })
);

// Mount user routes
v1Route.use("/user", userRouter);
v1Route.use("/auth", authRouter);
v1Route.use("/stream", streamRouter);




export default v1Route;
