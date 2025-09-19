import { Stream } from "../models/stream.model";
import { streamRepo } from "../repositories/stream.repo";
import { SmartRTMPEncoder } from "../utils/videoEncoding";
import { AuthService } from "./auth.service";

export class StreamService {
  private encoders: Map<string, SmartRTMPEncoder> = new Map();

  async startStream(clientid: string, streamKey: string) {
    try {
      if (this.encoders.has(clientid)) {
        return 409; 
      }

      const authService = new AuthService();
      const user = await authService.auth(streamKey);
      
      if (!user) {
        console.log("Stream key invalid, cannot start stream");
        return 404;
      }

      const rtmpUrl = `rtmp://localhost/live/${streamKey}`;
      const outputDir = `./media/${user.username}/${clientid}`;

      const encoder = new SmartRTMPEncoder(rtmpUrl, outputDir);
      this.encoders.set(clientid, encoder);

      
      encoder.encode().catch(error => {
        console.error(`Encoding failed for ${clientid}:`, error);
        this.encoders.delete(clientid);
      });

      const stream: Stream = {
        id: clientid,
        username: user.username,
      };

      const newStream = await streamRepo.addLiveStream(stream);
      return newStream;

    } catch (error) {
      console.error(`Failed to start stream for ${clientid}:`, error);
      
      // Cleanup on error
      if (this.encoders.has(clientid)) {
        const encoder = this.encoders.get(clientid);
        encoder?.stop();
        this.encoders.delete(clientid);
      }
      
      return 500;
    }
  }

  async endStream(clientid: string) {
    const encoder = this.encoders.get(clientid);
    if (!encoder) {
      console.log(`No active stream found for client: ${clientid}`);
      return;
    }

    encoder.stop();
    await streamRepo.removeLiveStream(encoder.getStreamId());
    this.encoders.delete(clientid);
    console.log(`Stream ended for client: ${clientid}`);
  }

  async getLiveStreams() {
    return streamRepo.getLiveStreams();
  }
}