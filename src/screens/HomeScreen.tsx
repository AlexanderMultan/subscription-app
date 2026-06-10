import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Colors, Spacing, Radius, Typography } from '../components/theme';
import { useSubscription } from '../hooks/useSubscription';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const ARTICLES = [
  {
    id: 1,
    tag: 'ТРЕНДЫ',
    title: 'Как AI меняет мобильную разработку в 2025 году',
    readTime: '4 мин',
    hot: true,
  },
  {
    id: 2,
    tag: 'ГАЙД',
    title: 'React Native vs Flutter: полное сравнение для продакшена',
    readTime: '7 мин',
    hot: false,
  },
  {
    id: 3,
    tag: 'ПРАКТИКА',
    title: 'Оптимизация производительности в React Native приложениях',
    readTime: '5 мин',
    hot: false,
  },
  {
    id: 4,
    tag: 'КАРЬЕРА',
    title: 'Что нужно знать мобильному разработчику в 2025',
    readTime: '6 мин',
    hot: true,
  },
];

const STATS = [
  { value: '1 240', label: 'материалов' },
  { value: '48', label: 'новых / мес' },
  { value: '∞', label: 'доступ' },
];

export default function HomeScreen({ navigation }: Props) {
  const { subscription, reset } = useSubscription();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const planLabel = subscription.plan === 'yearly' ? 'Годовая' : 'Месячная';

  const handleReset = () => {
    Alert.alert(
      'Сбросить подписку?',
      'Вы вернётесь на онбординг (только для тестирования)',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Сбросить',
          style: 'destructive',
          onPress: async () => {
            await reset();
            navigation.replace('Onboarding1');
          },
        },
      ]
    );
  };

  const tags = ['Все', 'Тренды', 'Гайд', 'Практика', 'Карьера'];

  const filtered =
    activeTag && activeTag !== 'Все'
      ? ARTICLES.filter((a) => a.tag.toLowerCase() === activeTag.toLowerCase())
      : ARTICLES;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Добро пожаловать 👋</Text>
            <Text style={styles.subGreeting}>Ваша подписка активна</Text>
          </View>
          <TouchableOpacity style={styles.badge} onPress={handleReset}>
            <Text style={styles.badgeText}>{planLabel} ✦</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {STATS.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Filter tags */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagsScroll}
        >
          {tags.map((tag) => {
            const isActive = activeTag === tag || (!activeTag && tag === 'Все');
            return (
              <TouchableOpacity
                key={tag}
                style={[styles.tag, isActive && styles.tagActive]}
                onPress={() => setActiveTag(tag === 'Все' ? null : tag)}
              >
                <Text style={[styles.tagText, isActive && styles.tagTextActive]}>{tag}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Articles */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Материалы</Text>
          <View style={styles.articlesList}>
            {filtered.map((article) => (
              <TouchableOpacity
                key={article.id}
                style={styles.articleCard}
                activeOpacity={0.75}
              >
                <View style={styles.articleTop}>
                  <View style={styles.articleTagWrap}>
                    <Text style={styles.articleTag}>{article.tag}</Text>
                  </View>
                  {article.hot && (
                    <View style={styles.hotBadge}>
                      <Text style={styles.hotText}>🔥 ХИТ</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.articleTitle}>{article.title}</Text>
                <View style={styles.articleMeta}>
                  <Text style={styles.articleTime}>⏱ {article.readTime} чтения</Text>
                  <Text style={styles.articleArrow}>→</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: 22,
    color: Colors.text,
    ...Typography.heading,
    marginBottom: 2,
  },
  subGreeting: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  badge: {
    backgroundColor: Colors.accentSoft,
    borderWidth: 1,
    borderColor: Colors.borderAccent,
    borderRadius: Radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    color: Colors.accent,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: {
    fontSize: 22,
    color: Colors.text,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  tagsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  tagText: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  tagTextActive: {
    color: '#fff',
  },
  section: {
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  articlesList: {
    gap: Spacing.sm,
  },
  articleCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  articleTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  articleTagWrap: {
    backgroundColor: Colors.accentSoft,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  articleTag: {
    fontSize: 10,
    color: Colors.accent,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  hotBadge: {
    backgroundColor: Colors.goldSoft,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  hotText: {
    fontSize: 10,
    color: Colors.gold,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  articleTitle: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '600',
    lineHeight: 21,
    marginBottom: Spacing.sm,
  },
  articleMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  articleTime: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  articleArrow: {
    fontSize: 16,
    color: Colors.accent,
  },
});
