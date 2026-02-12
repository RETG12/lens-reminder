import { useMutation, useQueryClient } from '@tanstack/react-query';
import { LOAD_PERIOD_QUERY, LOAD_PERIODS_QUERY } from '../periods';
import { LOAD_LENSES_QUERY } from '../lenses';
import { db } from '@/shared/model/local-database';

export const useDeleteData = () => {
    const queryClient = useQueryClient();

    const { mutate: deleteData, isPending: isDeletingDAta, error: deleteDataError } = useMutation({
        mutationFn: async () => {
            await db.transaction(async (tx) => {
                await tx.execute('DELETE FROM lenses;');
                await tx.execute('DELETE FROM lens_usage;');
            });
        },
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: [LOAD_PERIOD_QUERY] });
            queryClient.refetchQueries({ queryKey: [LOAD_PERIODS_QUERY] });
            queryClient.refetchQueries({ queryKey: [LOAD_LENSES_QUERY] });
        },
    });

    return { deleteData, isDeletingDAta, deleteDataError };
};
