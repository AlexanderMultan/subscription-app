import AsyncStorage from '@react-native-async-storage/async-storage';

const SUBSCRIPTION_KEY = 'user_subscription';

export type SubscriptionPlan = 'monthly' | 'yearly' | null;

export interface SubscriptionData {
  plan: SubscriptionPlan;
  purchasedAt: string | null;
}

export const SubscriptionStorage = {
  async get(): Promise<SubscriptionData> {
    try {
      const raw = await AsyncStorage.getItem(SUBSCRIPTION_KEY);
      if (!raw) return { plan: null, purchasedAt: null };
      return JSON.parse(raw) as SubscriptionData;
    } catch {
      return { plan: null, purchasedAt: null };
    }
  },

  async set(plan: SubscriptionPlan): Promise<void> {
    const data: SubscriptionData = {
      plan,
      purchasedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(data));
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(SUBSCRIPTION_KEY);
  },

  async isActive(): Promise<boolean> {
    const data = await SubscriptionStorage.get();
    return data.plan !== null;
  },
};
