# Subscription App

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


**Хранение подписки:**  
`AsyncStorage` с ключом `user_subscription`. Хранится JSON с полями `plan` и `purchasedAt`.

## Что улучшил бы при большем времени

- Анимации переходов между экранами (Reanimated 2)
- Реальный биллинг через RevenueCat или Qonversion
- Splash screen с логотипом
- Локализация (i18n)
- Тесты (Jest + React Native Testing Library)
- Онбординг с горизонтальным свайпом (FlatList / PagerView)
- Глубокие ссылки (deep links)

## AI в разработке

В процессе использовал Claude как инструмент ускорения:
- Генерация бойлерплейта (структура навигации, базовые стили)
- Отладка конфликтов версий пакетов
- Быстрая проверка идей по архитектуре
