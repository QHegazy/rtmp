import { useEffect } from 'react';
import { useUserStore } from '@/store/user.store';
import { useRouter } from 'next/navigation';

export function useStreamerGuard() {
  const { getUser } = useUserStore();
  const router = useRouter();

  useEffect(() => {
    if (!getUser()) {
      router.push('/');
    }
  }, [getUser, router]);
}
