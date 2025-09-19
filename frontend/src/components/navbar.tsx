
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white text-lg font-bold">
          My Streaming App
        </Link>
        <div className="space-x-4">
          <Link href="/viewer" className="text-gray-300 hover:text-white">
            Viewer
          </Link>
          <Link href="/streamer" className="text-gray-300 hover:text-white">
            Streamer
          </Link>
        </div>
      </div>
    </nav>
  );
}