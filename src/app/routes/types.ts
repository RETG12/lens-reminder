import { StaticParamList } from '@react-navigation/native';
import { LensesStackPages } from './lenses-stack-pages';
import { MainStackPages } from './main-stack-pages';

type LensesStackParamList = StaticParamList<typeof LensesStackPages>;

type MainStackParamList = StaticParamList<typeof MainStackPages>;

type AllNavParams = LensesStackParamList & MainStackParamList;

declare global {
    namespace ReactNavigation {
        interface RootParamList extends AllNavParams { }
    }
}
