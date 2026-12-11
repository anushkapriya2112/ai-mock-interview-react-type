import { MainRoutes } from '@/lib/helpers'
import { NavLink } from 'react-router-dom'
interface NavigationRoutesProps {
    isMobile?: boolean
}

export const NavigationRoutes = ({ isMobile = false}: NavigationRoutesProps) => {
  return (
          <ul className={isMobile ? "flex flex-col items-start gap-6" : "flex items-center gap-6"}>
            {MainRoutes.map((route) => (
              <li key={route.href}>
                    <NavLink
                    to={route.href}
                    className={({ isActive }) =>
                        `text-base ${
                            isActive
                            ? "font-semibold text-neutral-900"
                            : "text-base text-neutral-600"
                        }`
                    }
                    >
                        {route.label}
                    </NavLink>
              </li>
            ))}
          </ul>
  );
};


