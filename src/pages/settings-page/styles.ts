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
    title: {
        fontSize: 18,
        fontWeight: '500',
        color: '#2D3A4A',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#7B8D9E',
        textAlign: 'center',
    },
    line: {
        height: 1,
        backgroundColor: '#2D3A4A',
        marginVertical: 10,
        width: '100%',
    },
    button: {
        marginTop: 13,
        marginBottom: 8,
        width: '100%',
    },
    error: {
        textAlign: 'center',
        color: '#FF4D4F',
        marginTop: 8,
    },
    developerInfoContainer: {
        marginTop: 32,
        alignItems: 'center',
    },
    developerText: {
        fontSize: 15,
        color: '#7B8D9E',
        marginBottom: 4,
        textAlign: 'center',
    },
    developerLink: {
        color: '#007AFF',
        textDecorationLine: 'underline',
        marginBottom: 16,
    },
});
