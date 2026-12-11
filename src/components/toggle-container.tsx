import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react";
import { NavigationRoutes } from "./navigation-routes";
import { useAuth } from "@/auth/auth-provider";
import { NavLink } from "react-router-dom";
import { ProfileContainer } from "./profile-container";

export const ToggleContainer = () => {
  const { user } = useAuth();
  return (
    <Sheet>
      <SheetTrigger className="block rounded-md p-2 md:hidden" aria-label="Open menu">
        <Menu />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle />
        </SheetHeader>
        
        <nav className="gap-6 flex flex-col items-start">
        <NavigationRoutes isMobile />
        {user && (
          <ul className="flex flex-col items-start gap-6">
            <li>
              <NavLink
                to="/generate"
                className={({ isActive }) =>
                  `text-base ${isActive ? "font-semibold text-neutral-900" : "text-neutral-600"}`
                }
              >
                Take an Interview
              </NavLink>
            </li>
          </ul>
        )}
        </nav>
        <div className="border-t pt-6">
          <ProfileContainer isMobile />
        </div>
      </SheetContent>
    </Sheet>
  );
};
