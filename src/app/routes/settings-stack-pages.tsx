import { SettingsPage } from '@/pages/settings-page';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18n from '@/shared/locales/i18n';

export const SettingsStackPages = createNativeStackNavigator({
    screens: {
        SettingsPage: {
            screen: SettingsPage,
            options: {
                title: i18n.t('routes:settings'),
            },
        },
    },
});
