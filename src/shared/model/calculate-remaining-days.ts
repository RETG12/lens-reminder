import dayjs from 'dayjs';
import { Period } from '../api/periods';

export const calculateRemainingDays = (period: Period) => {
    const remainingDays = period.lens_day + dayjs(dayjs(period.startDate).startOf('day')).diff(dayjs().startOf('day'), 'day') - 1;
    return remainingDays < 0 ? 0 : remainingDays;
};
