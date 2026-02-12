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
    textInput: {
        marginTop: 5,
        width: '100%',
    },
    button: {
        marginTop: 8,
        width: '100%',
        borderRadius: 12,
    },
    error: {
        color: '#FF4D4F',
        marginBottom: 8,
        textAlign: 'center',
    },
    label: {
        fontSize: 15,
        color: '#7B8D9E',
        marginBottom: 6,
        alignSelf: 'flex-start',
    },
});
