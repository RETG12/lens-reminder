import { Text, View } from 'react-native';
import { useFinishPeriod, usePeriod } from '@/entities/periods';
import { Button } from '@/shared/ui/button';
import { LoadingPage } from '@/shared/ui/loading-page';
import { useEffect, useState } from 'react';
import { calculateRemainingDays } from '@/shared/model/calculate-remaining-days';
import { styles } from '../styles';
import { LensesWearingPanel } from './lenses-wearing-panel';
import { ErrorPage } from '@/shared/ui/error-page';
import { NoPeriodPanel } from './no-period-panel';
import { useLenses } from '@/entities/lenses';
import { NoLenses } from '@/widgets/no-lenses';
import RNMyTracker from '@mytracker/react-native-mytracker';
import { useTranslation } from 'react-i18next';

export const MainPage = () => {
    const { t } = useTranslation('mainPage');
    const { lenses } = useLenses();
    const { period, isLoadingPeriod, errorPeriod, refetchPeriod } = usePeriod();
    const { finishPeriod, isFinishingPeriod, finishPeriodError } = useFinishPeriod();
    const [remainingDays, setRemainingDays] = useState(0);

    useEffect(() => {
        if (period) {
            setRemainingDays(calculateRemainingDays(period));
        }
    }, [period]);

    const handleFinishPeriod = () => {
        if (period) {
            finishPeriod({ id: period.usage_id, endDate: new Date().toDateString() });
            RNMyTracker.trackEvent('end_period');
        }
    };

    if (isLoadingPeriod) {
        return <LoadingPage />;
    }

    if (errorPeriod) {
        return <ErrorPage error={errorPeriod} reloadPage={refetchPeriod} />;
    }

    if (lenses?.length === 0) {
        return <NoLenses />;
    }

    if (!period?.usage_id) {
        return <NoPeriodPanel />;
    }

    return (
        <View style={styles.root}>
            <View style={styles.card}>
                <Text style={styles.lensName}>{period.lens_name}</Text>
                <LensesWearingPanel remainingDays={remainingDays} startDate={period.startDate} />
                {finishPeriodError?.message && <Text style={styles.error}>{finishPeriodError.message}</Text>}
                <Button
                    title={t('finishButton')}
                    onPress={handleFinishPeriod}
                    loading={isFinishingPeriod}
                    style={styles.button}
                    testID="MAIN_PAGE.FINISH_PERIOD_BUTTON"
                />
            </View>
        </View>
    );
};
