
"use client";

import { useUserStore } from "@/store/user.store";


export function ViewUserInfo() {
  const { getUser } = useUserStore();


  const user = getUser();
  console.log(getUser())

  if (!user) {
    
    return null;
  }
    const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert(`Copied: ${text}`);
    }).catch((err) => {
      console.error("Failed to copy:", err);
    });
  };

  return (
    <div className="p-4 bg-gray-200 dark:bg-gray-700 rounded-lg shadow-md text-gray-900 dark:text-gray-100">
      <h2 className="text-xl font-semibold mb-2">Current User</h2>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Key:</strong>{" "}
        <span
          className="cursor-pointer underline hover:text-blue-500"
          onClick={() => copyToClipboard(user.key)}
        >
          {user.key}
        </span>
      </p>
    </div>
  );
}