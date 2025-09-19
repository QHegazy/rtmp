import { spawn, ChildProcessWithoutNullStreams } from "child_process";
import fs from "fs";
import path from "path";

interface Resolution {
  width: number;
  height: number;
  bitrate: number;
}

export class SmartRTMPEncoder {
  rtmpUrl: string;
  outputDir: string;
  streamId: string;
  private ffmpegProcesses: ChildProcessWithoutNullStreams[] = [];
  private isRunning = false;

  constructor(rtmpUrl: string, outputDir: string) {
    this.rtmpUrl = rtmpUrl;
    this.outputDir = outputDir;
    this.streamId = path.basename(outputDir);

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  }

  private generateResolutions(maxWidth: number, maxHeight: number, maxBitrate: number): Resolution[] {
    const targets: Resolution[] = [
      { width: maxWidth, height: maxHeight, bitrate: maxBitrate },
      { width: 1280, height: 720, bitrate: Math.floor(maxBitrate * 0.6) },
      { width: 854, height: 480, bitrate: Math.floor(maxBitrate * 0.4) },
    ];
    return targets.filter(r => r.height <= maxHeight);
  }

  private generateMasterPlaylist(resolutions: Resolution[]) {
    const masterPath = path.join(this.outputDir, "master.m3u8");
    const content = resolutions
      .map(r => 
        `#EXT-X-STREAM-INF:BANDWIDTH=${r.bitrate * 1000},RESOLUTION=${r.width}x${r.height}\n${r.height}p/index.m3u8`
      )
      .join("\n");
    
    fs.writeFileSync(masterPath, `#EXTM3U\n${content}`);
    console.log("Master playlist created at:", masterPath);
  }

  async encode(maxWidth = 1920, maxHeight = 1080, maxBitrate = 5000) {
    if (this.isRunning) {
      throw new Error("Encoding already in progress");
    }

    this.isRunning = true;
    const resolutions = this.generateResolutions(maxWidth, maxHeight, maxBitrate);
    this.generateMasterPlaylist(resolutions);

    const processes: Promise<void>[] = [];

    for (const res of resolutions) {
      const resDir = path.join(this.outputDir, `${res.height}p`);
      if (!fs.existsSync(resDir)) fs.mkdirSync(resDir, { recursive: true });

      const playlist = path.join(resDir, "index.m3u8");
      const segmentPattern = path.join(resDir, "segment_%03d.ts");

      const args = [
        "-i", this.rtmpUrl,
        "-vf", `scale=w=${res.width}:h=${res.height}:force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2`,
        "-c:v", "libx264",
        "-b:v", `${res.bitrate}k`,
        "-preset", "veryfast",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "128k",
        "-ar", "44100",
        "-ac", "2",
        "-f", "hls",
        "-hls_time", "3",
        "-hls_playlist_type", "event",
        "-hls_segment_filename", segmentPattern,
        playlist,
      ];

      processes.push(
        new Promise<void>((resolve, reject) => {
          const ffmpeg = spawn("ffmpeg", args);
          this.ffmpegProcesses.push(ffmpeg);

          ffmpeg.stderr.on("data", data => {
            console.log(`[${res.height}p] FFmpeg: ${data.toString()}`);
          });

          ffmpeg.on("close", (code, signal) => {
            this.ffmpegProcesses = this.ffmpegProcesses.filter(p => p !== ffmpeg);
            
            if (code === 0 || signal === "SIGINT" || code === 255) {
              console.log(`[${res.height}p] FFmpeg stopped.`);
              resolve();
            } else {
              reject(new Error(`FFmpeg for ${res.height}p exited with code ${code}`));
            }
          });

          ffmpeg.on("error", (error) => {
            console.error(`[${res.height}p] FFmpeg error:`, error);
            reject(error);
          });
        })
      );
    }

    try {
      await Promise.all(processes);
    } catch (error) {
      this.isRunning = false;
      throw error;
    } finally {
      this.isRunning = false;
    }
  }

  stop() {
    console.log("Stopping all encoding processes...");
    
    for (const ffmpeg of this.ffmpegProcesses) {
      ffmpeg.kill("SIGINT");
    }
    
    this.ffmpegProcesses = [];
    this.isRunning = false;
  }

  getStreamId(): string {
    return this.streamId;
  }

  getIsRunning(): boolean {
    return this.isRunning;
  }
}