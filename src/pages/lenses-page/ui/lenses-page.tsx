import { FlatList, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LoadingPage } from '@/shared/ui/loading-page';
import { useLenses } from '@/entities/lenses';
import { LensesItem } from './lenses-item';
import { useCallback, useEffect } from 'react';
import { ErrorPage } from '@/shared/ui/error-page/ui';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { Lens } from '@/shared/api/lens';
import { NoLenses } from '@/widgets/no-lenses';

export const LensesPage = () => {
    const navigation = useNavigation();
    const { bottom } = useSafeAreaInsets();
    const { lenses, errorLenses, isLoadingLenses, refetchLenses } = useLenses();

    const addLense = useCallback(() => {
        navigation.navigate('AddLensesPage');
    }, [navigation]);

    const headerRightComponent = useCallback(() => {
        return (
            <View>
                <TouchableOpacity onPressIn={addLense}>
                    <FontAwesome6 name="plus" iconStyle="solid" size={24} color="#2196f3" />
                </TouchableOpacity>
            </View>
        );
    }, [addLense]);

    const renderLensesItem = ({ item }: { item: Lens }) => (
        <LensesItem
            id={item.id}
            name={item.name}
            days={item.days}
        />
    );

    useEffect(() => {
        navigation.setOptions({
            headerRight: headerRightComponent,
        });
    }, [headerRightComponent, navigation]);

    if (isLoadingLenses) {
        return <LoadingPage />;
    }

    if (errorLenses) {
        return <ErrorPage error={errorLenses} reloadPage={refetchLenses} />;
    }

    if (lenses?.length === 0) {
        return <NoLenses />;
    }

    return (
        <View style={styles.root}>
            <FlatList
                ListEmptyComponent={NoLenses}
                data={lenses}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ paddingBottom: bottom + 68 }}
                renderItem={renderLensesItem}
            />
        </View>
    );
};
