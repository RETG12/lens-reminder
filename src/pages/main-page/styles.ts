import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#F6F8FB',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    card: {
        width: '100%',
        maxWidth: 380,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 6,
        alignItems: 'center',
    },
    lensName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2D3A4A',
        marginBottom: 18,
    },
    error: {
        color: '#FF4D4F',
        marginBottom: 8,
        textAlign: 'center',
    },
    circleProgressWrapper: {
        marginVertical: 24,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    circleTextBlock: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 200,
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleDaysPassed: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#2D3A4A',
    },
    circleDaysRemain: {
        fontSize: 32,
        fontWeight: '600',
        marginTop: 6,
    },
    circleLabel: {
        fontSize: 15,
        color: '#7B8D9E',
        marginTop: 2,
    },
    illustration: {
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2D3A4A',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#7B8D9E',
        marginBottom: 32,
        textAlign: 'center',
    },
    button: {
        marginTop: 8,
        marginBottom: 8,
        width: '100%',
    },
});
