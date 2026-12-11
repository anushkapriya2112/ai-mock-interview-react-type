import { Outlet } from "react-router-dom";

const AuthenticationLayout = () => {
  return (
    <div className="w-screen h-screen overflow-hidden flex items-center 
    justify-center relative">
      <img
        src="/assets/img/bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-20"
      />
      <div className="relative z-10">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthenticationLayout;
