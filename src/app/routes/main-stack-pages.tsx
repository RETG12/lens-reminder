import { AddLensesPage } from '@/pages/add-lenses-page';
import { MainPage } from '@/pages/main-page';
import { StartUseLensesPage } from '@/pages/start-use-lenses-page';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18n from '@/shared/locales/i18n';

export const MainStackPages = createNativeStackNavigator({
    screens: {
        MainPage: {
            screen: MainPage,
            options: {
                title: i18n.t('routes:main'),
            },
        },
        StartUseLensesPage: {
            screen: StartUseLensesPage,
            options: {
                title: i18n.t('routes:startUseLenses'),
            },
        },
        AddLensesPage: {
            screen: AddLensesPage,
            options: {
                title: i18n.t('routes:addLenses'),
            },
        },
    },
});
