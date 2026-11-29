import { Spinner } from '@/frontend/components/Spinner';

export default function Loading() {
  return (
    <div className="flex justify-center py-20 text-pine-muted">
      <Spinner />
    </div>
  );
}
