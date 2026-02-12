import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { LensesStackPages } from './lenses-stack-pages';
import { MainStackPages } from './main-stack-pages';
import { HistoryStackPages } from './history-stack-pages';
import { SettingsStackPages } from './settings-stack-pages';
import i18n from '@/shared/locales/i18n';

export const BottomTabNavigator = createBottomTabNavigator({
    screens: {
        MainStackPages: {
            screen: MainStackPages,
            options: {
                tabBarButtonTestID: 'NAV_TABS.MAIN',
                headerShown: false,
                title: i18n.t('routes:main'),
                tabBarIcon: ({ color, size }) => (
                    <FontAwesome6 name="house" color={color} size={size} iconStyle="solid" />
                ),
            },
        },
        HistoryStackPages: {
            screen: HistoryStackPages,
            options: {
                tabBarButtonTestID: 'NAV_TABS.HISTORY',
                headerShown: false,
                title: i18n.t('routes:history'),
                tabBarIcon: ({ color, size }) => (
                    <FontAwesome6 name="clock-rotate-left" color={color} size={size} iconStyle="solid" />
                ),
            },
        },
        LensesStackPages: {
            screen: LensesStackPages,
            options: {
                tabBarButtonTestID: 'NAV_TABS.LENSES',
                headerShown: false,
                title: i18n.t('routes:lenses'),
                tabBarIcon: ({ color, size }) => (
                    <FontAwesome6 name="eye" color={color} size={size} iconStyle="solid" />
                ),
            },
        },
        SettingsStackPages: {
            screen: SettingsStackPages,
            options: {
                tabBarButtonTestID: 'NAV_TABS.SETTINGS',
                headerShown: false,
                title: i18n.t('routes:settings'),
                tabBarIcon: ({ color, size }) => (
                    <FontAwesome6 name="gear" color={color} size={size} iconStyle="solid" />
                ),
            },
        },
    },
});
