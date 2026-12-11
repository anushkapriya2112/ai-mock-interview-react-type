import { useAuth } from '@/auth/auth-provider'
import { LoaderPage } from '@/routes/loader-page'
import { Navigate } from 'react-router-dom';

const ProtectedRoutes = ({children} : {children: React.ReactNode}) => {

const { isLoaded, isSignedIn } = useAuth()

if (!isLoaded) {
  return <LoaderPage />;
}

if (!isSignedIn) {
  return <Navigate to={"/signin"} replace />;
}
  return (
    <div>ProtectedRoutes</div>
  )

  return children;
};

export default ProtectedRoutes;