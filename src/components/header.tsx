import { useAuth } from '@/auth/auth-provider';
import { Container } from './container';
import { LogoContainer } from './logo-container';
import { NavigationRoutes } from './navigation-routes';
import { NavLink } from 'react-router-dom';
import { ProfileContainer } from './profile-container';
import { ToggleContainer } from './toggle-container';

const Header = () => {
  const { user } = useAuth(); // Replace with actual user authentication logic

  return <header className="w-full border-b duration-150 transition-all ease-in-out">
    <Container>
      <div className="flex items-center gap-4 w-full">

        {/* logo section */}
        <LogoContainer />

        {/* navigation section */}
        <nav className="hidden items-center gap-3 md:flex">
          <NavigationRoutes />
          {user && (
            <NavLink
                    to={"/generate"}
                    className={({ isActive }) =>
                        `text-base ${
                            isActive
                            ? "font-semibold text-neutral-900"
                            : "text-base text-neutral-600"
                        }`
                    }
                    >
                      Take an Interview
                    </NavLink>
          )}
        </nav>

        {/* profile section */}
        <div className="ml-auto flex items-center gap-6">
          {/* profile section */}
          <div className="hidden md:block">
            <ProfileContainer />
          </div>

          {/* mobile toggle section */}
          <ToggleContainer />

        </div>
      </div>
    </Container>
  </header>
};

export default Header;
