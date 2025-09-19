"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user.store";
import { userService } from "@/services/user";
import { SuccessResponse } from "@/types/response";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { useStreamerGuard } from "@/hooks/useStreamer";

export default function StreamerPage() {
    useStreamerGuard()

  const [usernameInput, setUsernameInput] = useState("");
  const { setUser } = useUserStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput) return alert("Please enter a username");

    try {
        const response: SuccessResponse<User> = await userService.findOrCreateUser(usernameInput);
        setUser(response.data);
        router.push("/viewer");

    } catch (err: unknown) {
        console.error("Failed to create or fetch user:", err);
        alert("Failed to start stream. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800 dark:text-white">
        Streamer Page
      </h1>
      <p className="text-lg text-center text-gray-600 dark:text-gray-300">
        Welcome, Streamer! Here you can manage your streams.
      </p>

      <form className="flex flex-col gap-4 mt-6" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your username"
          className="p-2 border rounded-md"
          value={usernameInput}
          onChange={(e) => setUsernameInput(e.target.value)}
        />
        <button
          type="submit"
          className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Start Stream
        </button>
      </form>
    </div>
  );
}