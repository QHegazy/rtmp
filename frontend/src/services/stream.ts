
import { Stream } from "@/types/stream";
import { SuccessResponse } from "@/types/response";

class StreamService {
  baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL
      ? `${process.env.NEXT_PUBLIC_API_URL}/v1/stream`
      : "http://localhost:9090/v1/stream";
  }

  async getLiveStreams(): Promise<SuccessResponse<Stream[]>> {
    const response = await fetch(`${this.baseUrl}/live`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
    });

    const data: SuccessResponse<Stream[]> = await response.json();
    return data;
  }
}

export const streamService = new StreamService();