import Svg, { Circle, Path } from 'react-native-svg';
import { styles } from '../styles';

export const LensIcon = () => (
    <Svg width={120} height={120} style={styles.illustration}>
        <Circle cx={60} cy={60} r={56} fill="#F6F8FB" />
        <Path d="M60 35a25 25 0 1 1 0 50a25 25 0 1 1 0-50z" fill="#4F8CFF" opacity="0.15" />
        <Path d="M60 45a15 15 0 1 1 0 30a15 15 0 1 1 0-30z" fill="#4F8CFF" opacity="0.3" />
        <Circle cx={60} cy={60} r={8} fill="#4F8CFF" />
    </Svg>
);
