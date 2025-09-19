
import { Stream } from "../models/stream.model";
class StreamRepo {
  streams: Stream[] = [];

  async addLiveStream(stream: Stream) {
    this.streams.push(stream);
  }

  async removeLiveStream(streamId: string) {
    this.streams = this.streams.filter((stream) => stream.id !== streamId);
  }

  async getLiveStreams() {
    return this.streams;
  }

  async getLiveStream(streamId: string) {
    return this.streams.find((stream) => stream.id === streamId);
  }
 
}

export const streamRepo = new StreamRepo();