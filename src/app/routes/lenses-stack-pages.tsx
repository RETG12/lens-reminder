import { AddLensesPage } from '@/pages/add-lenses-page';
import { LensesPage } from '@/pages/lenses-page';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import i18n from '@/shared/locales/i18n';

export const LensesStackPages = createNativeStackNavigator({
    screens: {
        LensesPage: {
            screen: LensesPage,
            options: {
                title: i18n.t('routes:lenses'),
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
