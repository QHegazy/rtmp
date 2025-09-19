
export default function Footer() {
  return (
    <footer className="bg-gray-800 p-4 ">
      <div className="container mx-auto text-center text-gray-300">
        &copy; {new Date().getFullYear()} My Streaming App. All rights reserved.
      </div>
    </footer>
  );
}