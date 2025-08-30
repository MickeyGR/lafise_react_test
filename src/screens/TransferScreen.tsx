import React from 'react';
import { View, Text, Button, StyleSheet, Pressable } from 'react-native';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { useUserStore } from '../store/useUserStore';
import { TransferScreenProps } from '../navigation/types';
import CustomInputText from '../components/CustomInputText';
import CustomButtom from '../components/CustomButtom';

type FormInputs = {
  destination: string;
  amount: string;
};

const TransferScreen = ({ navigation }: TransferScreenProps) => {
  const { account } = useUserStore();
  const balance = account?.balance ?? 0;

  const { control, handleSubmit, formState: { errors, isValid } } = useForm<FormInputs>({
    mode: 'onChange',
    defaultValues: {
      destination: '',
      amount: '',
    },
  });

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    navigation.navigate('Confirmation', {
      destination: data.destination,
      amount: parseFloat(data.amount),
    });
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.containerLabel}>
          <Text style={styles.mainLabel}>¿A quién le enviarás dinero hoy?</Text>
        </View>
        <Controller
          control={control}
          name="destination"
          rules={{
            required: 'El número de cuenta es obligatorio.',
            minLength: { value: 9, message: 'La cuenta debe tener al menos 9 dígitos.' },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <CustomInputText
              labelTitle='Ingresa el número de cuenta'
              placeholder="N. de cuenta"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              keyboardType="number-pad"
            />
          )}
        />
        {errors.destination && <Text style={styles.errorText}>{errors.destination.message}</Text>}

        <Controller
          control={control}
          name="amount"
          rules={{
            required: 'El monto es obligatorio.',
            validate: value => {
              const numValue = parseFloat(value);
              if (isNaN(numValue)) return 'Debe ser un número.';
              if (numValue <= 0) return 'El monto debe ser mayor a cero.';
              if (numValue > balance) return `El monto no puede superar tu saldo de ${balance}.`;
              return true;
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <CustomInputText
              labelTitle='¿Cuánto dinero le enviarás?'
              placeholder={`Saldo disponible: ${account?.currency} ${balance.toFixed(2)}`}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              keyboardType="number-pad"
            />
          )}
        />
        {errors.amount && <Text style={styles.errorText}>{errors.amount.message}</Text>}
      </View>
      <CustomButtom
        title='Enviar'
        onPress={handleSubmit(onSubmit)}
        disabled={!isValid}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 0.85, padding: 20, backgroundColor: '#FFFFFF' },
  containerLabel: { display: 'flex', alignItems: 'center' },
  mainLabel: { fontSize: 22, fontWeight: '500', marginBottom: 30, color: '#0D1424' },
  input: {
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    marginBottom: 5,
  },
  errorText: { color: 'red', marginBottom: 20 },
});


export default TransferScreen;