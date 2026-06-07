import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('密码至少需要 6 个字符');
      return;
    }
    setLoading(true);
    // TODO: 替换为真实 API 调用
    try {
      await new Promise((r) => setTimeout(r, 800));
      // 模拟注册成功后存储 token 和用户信息
      // setAuth(mockUser, mockToken);
    } catch {
      setError('注册失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="w-full max-w-sm">
        <h2 className="text-xl font-semibold text-center mb-6">注册 Eternal Moments</h2>
        {error && (
          <div className="mb-4 p-3 rounded-md bg-github-danger-bg border border-github-danger/30 text-github-danger text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="username" className="block text-sm text-github-text-secondary mb-1">
              用户名
            </label>
            <input
              id="username"
              type="text"
              required
              value={form.username}
              onChange={update('username')}
              className="w-full px-3 py-1.5 bg-github-input-bg border border-github-input-border rounded-md text-github-text text-sm placeholder-github-text-tertiary focus:border-github-input-focus focus:outline-none focus:shadow-[0_0_0_3px_rgba(88,166,255,0.3)] transition-shadow"
              placeholder="选择一个用户名"
            />
          </div>
          <div>
            <label htmlFor="reg-email" className="block text-sm text-github-text-secondary mb-1">
              邮箱地址
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={form.email}
              onChange={update('email')}
              className="w-full px-3 py-1.5 bg-github-input-bg border border-github-input-border rounded-md text-github-text text-sm placeholder-github-text-tertiary focus:border-github-input-focus focus:outline-none focus:shadow-[0_0_0_3px_rgba(88,166,255,0.3)] transition-shadow"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label htmlFor="reg-password" className="block text-sm text-github-text-secondary mb-1">
              密码
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={update('password')}
              className="w-full px-3 py-1.5 bg-github-input-bg border border-github-input-border rounded-md text-github-text text-sm placeholder-github-text-tertiary focus:border-github-input-focus focus:outline-none focus:shadow-[0_0_0_3px_rgba(88,166,255,0.3)] transition-shadow"
              placeholder="至少 6 个字符"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-1.5 bg-github-btn-primary hover:bg-github-btn-primary-hover text-github-btn-primary-text rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '注册中...' : '注册'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-github-text-secondary">
          已有账号？{' '}
          <Link to="/login" className="text-github-text-link hover:underline">
            立即登录
          </Link>
        </p>
      </div>
    </div>
  );
}