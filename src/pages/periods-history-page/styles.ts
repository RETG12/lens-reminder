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
        paddingVertical: 4,
        paddingLeft: 10,
        marginBottom: 8,
        marginTop: 0,
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 44,
    },
    itemTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2D3A4A',
        marginBottom: 4,
    },
    itemSubTitle: {
        fontSize: 15,
        color: '#7B8D9E',
        marginBottom: 2,
    },
    trashButton: {
        alignSelf: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    rowInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    iconLeft: {
        marginRight: 10,
    },
    iconSmall: {
        marginRight: 4,
    },
    dash: {
        marginHorizontal: 4,
    },
    columnMain: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    noPeriodsRoot: {
        flex: 1,
        backgroundColor: '#F6F8FB',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
});
