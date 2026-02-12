import { createStaticNavigation } from '@react-navigation/native';
import './src/shared/locales/i18n';
import { I18nextProvider } from 'react-i18next';
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BottomTabNavigator } from '@/app/routes';
import RNMyTracker from '@mytracker/react-native-mytracker';
import * as Sentry from '@sentry/react-native';

if (!__DEV__) {
  Sentry.init({
    dsn: 'https://4fa7f6182de0bf4d5a0b481f9674e020@o4507652402905088.ingest.de.sentry.io/4509870869643344',

    // Adds more context data to events (IP address, cookies, user, etc.)
    // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
    sendDefaultPii: true,
    // Set tracesSampleRate to 1.0 to capture 100% of transactions for tracing.
    // We recommend adjusting this value in production.
    tracesSampleRate: 0.2,
    // profilesSampleRate is relative to tracesSampleRate.
    // Here, we'll capture profiles for 100% of transactions.
    profilesSampleRate: 0.2,

    // uncomment the line below to enable Spotlight (https://spotlightjs.com)
    // spotlight: __DEV__,
  });
  RNMyTracker.initTracker('34026960923262544653');
}

const queryClient = new QueryClient();

function App(): React.JSX.Element {
  const BottomNavigation = createStaticNavigation(BottomTabNavigator);

  return (
    <I18nextProvider i18n={require('./src/shared/locales/i18n').default}>
      <QueryClientProvider client={queryClient}>
        <BottomNavigation />
      </QueryClientProvider>
    </I18nextProvider>
  );
}

export default Sentry.wrap(App);
