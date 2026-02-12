import { LensIcon } from '@/pages/main-page/ui/lens-icon';
import { Button } from '@/shared/ui/button';
import { useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import RNMyTracker from '@mytracker/react-native-mytracker';
import { useTranslation } from 'react-i18next';

export const NoLenses = () => {
    const navigation = useNavigation();
    const { t } = useTranslation('noLenses');

    const addLense = useCallback(() => {
        navigation.navigate('AddLensesPage');
        RNMyTracker.trackEvent('add_lenses');
    }, [navigation]);

    return (
        <View style={styles.noLensesRoot}>
            <View style={styles.noLensesCard}>
                <LensIcon />
                <Text style={styles.title}>{t('title')}</Text>
                <Text style={styles.subtitle}>{t('subtitle')}</Text>
                <Button title={t('addButton')} onPress={addLense} style={styles.button} testID="NO_LENSES.ADD_BUTTON" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    noLensesCard: {
        width: '100%',
        maxWidth: 380,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 6,
        alignItems: 'center',
    },
    noLensesRoot: {
        flex: 1,
        backgroundColor: '#F6F8FB',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2D3A4A',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#7B8D9E',
        marginBottom: 32,
        textAlign: 'center',
    },
    button: {
        marginTop: 8,
        marginBottom: 8,
        width: '100%',
    },
});
