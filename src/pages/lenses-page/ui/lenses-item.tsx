import { useRemoveLens } from '@/entities/lenses';
import { Lens } from '@/shared/api/lens';
import { ActivityIndicator, Alert, Text, TouchableOpacity, View } from 'react-native';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { styles } from '../styles';
import { useTranslation } from 'react-i18next';

export const LensesItem: React.FC<Lens> = ({ id, name, days }) => {
    const { t } = useTranslation('lensesItem');
    const { removeLens, isRemovingLens } = useRemoveLens();

    const handleRemove = () => {
        Alert.alert('', t('deleteRecord'), [
            {
                text: t('confirm'),
                style: 'destructive',
                onPress: () => removeLens(id),
            },
            {
                text: t('cancel'),
                style: 'cancel',
            },
        ]);
    };

    return (
        <View style={styles.card}>
            <View style={styles.row}>
                <View style={styles.columnMain}>
                    <Text style={styles.itemTitle}>{name}</Text>
                    <View style={styles.rowDays}>
                        <FontAwesome6 name="hourglass-half" size={15} color="#7B8D9E" iconStyle="solid" style={styles.iconSmall} />
                        <Text style={styles.itemSubTitle}>{t('dayWearing')} {days}</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.trashButton} disabled={isRemovingLens} onPress={handleRemove} hitSlop={10}>
                    {isRemovingLens ? (
                        <ActivityIndicator animating size="small" />
                    ) : (
                        <FontAwesome6 name="trash-can" size={18} color="#B0B0B0" iconStyle="solid" testID={`LENSES_PAGE.REMOVE_LENS_BUTTON_${name}`} />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};
