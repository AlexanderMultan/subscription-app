import { useState, useEffect, useCallback } from 'react';
import { SubscriptionStorage, SubscriptionPlan, SubscriptionData } from '../storage/subscription';

interface UseSubscriptionReturn {
  subscription: SubscriptionData;
  isLoading: boolean;
  purchase: (plan: SubscriptionPlan) => Promise<void>;
  reset: () => Promise<void>;
}

export function useSubscription(): UseSubscriptionReturn {
  const [subscription, setSubscription] = useState<SubscriptionData>({
    plan: null,
    purchasedAt: null,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    SubscriptionStorage.get().then((data) => {
      setSubscription(data);
      setIsLoading(false);
    });
  }, []);

  const purchase = useCallback(async (plan: SubscriptionPlan) => {
    await SubscriptionStorage.set(plan);
    const updated = await SubscriptionStorage.get();
    setSubscription(updated);
  }, []);

  const reset = useCallback(async () => {
    await SubscriptionStorage.clear();
    setSubscription({ plan: null, purchasedAt: null });
  }, []);

  return { subscription, isLoading, purchase, reset };
}
