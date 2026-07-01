import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/lib/AuthContext';
import { pages } from '@/content/seoPages';
import AnalyticsConsent from '@/components/AnalyticsConsent';

const Home = lazy(() => import('@/pages/Home'));
const PublicPage = lazy(() => import('@/pages/PublicPage'));
const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const PageNotFound = lazy(() => import('@/lib/PageNotFound'));

function ClientRoutes() {
  useEffect(() => {
    document.getElementById('ssg-root')?.remove();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {Object.keys(pages).map(path => <Route key={path} path={path} element={<PublicPage />} />)}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnalyticsConsent />
        <Suspense fallback={null}>
          <ClientRoutes />
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
