import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h1 className="text-6xl font-bold text-github-text-tertiary">404</h1>
      <p className="text-github-text-secondary">页面不存在</p>
      <Link
        to="/"
        className="text-github-text-link hover:underline text-sm"
      >
        返回首页
      </Link>
    </div>
  );
}