import { forwardRef } from 'react';
import { FieldError } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type CustomTextInputProps = TextInputProps & {
    error?: FieldError;
}

export const TextInputCustom = forwardRef<TextInput, CustomTextInputProps>(
    ({ style, error, ...props }, ref) => {
        return (
            <View style={styles.inputWrapper}>
                <TextInput
                    ref={ref}
                    style={[styles.input, style]}
                    {...props}
                />
                <Text style={styles.error}>{error?.message}</Text>
            </View>
        );
    }
);

const styles = StyleSheet.create({
    input: {
        height: 40,
        fontSize: 16,
        borderStyle: 'solid',
        borderColor: '#CAD0DB',
        borderWidth: 1,
        borderRadius: 12,
        padding: 8,
        width: '100%',
        textAlign: 'center',
    },
    inputWrapper: {
        width: '100%',
    },
    error: {
        textAlign: 'center',
        color: '#ff3d3d',
    },
});
