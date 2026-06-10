import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Colors, Spacing, Radius, Typography } from '../components/theme';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding2'>;

const FEATURES = [
  { icon: '📊', title: 'Аналитика', desc: 'Данные в реальном времени' },
  { icon: '🔔', title: 'Уведомления', desc: 'Только важное, без шума' },
  { icon: '🔒', title: 'Приватность', desc: 'Ваши данные защищены' },
];

export default function Onboarding2Screen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Progress dots */}
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.dotActive]} />
        </View>

        {/* Headline */}
        <View style={styles.header}>
          <Text style={styles.label}>ЧТО ВНУТРИ</Text>
          <Text style={styles.headline}>Создан для{'\n'}результата</Text>
        </View>

        {/* Feature cards */}
        <View style={styles.features}>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.card}>
              <View style={styles.iconWrap}>
                <Text style={styles.icon}>{f.icon}</Text>
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{f.title}</Text>
                <Text style={styles.cardDesc}>{f.desc}</Text>
              </View>
              <View style={styles.cardDot} />
            </View>
          ))}
        </View>

        {/* Bottom */}
        <View style={styles.bottom}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Paywall')}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Продолжить →</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Назад</Text>
          </TouchableOpacity>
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
  dots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: Spacing.lg,
    alignSelf: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.textDim,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.accent,
  },
  header: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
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
  features: {
    flex: 1,
    gap: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.sm,
    backgroundColor: Colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  cardDesc: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  cardDot: {
    width: 8,
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.accent,
  },
  bottom: {
    gap: Spacing.md,
  },
  button: {
    width: '100%',
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  back: {
    color: Colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: Spacing.xs,
  },
});
