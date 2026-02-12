import { PeriodHistoryPage } from '@/pages/periods-history-page';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18n from '@/shared/locales/i18n';

export const HistoryStackPages = createNativeStackNavigator({
    screens: {
        PeriodHistoryPage: {
            screen: PeriodHistoryPage,
            options: {
                title: i18n.t('routes:history'),
            },
        },
    },
});
