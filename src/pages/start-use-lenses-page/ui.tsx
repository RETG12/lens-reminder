import { useLenses } from '@/entities/lenses';
import { Button } from '@/shared/ui/button';
import { useState } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { Dropdown } from 'react-native-element-dropdown';
import { styles } from './styles';
import { useCreatePeriod } from '@/entities/periods';
import { useNavigation } from '@react-navigation/native';
import dayjs from 'dayjs';
import { LoadingPage } from '@/shared/ui/loading-page';
import { ErrorPage } from '@/shared/ui/error-page/ui';
import RNMyTracker from '@mytracker/react-native-mytracker';
import { useTranslation } from 'react-i18next';

export const StartUseLensesPage = () => {
    const navigation = useNavigation();
    const { t } = useTranslation("startUseLensesPage");
    const { lenses, isLoadingLenses, errorLenses, refetchLenses } = useLenses();
    const { createPeriod, isCreatingPeriod, createPeriodError } = useCreatePeriod(() => navigation.goBack());
    const [lensId, setLensId] = useState(0);
    const [startDate, setStartDate] = useState(new Date());
    const [open, setOpen] = useState(false);

    const onConfirm = (date: Date) => {
        if (dayjs(date).startOf('day').diff(dayjs().startOf('day'), 'day') < 0) {
            setStartDate(date);
        } else {
            setStartDate(new Date());
        }
        setOpen(false);
    };

    const createPriod = () => {
        createPeriod({ lensId: lensId, startDate: dayjs(startDate).format('YYYY-MM-DD') });
        RNMyTracker.trackEvent('create_period')
    };

    const onCancel = () => setOpen(false);

    const onPress = () => setOpen(true);

    if (isLoadingLenses) {
        return <LoadingPage />;
    }

    if (errorLenses) {
        return <ErrorPage error={errorLenses} reloadPage={refetchLenses} />;
    }

    return (
        <View style={styles.root}>
            <View style={styles.card}>
                <Text style={styles.title}>{t('title')}</Text>
                <Text style={styles.subtitle}>{t('subtitle')}</Text>
                <Text style={styles.label}>{t('label')}</Text>
                <DatePicker
                    modal
                    mode="date"
                    open={open}
                    date={startDate}
                    onConfirm={onConfirm}
                    onCancel={onCancel}
                    confirmText={t('confirmText')}
                    cancelText={t('cancelText')}
                    title={t('titlePicker')}
                />
                <View style={styles.dateButtonWrapper}>
                    <TouchableOpacity
                        testID="START_USE_LENSES_PAGE.DATE_BUTTON"
                        style={styles.dateButton}
                        onPress={onPress}
                        disabled={isCreatingPeriod}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.dateButtonText}>
                            📅 {dayjs(startDate).format('DD MMMM YYYY')}
                        </Text>
                        <Text style={styles.chevron}>▶</Text>
                    </TouchableOpacity>
                </View>
                <Dropdown
                    style={styles.dropdown}
                    placeholder={t('placeholder')}
                    data={lenses ?? []}
                    labelField="name"
                    valueField="id"
                    onChange={item => {
                        setLensId(item.id);
                    }}
                />
                {createPeriodError?.message && <Text style={styles.error}>{createPeriodError.message}</Text>}
                <Button style={styles.button} title={t('startButton')} onPress={createPriod} loading={isCreatingPeriod} disabled={!lensId} testID="START_USE_LENSES_PAGE.APPLY_BUTTON" />
            </View>
        </View>
    );
};
