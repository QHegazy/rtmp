"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function UserSelector() {
  const [role, setRole] = useState<"Viewer" | "Streamer" | "">("");
  const router = useRouter();

  const handleContinue = () => {
    if (role === "Viewer") {
      router.push("/viewer");
    } else if (role === "Streamer") {
      router.push("/register");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-4xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Welcome to the Stream
        </h1>
        <p className="text-lg mb-8 text-center text-gray-600 dark:text-gray-300">
          Please select your role to continue
        </p>

        <div className="relative">
          <select
            id="role"
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "Viewer" | "Streamer")
            }
            className="block w-full px-4 py-3 text-lg text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:focus:ring-blue-500 dark:focus:border-blue-500"
          >
            <option value="" disabled>
              -- Select Role --
            </option>
            <option value="Viewer">Viewer</option>
            <option value="Streamer">Streamer</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-200">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 9l4-4 4 4m0 6l-4 4-4-4"
              />
            </svg>
          </div>
        </div>

        {role && (
          <div className="mt-8 text-center">
            <p className="text-lg">
              You selected:{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {role}
              </span>
            </p>
            <button
              onClick={handleContinue}
              className="mt-4 px-6 py-2 text-lg font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserSelector;