import { useParams } from 'react-router-dom';

export default function Profile() {
  const { username } = useParams<{ username: string }>();

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-github-text">{username} 的主页</h2>
        <p className="text-github-text-secondary mt-2">功能开发中...</p>
      </div>
    </div>
  );
}