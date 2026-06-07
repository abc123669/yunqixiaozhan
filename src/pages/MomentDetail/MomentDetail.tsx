import { useParams } from 'react-router-dom';

export default function MomentDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-github-text">动态详情</h2>
        <p className="text-github-text-secondary mt-2">动态 ID: {id}</p>
      </div>
    </div>
  );
}