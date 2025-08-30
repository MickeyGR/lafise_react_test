import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, Image } from 'react-native';
import { ConfirmationScreenProps } from '../navigation/types';
import { useUserStore } from '../store/useUserStore';
import { createTransaction } from '../api/client';
import CustomButtom from '../components/CustomButtom';

const ConfirmationScreen = ({ route, navigation }: ConfirmationScreenProps) => {
  const { destination, amount } = route.params;
  const { account, updateBalance, addTransaction } = useUserStore();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!account) {
      Alert.alert('Error', 'No se encontró la cuenta de origen.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const transactionData = {
        origin: account.account_number.toString(),
        destination: destination,
        amount: {
          currency: account.currency,
          value: amount,
        },
      };
      
      const response = await createTransaction(transactionData);
      updateBalance(amount);
      addTransaction(response.data);
      navigation.replace('Success', { transactionDetails: response.data });

    } catch (err) {
      setError('Ocurrió un error al procesar la transferencia. Inténtalo de nuevo.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.card}>
          <Image
            source={require("../../assets/confirm.png")}
          />
          <Text style={styles.title}>Total a enviar</Text>
          <Text style={styles.amount}>{account?.currency} {amount.toFixed(2)}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Al número de cuenta</Text>
            <Text style={styles.detailValue}>{destination}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Cuenta a utilizar para el envío</Text>
            <Text style={styles.detailValue}>{account?.account_number}</Text>
          </View>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
      <CustomButtom
        title='Confirmar el envío'
        onPress={handleConfirm}
      />
    </>
  );
};

const styles = StyleSheet.create({
    container: { flex: 0.85, padding: 20, backgroundColor: '#FFFFFF' },
    card: { alignItems: 'center', padding: 20, backgroundColor: 'white' },
    title: { fontSize: 18, color: '#6c757d' },
    amount: { fontSize: 36, fontWeight: 'bold', color: '#264653', marginTop: 10 },
    detailsContainer: { marginTop: 30, backgroundColor: 'white', borderRadius: 12, padding: 20},
    detailRow: { justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#EAEAEA' },
    detailLabel: { fontSize: 16, fontWeight: 'bold', color: '#0D1424', marginBottom: 8 },
    detailValue: { fontSize: 16, fontWeight: '500', color: '#67778F' },
    errorText: { color: 'red', textAlign: 'center', marginTop: 15 },
    buttonContainer: { paddingBottom: 20 },
});

export default ConfirmationScreen;