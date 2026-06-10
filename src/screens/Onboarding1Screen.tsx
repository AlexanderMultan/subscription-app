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

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding1'>;

export default function Onboarding1Screen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Progress dots */}
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>

        {/* Illustration area */}
        <View style={styles.illustrationWrap}>
          <View style={styles.orb} />
          <View style={styles.orbInner} />
          <Text style={styles.emoji}>⚡</Text>
        </View>

        {/* Copy */}
        <View style={styles.copy}>
          <Text style={styles.label}>ДОБРО ПОЖАЛОВАТЬ</Text>
          <Text style={styles.headline}>Всё что важно —{'\n'}в одном месте</Text>
          <Text style={styles.body}>
            Доступ к эксклюзивным материалам, аналитике и инструментам, которые
            помогут вам двигаться быстрее.
          </Text>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Onboarding2')}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Продолжить</Text>
        </TouchableOpacity>

        <Text style={styles.skip} onPress={() => navigation.navigate('Paywall')}>
          Пропустить
        </Text>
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
    alignItems: 'center',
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
  illustrationWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orb: {
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: width * 0.325,
    backgroundColor: Colors.accentSoft,
    borderWidth: 1,
    borderColor: Colors.borderAccent,
    position: 'absolute',
  },
  orbInner: {
    width: width * 0.42,
    height: width * 0.42,
    borderRadius: width * 0.21,
    backgroundColor: Colors.bgElevated,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emoji: {
    fontSize: 56,
    position: 'absolute',
  },
  copy: {
    width: '100%',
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
    marginBottom: Spacing.md,
    lineHeight: 40,
  },
  body: {
    fontSize: 15,
    color: Colors.textMuted,
    ...Typography.body,
  },
  button: {
    width: '100%',
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  skip: {
    color: Colors.textMuted,
    fontSize: 14,
    paddingVertical: Spacing.sm,
  },
});
