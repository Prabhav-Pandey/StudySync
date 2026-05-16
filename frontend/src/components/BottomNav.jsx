import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 flex justify-around items-center py-4 z-50">

      <Link
        to="/dashboard"
        className={`font-bold ${
          location.pathname === "/dashboard"
            ? "text-green-500"
            : "text-gray-400"
        }`}
      >
        🏠 Discover
      </Link>

      <Link
        to="/matches"
        className={`font-bold ${
          location.pathname === "/matches"
            ? "text-green-500"
            : "text-gray-400"
        }`}
      >
        💬 Matches
      </Link>

      <Link
        to="/profile"
        className={`font-bold ${
          location.pathname === "/profile"
            ? "text-green-500"
            : "text-gray-400"
        }`}
      >
        👤 Profile
      </Link>

    </div>
  );
}

export default BottomNav;