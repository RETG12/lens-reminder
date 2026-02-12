import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { Lens, LensValues } from '@/shared/api/lens';
import { db } from '@/shared/model/local-database';
import { LOAD_PERIODS_QUERY } from '../periods';
import { useTranslation } from 'react-i18next';

export const LOAD_LENSES_QUERY = 'LOAD_LENSES_QUERY';

export const useLenses = () => {
    const { data: lenses, isPending: isLoadingLenses, error: errorLenses, refetch: refetchLenses } = useQuery({
        queryKey: [LOAD_LENSES_QUERY],
        queryFn: async () => {
            const { rows } = await db.execute('SELECT id, name, days FROM lenses');
            return rows as Lens[];
        },
    });

    return { lenses, isLoadingLenses, errorLenses, refetchLenses };
};

export const useAddLens = (onSuccessCallback?: () => void) => {
    const queryClient = useQueryClient();

    const { mutate: addLens, isPending: isAddingLens, error: addLensError } = useMutation({
        mutationFn: (data: LensValues) => db.execute('INSERT INTO lenses (name, days) VALUES (?, ?)', [data.name, data.days]),
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: [LOAD_LENSES_QUERY] });
            onSuccessCallback?.();
        },
    });

    return { addLens, isAddingLens, addLensError };
};

export const useRemoveLens = () => {
    const { t } = useTranslation('entities');
    const queryClient = useQueryClient();
    const { mutate: removeLens, isPending: isRemovingLens } = useMutation({
        mutationFn: (id: number) => db.execute('DELETE FROM lenses WHERE id = ?', [id]),
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: [LOAD_LENSES_QUERY] });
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

    return { removeLens, isRemovingLens };
};
