"use client";
import { useEffect, useRef, useId } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import type Player from "video.js/dist/types/player";
import 'videojs-hls-quality-selector';

interface VideoPlayerProps {
  src: string;
  streamId?: string; // Add optional streamId for better uniqueness
}

export function VideoPlayer({ src, streamId }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<Player | null>(null);
  const uniqueId = useId(); // React hook for unique IDs
  
  // Create a unique player ID combining React's useId with streamId
  const playerId = `video-player-${uniqueId}-${streamId || 'default'}`.replace(/:/g, '-');

  useEffect(() => {
    if (!videoRef.current) return;

    const videoElement = videoRef.current;
    
    // Set unique ID on the video element
    videoElement.id = playerId;
    
    // Clean up any existing player first
    if (playerRef.current) {
      playerRef.current.dispose();
      playerRef.current = null;
    }

    // Small delay to ensure DOM is ready
    const initTimeout = setTimeout(() => {
      try {
        const player = videojs(videoElement, {
          responsive: true,
          liveui: true,
          controls: true,
          autoplay: false, // Changed to false to prevent browser blocking
          muted: true, // Add muted for autoplay to work
          liveTracker: true,
          fluid: true, // Better responsive behavior
          sources: [
            {
              src: src,
              type: "application/x-mpegURL",
            },
          ],
        });

        // Store player reference
        playerRef.current = player;

        // Add quality selector after player is ready
        player.ready(() => {
          if (player.hlsQualitySelector) {
            player.hlsQualitySelector({
              displayCurrentQuality: true,
            });
          }
        });

        // Handle player errors
        player.on('error', (e) => {
          console.error('Video player error:', e);
        });

      } catch (error) {
        console.error('Failed to initialize video player:', error);
      }
    }, 100);

    return () => {
      clearTimeout(initTimeout);
      if (playerRef.current) {
        try {
          playerRef.current.dispose();
        } catch (error) {
          console.error('Error disposing player:', error);
        }
        playerRef.current = null;
      }
    };
  }, [src, playerId]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-black rounded-lg overflow-hidden shadow-lg">
      <video
        ref={videoRef}
        className="video-js vjs-default-skin"
        playsInline
        data-setup="{}" // Video.js data attribute
      />
    </div>
  );
}