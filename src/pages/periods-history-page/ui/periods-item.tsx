import { Period } from '@/shared/api/periods';
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from '../styles';
import dayjs from 'dayjs';
import { useRemovePeriod } from '@/entities/periods';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { useTranslation } from 'react-i18next';

export const PeriodsItem: React.FC<Omit<Period, 'lens_id'>> = ({
  usage_id,
  startDate,
  endDate,
  lens_name,
}) => {
  const { t } = useTranslation('periodsItem');
  const daysUsed =
    dayjs(endDate).startOf('day').diff(dayjs(startDate).startOf('day'), 'day') +
    1;
  const { removePeriod, isRemovingPeriod } = useRemovePeriod();

  const handleRemove = () => {
    Alert.alert('', t('deleteRecord'), [
      {
        text: t('confirm'),
        style: 'destructive',
        onPress: () => removePeriod(usage_id),
      },
      {
        text: t('cancel'),
        style: 'cancel',
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.columnMain}>
        <View style={styles.rowInfo}>
          <FontAwesome6
            name="clock-rotate-left"
            size={20}
            color="#4F8CFF"
            iconStyle="solid"
            style={styles.iconLeft}
          />
          <Text style={styles.itemTitle}>{lens_name}</Text>
        </View>
        <View style={styles.rowInfo}>
          <FontAwesome6
            name="calendar-days"
            size={15}
            color="#7B8D9E"
            iconStyle="solid"
            style={styles.iconSmall}
          />
          <Text style={styles.itemSubTitle}>{dayjs(startDate).format('DD.MM.YYYY')}</Text>
          <Text style={[styles.itemSubTitle, styles.dash]}>—</Text>
          <Text style={styles.itemSubTitle}>{dayjs(endDate).format('DD.MM.YYYY')}</Text>
        </View>
        <View style={styles.rowInfo}>
          <FontAwesome6
            name="hourglass-half"
            size={15}
            color="#7B8D9E"
            iconStyle="solid"
            style={styles.iconSmall}
          />
          <Text style={styles.itemSubTitle}>
            {t('day', { count: daysUsed })}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.trashButton}
        disabled={isRemovingPeriod}
        onPress={handleRemove}
        hitSlop={30}
        testID={`PERIOD_HISTORY_PAGE.REMOVE_PERIOD_BUTTON_${lens_name}`}
      >
        {isRemovingPeriod ? (
          <ActivityIndicator animating size="small" />
        ) : (
          <FontAwesome6
            name="trash-can"
            size={18}
            color="#B0B0B0"
            iconStyle="solid"
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
