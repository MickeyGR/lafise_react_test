import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SuccessScreenProps } from '../navigation/types';
import CustomButtom from '../components/CustomButtom';
import HorizontalLine from '../components/HorizontalLine';
import { Ionicons } from '@expo/vector-icons';

const SuccessScreen = ({ route, navigation }: SuccessScreenProps) => {
  const { transactionDetails } = route.params;

  const formattedDate = new Date(transactionDetails.transaction_date).toLocaleString('es-NI', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={require('../../assets/ellipse.png')}
          style={styles.headerImage}
        />

        <View style={styles.checkContainer}>
          <Ionicons name="checkmark-sharp" size={40} color="white" />
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Envío con éxito</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>

        <HorizontalLine />

        <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Resumen de tu envío</Text>
            <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>Total enviado</Text>
                <Text style={styles.detailValue}>{transactionDetails.amount.currency} {transactionDetails.amount.value.toFixed(2)}</Text>
            </View>
            <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>Al número de cuenta</Text>
                <Text style={styles.detailValue}>{transactionDetails.destination}</Text>
            </View>
            <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>Cuenta utilizada para el envío</Text>
                <Text style={styles.detailValue}>{transactionDetails.origin}</Text>
            </View>
            <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>N. de transacción</Text>
                <Text style={styles.detailValue}>{transactionDetails.transaction_number}</Text>
            </View>
        </View>

        <View style={styles.buttonContainer}>
          <CustomButtom
            title='Volver al inicio'
            onPress={() => navigation.popToTop()}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: 'white' },
    headerImage: {
      width: '100%',
      height: 200,
      resizeMode: 'contain',
    },
    scrollContent: {
      alignItems: 'center',
    },
    checkContainer: {
      width: 70, height: 70, borderRadius: 35, backgroundColor: '#4CAF50',
      justifyContent: 'center', alignItems: 'center', elevation: 8,
      shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3, shadowRadius: 5, zIndex: 10,
      marginTop: -35,
    },
    header: {
      alignItems: 'center',
      paddingBottom: 20,
    },
    title: { fontSize: 32, fontWeight: '600', color: '#272727' },
    date: { fontSize: 16, fontWeight: '400', color: '#6D6D6D', marginTop: 8 },
    summaryCard: { alignItems: 'center', padding: 20, width: '100%' },
    summaryTitle: { fontSize: 18, fontWeight: '600', marginBottom: 15, paddingBottom: 10, color: '#1c1c1c' },
    detailCol: { marginBottom: 20, width: '100%', alignItems: 'center' },
    detailLabel: { fontSize: 14, fontWeight: '600', color: '#6D6D6D' },
    detailValue: { fontSize: 16, fontWeight: '400', color: '#1c1c1c' },
    buttonContainer: {
      width: '100%',
      marginTop: 30,
    },
});

export default SuccessScreen;