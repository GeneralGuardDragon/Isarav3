import { Home, Activity, User } from "lucide-react";

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white shadow-inner flex justify-around py-2 md:static md:mt-8 md:shadow-none border-t">
      <button className="flex flex-col items-center text-gray-600 hover:text-sky-600">
        <Activity size={22} />
      </button>
      <button className="flex flex-col items-center text-gray-600 hover:text-sky-600">
        <Home size={22} />
      </button>
      <button className="flex flex-col items-center text-gray-600 hover:text-sky-600">
        <User size={22} />
      </button>
    </nav>
  );
}
