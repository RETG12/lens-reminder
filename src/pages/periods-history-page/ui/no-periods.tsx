import { Text, View } from 'react-native';
import { styles } from '../styles';
import { useTranslation } from 'react-i18next';

export const NoPeriods = () => {
    const { t } = useTranslation('periodsItem');

    return (
        <View style={styles.noPeriodsRoot}>
            <Text>{t('noPeriods')}</Text>
        </View>
    );
};
