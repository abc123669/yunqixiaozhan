import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Profile = lazy(() => import('../pages/Profile'));
const NotFound = lazy(() => import('../pages/NotFound'));
const MomentDetail = lazy(() => import('../pages/MomentDetail'));

// 加载中占位组件
const PageLoader = () => (
  <div className="flex justify-center items-center min-h-[60vh]">
    <div className="flex flex-col items-center gap-3" role="status">
      <svg
        className="animate-spin h-8 w-8 text-github-accent"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12" cy="12" r="10"
          stroke="currentColor" strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <span className="text-github-text-secondary text-sm">加载中...</span>
    </div>
  </div>
);

// 懒加载包装器
function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <LazyPage>
        <Home />
      </LazyPage>
    ),
  },
  {
    path: '/login',
    element: (
      <LazyPage>
        <Login />
      </LazyPage>
    ),
  },
  {
    path: '/register',
    element: (
      <LazyPage>
        <Register />
      </LazyPage>
    ),
  },
  {
    path: '/profile/:username',
    element: (
      <LazyPage>
        <Profile />
      </LazyPage>
    ),
  },
  {
    path: '/moment/:id',
    element: (
      <LazyPage>
        <MomentDetail />
      </LazyPage>
    ),
  },
  {
    path: '/404',
    element: (
      <LazyPage>
        <NotFound />
      </LazyPage>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/404" replace />,
  },
]);