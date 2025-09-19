import { Request, Response } from "express";
import { ErrorResponse, SuccessResponse } from "../utils/response";
import { StreamService } from "../services/stream.service";

const streamService = new StreamService();

export class StreamController {
  async startStream(req: Request, res: Response) {
    try {
      const { clientid, name } = req.body;
      
      if (!clientid || !name) {
        const response = new ErrorResponse("Client ID and name are required", "Validation Error");
        return res.status(400).json(response);
      }

      const result = await streamService.startStream(clientid, name);
      
      if (typeof result === 'number') {
        if (result === 404) {
          const response = new ErrorResponse("Invalid stream key", "Authentication Error");
          return res.status(404).json(response);
        }
        if (result === 409) {
          const response = new ErrorResponse("Stream already exists", "Conflict Error");
          return res.status(409).json(response);
        }
        const response = new ErrorResponse("Failed to start stream", "Server Error");
        return res.status(500).json(response);
      }

      const response = new SuccessResponse("Stream started successfully", result);
      res.status(200).json(response);
    } catch (err: any) {
      const response = new ErrorResponse("Failed to start stream", err.message || err);
      res.status(500).json(response);
    }
  }

  async endStream(req: Request, res: Response) {
    try {
      const { clientid } = req.body;
      
      if (!clientid) {
        const response = new ErrorResponse("Client ID is required", "Validation Error");
        return res.status(400).json(response);
      }

      await streamService.endStream(clientid);
      
      const response = new SuccessResponse("Stream ended successfully", { clientid });
      res.status(200).json(response);
    } catch (err: any) {
      const response = new ErrorResponse("Failed to end stream", err.message || err);
      res.status(500).json(response);
    }
  }

  async getLiveStreams(req: Request, res: Response) {
    try {
      const liveStreams = await streamService.getLiveStreams();
      const response = new SuccessResponse("Live streams fetched successfully", liveStreams);
      res.status(200).json(response);
    } catch (err: any) {
      const response = new ErrorResponse("Failed to fetch live streams", err.message || err);
      res.status(500).json(response);
    }
  }
}