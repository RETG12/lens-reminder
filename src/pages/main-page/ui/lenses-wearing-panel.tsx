import { Text, View } from 'react-native';
import { styles } from '../styles';
import Svg, { Circle } from 'react-native-svg';
import { useCallback, useMemo } from 'react';
import dayjs from 'dayjs';
import { useFocusEffect } from '@react-navigation/native';
import { usePeriod } from '@/entities/periods';
import { useTranslation } from 'react-i18next';

type Props = {
    startDate: string;
    remainingDays: number;
}

export const LensesWearingPanel: React.FC<Props> = ({ startDate, remainingDays }) => {
    const { t } = useTranslation('lensesWearingPanel');
    const { refetchPeriod } = usePeriod();

    useFocusEffect(
        useCallback(() => {
            refetchPeriod();
        }, [refetchPeriod])
    );

    const daysPassed = useMemo(() => dayjs().diff(dayjs(startDate), 'day') + 1, [startDate]);

    const progress = useMemo(() => {
        const totalDays = daysPassed + remainingDays;
        return totalDays > 0 ? daysPassed / totalDays : 0;
    }, [daysPassed, remainingDays]);

    const progressColor = useMemo(() => {
        if (remainingDays <= 3 && remainingDays > 1) {
            return '#FFD600';
        } else if (remainingDays === 1) {
            return '#FF9800';
        } else if (remainingDays < 1) {
            return '#FF5252';
        }
        return '#4CAF50';
    }, [remainingDays]);

    return (
        <View style={styles.circleProgressWrapper}>
            <Svg width={200} height={200}>
                <Circle
                    cx={100}
                    cy={100}
                    r={88}
                    stroke="#E3E7ED"
                    strokeWidth={14}
                    fill="none"
                />
                <Circle
                    cx={100}
                    cy={100}
                    r={88}
                    stroke={progressColor}
                    strokeWidth={14}
                    fill="none"
                    strokeDasharray={2 * Math.PI * 88}
                    strokeDashoffset={2 * Math.PI * 88 * (1 - progress)}
                    strokeLinecap="round"
                    rotation="-90"
                    origin="100,100"
                />
            </Svg>
            <View style={styles.circleTextBlock}>
                <Text style={styles.circleDaysPassed}>{daysPassed}</Text>
                <Text style={styles.circleLabel}>{t('daysPassed')}</Text>
                <Text style={[styles.circleDaysRemain, { color: progressColor }]}>{remainingDays}</Text>
                <Text style={styles.circleLabel}>{t('remainingDays')}</Text>
            </View>
        </View>
    );
};
