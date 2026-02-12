import { usePeriodsHistory } from '@/entities/periods';
import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PeriodsItem } from './periods-item';
import { Period } from '@/shared/api/periods';
import { styles } from '../styles';
import { LoadingPage } from '@/shared/ui/loading-page';
import { ErrorPage } from '@/shared/ui/error-page/ui';
import { NoPeriods } from './no-periods';

export const PeriodHistoryPage = () => {
    const { bottom } = useSafeAreaInsets();
    const { periodsHistory, isLoadingPeriodsHistory, errorPeriodsHistory, refetchPeriodsHistory } = usePeriodsHistory();

    if (isLoadingPeriodsHistory) {
        return <LoadingPage />;
    }

    if (errorPeriodsHistory) {
        return <ErrorPage error={errorPeriodsHistory} reloadPage={refetchPeriodsHistory} />;
    }

    const renderPeriodsItem = ({ item }: { item: Period }) => (
        <View style={styles.card}>
            <PeriodsItem
                usage_id={item.usage_id}
                startDate={item.startDate}
                endDate={item.endDate}
                lens_name={item.lens_name}
                lens_day={item.lens_day}
            />
        </View>
    );

    return (
        <View style={styles.root}>
            <FlatList
                ListEmptyComponent={NoPeriods}
                data={periodsHistory}
                keyExtractor={(item) => item.usage_id.toString()}
                contentContainerStyle={{ paddingBottom: bottom + 68 }}
                renderItem={renderPeriodsItem}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};
