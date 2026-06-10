# Subscription App

Тестовое задание: React Native (Expo) приложение с онбордингом, пейволлом и главным экраном.

## Стек

- **React Native** + **Expo** (~51)
- **TypeScript**
- **React Navigation** v6 (native stack)
- **AsyncStorage** — сохранение состояния подписки

## Структура проекта

```
subscription-app/
├── App.tsx                        # Точка входа
└── src/
    ├── navigation/
    │   └── AppNavigator.tsx       # Навигация + проверка подписки при запуске
    ├── screens/
    │   ├── Onboarding1Screen.tsx  # Онбординг, шаг 1
    │   ├── Onboarding2Screen.tsx  # Онбординг, шаг 2
    │   ├── PaywallScreen.tsx      # Выбор плана и эмуляция покупки
    │   └── HomeScreen.tsx         # Главный экран с контентом
    ├── storage/
    │   └── subscription.ts        # AsyncStorage утилита
    ├── hooks/
    │   └── useSubscription.ts     # Хук для работы с подпиской
    └── components/
        └── theme.ts               # Дизайн-токены (цвета, типографика, отступы)
```

## Запуск

```bash
npm install
npx expo start
```

Открыть в [Expo Go](https://expo.dev/client) или эмуляторе.

## Архитектура

**Флоу навигации:**
```
Запуск → [проверка AsyncStorage]
           ├─ подписка есть → Home
           └─ нет → Onboarding1 → Onboarding2 → Paywall → Home
```

**Хранение подписки:**  
`AsyncStorage` с ключом `user_subscription`. Хранится JSON с полями `plan` и `purchasedAt`.

**Дизайн:**  
Тёмная тема, фиолетовый акцент (`#7B61FF`), золотой для скидки. Все цвета вынесены в `theme.ts`.

## Что улучшил бы при большем времени

- Анимации переходов между экранами (Reanimated 2)
- Реальный биллинг через RevenueCat или Qonversion
- Splash screen с логотипом
- Локализация (i18n)
- Тесты (Jest + React Native Testing Library)
- Онбординг с горизонтальным свайпом (FlatList / PagerView)
- Глубокие ссылки (deep links)

## AI в разработке

Проект создан в связке с Claude (Anthropic):
- Генерация структуры и шаблонов экранов
- Рефакторинг стилей и компонентов
- Отладка типов TypeScript
- Оптимизация логики навигации
