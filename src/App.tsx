import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/layouts/main-layout';
import { PublicLayout } from '@/layouts/public-layout';
import AuthenticationLayout from '@/layouts/auth-layout';

import HomePage from '@/routes/home';
import { SignInPage } from '@/routes/sign-in';
import { SignUpPage } from '@/routes/sign-up';
import { ForgotPasswordPage } from '@/routes/forgot-password';
import { ResetPasswordPage } from '@/routes/reset-password';
import ProtectedRoutes from './layouts/protected-routes';
import AuthHandler from '@/handlers/auth-handler';

const App = () => (
  <Router>
    <AuthHandler />
    <Routes>
      {/* public routes */}
      <Route element={<PublicLayout />}>
      <Route index element={<HomePage />} />
      </Route>


      {/* authentication layout */}
      <Route element={<AuthenticationLayout />}>
      <Route path="/signin/*" element={<SignInPage />} />
      <Route path="/signup/*" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      
      {/* protected routes */}
      <Route 
      element={
      <ProtectedRoutes>
        <MainLayout />
      </ProtectedRoutes>
    }
    >

      {/* add all the protected routes here */}
      </Route>

    </Routes>
  </Router>
);

export default App;
