import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
      <h1 className="text-3xl font-semibold text-github-text">
        永久朋友圈
      </h1>
      <p className="text-github-text-secondary text-base max-w-md text-center">
        一个不限时存储的社交内容分享平台。发布、分享、互动，所有内容永久保存。
      </p>
      <div className="flex gap-3">
        <Link
          to="/login"
          className="px-4 py-2 bg-github-btn-primary hover:bg-github-btn-primary-hover text-github-btn-primary-text rounded-md text-sm font-medium transition-colors"
        >
          登录
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 bg-github-btn-default hover:bg-github-btn-default-hover text-github-btn-default-text rounded-md text-sm font-medium border border-github-border transition-colors"
        >
          注册
        </Link>
      </div>
    </div>
  );
}