
import { Router } from "express";

import express from "express";
import { StreamController } from "../../controllers/stream.controller";

const streamRouter = Router();
const streamController = new StreamController();
streamRouter.use(express.urlencoded({ extended: true }));

streamRouter.post("/start", (req, res) => {
  streamController.startStream(req, res);
});

streamRouter.post("/end", (req, res) => {
  streamController.endStream(req, res);
});

streamRouter.get("/live", (req, res) => {
  streamController.getLiveStreams(req, res);
});

export default streamRouter;