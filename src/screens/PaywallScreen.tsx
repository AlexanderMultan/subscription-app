import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Colors, Spacing, Radius, Typography } from '../components/theme';
import { SubscriptionStorage, SubscriptionPlan } from '../storage/subscription';

type Props = NativeStackScreenProps<RootStackParamList, 'Paywall'>;

const PLANS = [
  {
    id: 'monthly' as SubscriptionPlan,
    label: 'Месяц',
    price: '₽299',
    period: '/ месяц',
    pricePerMonth: '₽299/мес',
    badge: null,
    highlight: false,
  },
  {
    id: 'yearly' as SubscriptionPlan,
    label: 'Год',
    price: '₽1 990',
    period: '/ год',
    pricePerMonth: '₽166/мес',
    badge: 'СКИДКА 44%',
    highlight: true,
  },
];

const PERKS = ['Полный доступ ко всем материалам', 'Приоритетная поддержка', 'Без рекламы'];

export default function PaywallScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<SubscriptionPlan>('yearly');
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    if (!selected) return;
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1200));

    await SubscriptionStorage.set(selected);
    setLoading(false);
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.label}>ПРЕМИУМ ДОСТУП</Text>
          <Text style={styles.headline}>Выберите{'\n'}тарифный план</Text>
        </View>

        {/* Perks */}
        <View style={styles.perks}>
          {PERKS.map((p, i) => (
            <View key={i} style={styles.perkRow}>
              <Text style={styles.perkCheck}>✓</Text>
              <Text style={styles.perkText}>{p}</Text>
            </View>
          ))}
        </View>

        {/* Plans */}
        <View style={styles.plans}>
          {PLANS.map((plan) => {
            const isSelected = selected === plan.id;
            return (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  plan.highlight && styles.planCardHighlight,
                  isSelected && styles.planCardSelected,
                ]}
                onPress={() => setSelected(plan.id)}
                activeOpacity={0.8}
              >
                {plan.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{plan.badge}</Text>
                  </View>
                )}

                <View style={styles.planLeft}>
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                  <View>
                    <Text style={styles.planLabel}>{plan.label}</Text>
                    <Text style={styles.planMonthly}>{plan.pricePerMonth}</Text>
                  </View>
                </View>

                <View style={styles.planRight}>
                  <Text style={[styles.planPrice, isSelected && styles.planPriceActive]}>
                    {plan.price}
                  </Text>
                  <Text style={styles.planPeriod}>{plan.period}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* CTA */}
        <View style={styles.bottom}>
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonLoading]}
            onPress={handlePurchase}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Продолжить</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.legal}>
            Подписка продлевается автоматически. Отмена в любое время.
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  header: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: 11,
    color: Colors.accent,
    letterSpacing: 2,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  headline: {
    fontSize: 34,
    color: Colors.text,
    ...Typography.display,
    lineHeight: 40,
  },
  perks: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  perkCheck: {
    color: Colors.accent,
    fontSize: 15,
    fontWeight: '700',
    width: 20,
  },
  perkText: {
    color: Colors.text,
    fontSize: 14,
  },
  plans: {
    gap: Spacing.sm,
    flex: 1,
  },
  planCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: Colors.border,
    position: 'relative',
    overflow: 'hidden',
  },
  planCardHighlight: {
    borderColor: Colors.borderAccent,
  },
  planCardSelected: {
    borderColor: Colors.accent,
    backgroundColor: Colors.bgElevated,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.gold,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderBottomLeftRadius: Radius.sm,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#000',
    letterSpacing: 0.5,
  },
  planLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.textDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: Colors.accent,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: Radius.full,
    backgroundColor: Colors.accent,
  },
  planLabel: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '600',
  },
  planMonthly: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  planRight: {
    alignItems: 'flex-end',
  },
  planPrice: {
    fontSize: 20,
    color: Colors.textMuted,
    fontWeight: '700',
  },
  planPriceActive: {
    color: Colors.text,
  },
  planPeriod: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  bottom: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  button: {
    width: '100%',
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonLoading: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  legal: {
    fontSize: 12,
    color: Colors.textDim,
    textAlign: 'center',
    lineHeight: 18,
  },
});
