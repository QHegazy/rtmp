"use client";
import { useEffect, useState } from "react";
import { ViewUserInfo } from "@/components/viewUserInfo";
import { VideoPlayer } from "@/components/videoplayer";
import { streamService } from "@/services/stream";
import { Stream } from "@/types/stream";

export default function ViewerPage() {
  const [streams, setStreams] = useState<Stream[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        const response = await streamService.getLiveStreams();
        setStreams(response.data);
      } catch (error) {
        console.error("Failed to fetch live streams:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStreams();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col items-center py-10">
      {/* User info fits content width */}
      <div className="mb-8 w-auto">
        <ViewUserInfo />
      </div>

      {/* Page title */}
      <h1 className="text-4xl font-bold mb-4 text-center text-gray-800 dark:text-white">
        Viewer Page
      </h1>
      <p className="text-lg text-center text-gray-600 dark:text-gray-300 mb-8">
        Welcome, Viewer! Here you can watch streams.
      </p>

      {/* Loading state */}
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="ml-3">Loading streams...</p>
        </div>
      ) : (
        <div className="w-full max-w-6xl flex flex-col gap-8 px-4">
          {streams.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500">No live streams available.</p>
            </div>
          ) : (
            streams.map((stream) => (
              <div 
                key={`${stream.id}-${stream.username}`} 
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md"
              >
                <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
                  {stream.username}
                </h2>
                <VideoPlayer 
                  src={`http://localhost:9090/stream/${stream.username}/${stream.id}/master.m3u8`}
                  streamId={stream.id}
                />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}