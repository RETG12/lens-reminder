import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#F6F8FB',
        paddingTop: 16,
        paddingHorizontal: 0,
    },
    card: {
        width: '94%',
        alignSelf: 'center',
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        marginBottom: 8,
        marginTop: 0,
    },
    itemTitle: {
        fontSize: 18,
        fontWeight: '500',
        color: '#2D3A4A',
        marginBottom: 4,
    },
    itemSubTitle: {
        fontSize: 16,
        color: '#7B8D9E',
        marginBottom: 2,
    },
    trashButton: {
        padding: 8,
        marginLeft: 8,
        alignSelf: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 40,
    },
    iconSmall: {
        marginRight: 4,
    },
    columnMain: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    rowDays: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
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
