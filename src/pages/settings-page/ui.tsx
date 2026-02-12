import { Alert, Linking, Text, View } from 'react-native';
import { styles } from './styles';
import { Button } from '@/shared/ui/button';
import { useDeleteData } from '@/entities/settings-page/model';
import { Platform } from 'react-native';
import RNMyTracker from '@mytracker/react-native-mytracker';
import { useTranslation } from 'react-i18next';

export const SettingsPage = () => {
    const { t } = useTranslation("settingsPage");
    const { deleteData, isDeletingDAta, deleteDataError } = useDeleteData();

    const handleDelete = () => {
        Alert.alert('', t('deleteAllData'), [
            {
                text: t('confirm'),
                style: 'destructive',
                onPress: () => deleteData(),
            },
            {
                text: t('cancel'),
                style: 'cancel',
            },
        ]);
    };

    return (
        <View style={styles.root}>
            <View style={styles.card}>
                <Text style={styles.title}>{t('notifications')}</Text>
                <Text style={styles.subtitle}>{t('notificationsParams')}</Text>
                <View style={styles.line} />
                <Text style={styles.title}>{t('deletingData')}</Text>
                <Text style={styles.subtitle}>{t('deletingDataParams')}</Text>
                <Button
                    title={t('deleteAllData')}
                    onPress={handleDelete}
                    disabled={isDeletingDAta}
                    loading={isDeletingDAta}
                    style={styles.button}
                    testID="SETTINGS_PAGE.DELETE_DATA_BUTTON"
                />
                {!!deleteDataError?.message && (
                    <Text style={styles.error}>{deleteDataError.message}</Text>
                )}
            </View>
            <View style={styles.developerInfoContainer}>
                <Text style={styles.developerText}>
                    {t('developer')}
                </Text>
                <Text style={styles.developerLink} onPress={() => {
                    Linking.openURL('mailto:stas.mikhailov1@mail.ru');
                    RNMyTracker.trackEvent('support')
                }}>
                    stas.mikhailov1@mail.ru
                </Text>
                {Platform.OS === 'android' && (
                    <>
                        <Text style={styles.developerText}>
                            {t('donation')}
                        </Text>
                        <Text style={styles.developerLink} onPress={() => {
                            Linking.openURL('https://tbank.ru/cf/7npi5TKAmwZ');
                            RNMyTracker.trackEvent('donation')
                        }}>
                            https://tbank.ru/cf/7npi5TKAmwZ
                        </Text>
                    </>
                )}
            </View>
        </View>
    );
};
