import {
  NavLink,
} from "react-router-dom";

import {
  Compass,
  Heart,
  CalendarDays,
  User,
} from "lucide-react";

function BottomNav() {

  const navItems = [

    {
      path: "/dashboard",
      label: "Discover",
      icon: Compass,
    },

    {
      path: "/matches",
      label: "Matches",
      icon: Heart,
    },

    {
      path: "/schedule",
      label: "Schedule",
      icon: CalendarDays,
    },

    {
      path: "/profile",
      label: "Profile",
      icon: User,
    },
  ];

  return (

    <div className="fixed bottom-0 left-0 w-full bg-zinc-950 border-t border-zinc-800 z-50">

      <div className="max-w-4xl mx-auto flex items-center justify-around py-3">

        {navItems.map(
          (item) => {

            const Icon =
              item.icon;

            return (

              <NavLink
                key={item.path}
                to={item.path}

                className={({
                  isActive,
                }) =>

                  `flex flex-col items-center text-xs transition ${
                    isActive
                      ? "text-white"
                      : "text-zinc-500"
                  }`
                }
              >

                <Icon size={24} />

                <span className="mt-1">

                  {item.label}

                </span>

              </NavLink>
            );
          }
        )}

      </div>

    </div>
  );
}

export default BottomNav;