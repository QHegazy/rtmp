import { useEffect } from 'react';
import { useUserStore } from '@/store/user.store';
import { useRouter } from 'next/navigation';

export function useStreamerGuard() {
  const { getUser } = useUserStore();
  const router = useRouter();
 console.log(getUser)
  useEffect(() => {
    if (getUser()) {
      router.push('/viewer');
    }
  }, [getUser, router]);
}
