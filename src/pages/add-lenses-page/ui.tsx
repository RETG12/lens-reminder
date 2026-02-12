import { LensValues } from '@/shared/api/lens';
import { Button } from '@/shared/ui/button';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Text, TextInput, View } from 'react-native';
import { styles } from './styles';
import { useAddLens } from '@/entities/lenses';
import { useNavigation } from '@react-navigation/native';
import { TextInputCustom } from '@/shared/ui/text-input';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';

export const AddLensesPage = () => {
    const navigation = useNavigation();
    const { t } = useTranslation('addLensesPage');
    const { control, handleSubmit, formState: { isValid } } = useForm<LensValues>({ mode: 'onChange' });
    const { addLens, isAddingLens, addLensError } = useAddLens(() => navigation.goBack());
    const nameInputRef = useRef<TextInput>(null);
    const daysInputRef = useRef<TextInput>(null);

    return (
        <KeyboardAvoidingView
            style={styles.root}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={60}>
            <View style={styles.card}>
                <Text style={styles.title}>{t('title')}</Text>
                <Text style={styles.subtitle}>{t('subtitle')}</Text>
                <Text style={styles.label}>{t('labelName')}</Text>
                <Controller
                    control={control}
                    name="name"
                    rules={{
                        required: t('requiredName'),
                        maxLength: {
                            value: 50,
                            message: t('maxLengthName'),
                        },
                        minLength: {
                            value: 2,
                            message: t('minLengthName'),
                        },
                    }}
                    render={({ field: { onChange, onBlur }, fieldState: { error } }) =>
                        <TextInputCustom
                            style={styles.textInput}
                            placeholder={t('placeholderName')}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            autoCorrect={false}
                            maxLength={50}
                            returnKeyType="next"
                            ref={nameInputRef}
                            onSubmitEditing={() => daysInputRef.current?.focus()}
                            error={error}
                            testID="ADD_LENSES_PAGE.NAME_INPUT"
                        />
                    }
                />
                <Text style={styles.label}>{t('labelDays')}</Text>
                <Controller
                    control={control}
                    name="days"
                    rules={{
                        required: t('requiredDays'),
                        pattern: {
                            value: /^\d+$/,
                            message: t('patternDays'),
                        },
                        maxLength: {
                            value: 2,
                            message: t('maxLengthDays'),
                        },
                    }}
                    render={({ field: { onChange, onBlur }, fieldState: { error } }) =>
                        <TextInputCustom
                            style={styles.textInput}
                            placeholder={t('placeholderDays')}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            autoCorrect={false}
                            maxLength={2}
                            keyboardType="number-pad"
                            returnKeyType="done"
                            ref={daysInputRef}
                            onSubmitEditing={handleSubmit(addLens as SubmitHandler<LensValues>)}
                            error={error}
                            testID="ADD_LENSES_PAGE.DAYS_INPUT"
                        />
                    }
                />
                {addLensError?.message && <Text style={styles.error}>{addLensError.message}</Text>}
                <Button style={styles.button} title={t('saveButton')} disabled={!isValid} loading={isAddingLens} onPress={handleSubmit(addLens as SubmitHandler<LensValues>)} testID="ADD_LENSES_PAGE.SAVE_BUTTON" />
            </View>
        </KeyboardAvoidingView>
    );
};
