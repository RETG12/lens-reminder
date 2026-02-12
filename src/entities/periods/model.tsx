import { Period, PeriodValues } from '@/shared/api/periods';
import { db } from '@/shared/model/local-database';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';

export const LOAD_PERIOD_QUERY = 'LOAD_PERIOD_QUERY';
export const LOAD_PERIODS_QUERY = 'LOAD_PERIODS_QUERY';

export const usePeriod = () => {
    const { data: period, isPending: isLoadingPeriod, error: errorPeriod, refetch: refetchPeriod } = useQuery({
        queryKey: [LOAD_PERIOD_QUERY],
        queryFn: async () => {
            const { rows } = await db.execute(`
                SELECT
                    lens_usage.id AS usage_id,
                    lens_usage.startDate,
                    lens_usage.endDate,
                    lenses.id AS lens_id,
                    lenses.name AS lens_name,
                    lenses.days AS lens_day
                FROM lens_usage
                INNER JOIN lenses ON lens_usage.lensId = lenses.id
                WHERE lens_usage.endDate IS NULL
                LIMIT 1;
                `);
            if (rows[0]) {
                return rows[0] as Period;
            } else {
                return null;
            }
        },
    });

    return { period, isLoadingPeriod, errorPeriod, refetchPeriod };
};

export const useCreatePeriod = (onSuccessCallback?: () => void) => {
    const queryClient = useQueryClient();

    const { mutate: createPeriod, isPending: isCreatingPeriod, error: createPeriodError } = useMutation({
        mutationFn: (data: PeriodValues) => db.execute('INSERT INTO lens_usage (lensId, startDate) VALUES (?, ?)', [data.lensId, data.startDate]),
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: [LOAD_PERIOD_QUERY] });
            onSuccessCallback?.();
        },
    });

    return { createPeriod, isCreatingPeriod, createPeriodError };
};

export const useFinishPeriod = () => {
    const queryClient = useQueryClient();

    const { mutate: finishPeriod, isPending: isFinishingPeriod, error: finishPeriodError } = useMutation({
        mutationFn: (data: { id: number; endDate: string }) =>
            db.execute('UPDATE lens_usage SET endDate = ? WHERE id = ?', [data.endDate, data.id]),
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: [LOAD_PERIOD_QUERY] })
            queryClient.refetchQueries({ queryKey: [LOAD_PERIODS_QUERY] });
        },
    });

    return { finishPeriod, isFinishingPeriod, finishPeriodError };
};

export const usePeriodsHistory = () => {
    const { data: periodsHistory, isPending: isLoadingPeriodsHistory, error: errorPeriodsHistory, refetch: refetchPeriodsHistory } = useQuery({
        queryKey: [LOAD_PERIODS_QUERY],
        queryFn: async () => {
            const { rows } = await db.execute(`
                SELECT
                    lens_usage.id AS usage_id,
                    lens_usage.startDate,
                    lens_usage.endDate,
                    lenses.id AS lens_id,
                    lenses.name AS lens_name,
                    lenses.days AS lens_day
                FROM lens_usage
                INNER JOIN lenses ON lens_usage.lensId = lenses.id
                WHERE lens_usage.endDate IS NOT NULL
                `);
            return rows as Period[];
        },
    });

    return { periodsHistory, isLoadingPeriodsHistory, errorPeriodsHistory, refetchPeriodsHistory };
};

export const useRemovePeriod = () => {
    const { t } = useTranslation('entities');
    const queryClient = useQueryClient();
    const { mutate: removePeriod, isPending: isRemovingPeriod } = useMutation({
        mutationFn: (id: number) => db.execute('DELETE FROM lens_usage WHERE id = ?', [id]),
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: [LOAD_PERIODS_QUERY] });
        },
        onError: (error: Error) => {
            Alert.alert(
                t('error'),
                `${error.message}`,
                [
                    {
                        text: t('ok'),
                        style: 'default',
                        isPreferred: true,
                    },
                ],
            );
        },
    });

    return { removePeriod, isRemovingPeriod };
};
