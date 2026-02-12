import { StyleSheet, Text, View } from 'react-native';
import { ErrorPageIcon } from '@/shared/ui/icons/error-page-icon';
import { Button } from '@/shared/ui/button';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
    error: any,
    reloadPage: () => void,
    testID?: string,
}

const ErrorPageComponent: React.FC<Props> = ({ error, reloadPage, testID }) => {
    const { t } = useTranslation('errorPage');

    return (
        <View style={styles.container}>
            <ErrorPageIcon style={styles.icon} />
            <Text style={styles.text}>
                {t('text')}{'\n'}
                {error?.response?.data?.error ?? error?.message}
            </Text>
            {!!reloadPage && <Button testID={testID} title={t('refreshButton')} onPress={reloadPage} />}
        </View>
    );
};

export const ErrorPage = memo(ErrorPageComponent);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        marginBottom: 12,
    },
    text: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 10,
    },
});
