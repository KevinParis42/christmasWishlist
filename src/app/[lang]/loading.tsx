import { Spinner } from '@/components/Spinner';

export default function Loading() {
  return (
    <div className="flex justify-center py-20 text-zinc-400">
      <Spinner />
    </div>
  );
}
