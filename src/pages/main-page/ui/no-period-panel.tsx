import { Button } from '@/shared/ui/button';
import { Text, View } from 'react-native';
import { styles } from '../styles';
import { useNavigation } from '@react-navigation/native';
import { LensIcon } from './lens-icon';
import { useTranslation } from 'react-i18next';

export const NoPeriodPanel = () => {
    const navigation = useNavigation();
    const { t } = useTranslation('noPeriodsPanel');

    const startPeriod = () => navigation.navigate('StartUseLensesPage');

    return (
        <View style={styles.root}>
            <View style={styles.card}>
                <LensIcon />
                <Text style={styles.title}>{t('title')}</Text>
                <Text style={styles.subtitle}>{t('subtitle')}</Text>
                <Button title={t('startButton')} onPress={startPeriod} style={styles.button} testID="MAIN_PAGE.NO_PERIOD_PANEL.START_BUTTON" />
            </View>
        </View>
    );
};
