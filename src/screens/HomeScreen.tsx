import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, FlatList, TouchableOpacity, ImageBackground, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/useUserStore';
import { HomeScreenProps } from '../navigation/types';
import { SummarizedTransaction } from '../types/api';
import ImageButton from '../components/QuickOptionButtom';
import CustomNavigationBar from '../components/CustomNavigationBar';


const TransactionItem = ({ item }: { item: SummarizedTransaction }) => {
  const isCredit = item.transaction_type === 'Credit';

  const iconName = isCredit ? 'arrow-down' : 'arrow-up';
  const iconColor = isCredit ? '#2A9D8F' : '#E76F51'; // Un color rojo/naranja para egresos
  const iconBackgroundColor = isCredit ? '#E9FBF9' : '#FCEAE6';

  return (
    <View style={styles.transactionItem}>
      <View style={styles.transactionLeft}>
        <View style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}>
          <Ionicons name={iconName} size={20} color={iconColor} />
        </View>

        <View>
          <Text style={styles.transactionDescription}>{item.description}</Text>
          <Text style={styles.transactionDate}>
            {item.destination}
          </Text>
        </View>
      </View>

      <Text style={[styles.transactionAmount, isCredit ? styles.credit : styles.debit]}>
        {item.amount.currency} {item.amount.value.toFixed(2)}
      </Text>
    </View>
  );
};

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { user, account, transactions, isLoading, error, fetchInitialData } = useUserStore();

  useEffect(() => {
    fetchInitialData('1');
  }, []);

  if (isLoading) {
    return <ActivityIndicator style={styles.centered} size="large" color="#2A9D8F" />;
  }

  if (error || !user || !account) {
    return <View style={styles.centered}><Text style={styles.errorText}>{error}</Text></View>;
  }

  return (
    <>
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <ImageBackground
          source={require("../../assets/rectangle.jpg")}
          style={styles.backgroundImage}
        />
        <SafeAreaView style={styles.container}>
          <View style={{ flex: 1 }}>
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Image
                  source={require("../../assets/LAFISE.png")}
                  style={styles.logoPlaceholder}
                />
                <Text style={styles.greeting}>Hola, {user.full_name.split(' ')[0]}</Text>
              </View>

              {user.profile_photo && (
                <Image
                  source={{ uri: user.profile_photo }}
                  style={styles.avatar}
                />
              )}
            </View>

            <View style={styles.headerProd}>
              <Text style={styles.labelProd}>Mis productos</Text>
              <Ionicons
                name="eye-off-outline"
                size={26}
                color="#FFFFFF"
                style={{ marginLeft: 10 }}
              />
            </View>

            <View style={styles.card}>
              <View style={styles.account}>
                <View>
                  <Text style={styles.cardTitle}>{account.alias}</Text>
                  <Text style={styles.accountNumber}>{account.account_number}</Text>
                </View>
                <Image
                  source={require("../../assets/u_navigator.png")}
                  style={styles.logoPlaceholder}
                />
              </View>
              <Text style={styles.balanceLabel}>Saldo disponible</Text>
              <Text style={styles.balance}>{account.currency} {account.balance.toFixed(2)}</Text>
            </View>

            <FlatList
              style={styles.list}
              data={transactions}
              renderItem={({ item }) => <TransactionItem item={item} />}
              keyExtractor={(item) => item.transaction_number}
              ListEmptyComponent={<Text style={styles.emptyListText}>No hay transacciones recientes.</Text>}
              ListHeaderComponent={
                <View style={[styles.card, { marginBottom: 20 }]}>
                  <Text style={styles.sectionTitle}>Operaciones rápidas</Text>
                  <View style={styles.quickOptionsButtoms}>
                    <ImageButton
                      backgroundColor='#E6F3F0'
                      title='Transferir Dinero'
                      onPress={() => navigation.navigate('Transfer')}
                    >
                      <Image source={require('../../assets/u_money-insert.png')} />
                    </ImageButton>

                    <ImageButton
                      backgroundColor='#FFF3E9'
                      title='Pagar servicio'
                      onPress={() => { }}
                    >
                      <Image source={require('../../assets/u_lightbulb-alt.png')} />
                    </ImageButton>

                    <ImageButton
                      backgroundColor='#E6F7FD'
                      title='Recargar celular'
                      onPress={() => { }}
                    >
                      <Image source={require('../../assets/phone-01.png')} />
                    </ImageButton>

                    <ImageButton
                      backgroundColor='#EAE6F3'
                      title='Retiro sin tarjeta'
                      onPress={() => { }}
                    >
                      <Image source={require('../../assets/u_money-withdrawal.png')} />
                    </ImageButton>
                  </View>
                </View>
              }
            />
          </View>
        </SafeAreaView>
      </View>
      <View style={{ flex: 0.1, backgroundColor: 'white', elevation: 20 }}>
        <CustomNavigationBar />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '65%',
  },
  labelProd: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', fontSize: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    borderWidth: 0.3,
    borderColor: '#E5E7EB',
    marginBottom: 16,

    // Sombra sutil para iOS (shadow-sm)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,

    // Sombra sutil para Android (shadow-sm)
    elevation: 1,
  },
  cardTitle: { color: '#272727', fontSize: 14, fontWeight: '500', },
  account: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between' },
  accountNumber: { color: '#7E7E7E', fontSize: 14, fontWeight: '400', marginTop: 4, marginBottom: 16 },
  balanceLabel: { color: '#7E7E7E', fontSize: 12, fontWeight: '400', marginVertical: 4 },
  balance: { color: '#272727', fontSize: 24, fontWeight: '600', marginTop: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginBottom: 15 },
  button: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { fontSize: 16, color: '#2A9D8F', fontWeight: 'bold' },
  header: {
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerProd: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20
  },
  logoPlaceholder: {
    width: 35,
    height: 35,
    marginRight: 12,
  },
  greeting: {
    fontSize: 16,
    fontWeight: 'semibold',
    color: '#FFFFFF'
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
  },

  transactionItem: {
    paddingVertical: 15,
    paddingHorizontal: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // marginBottom: 10,
    elevation: 0,
    borderBottomWidth: 1,
    borderColor: '#E0E0E0',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '700',
    color: '#181B25',
  },
  debit: {
    color: '#E76F51',
  },
  transactionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#A9A9A9',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  credit: {
    color: '#2A9D8F',
  },
  emptyListText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#A9A9A9',
  },
  list: {
    flex: 1,
  },
  quickOptionsButtoms: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  quickOptionButtom: {
    width: 55,
    height: 55,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16
  }
});

export default HomeScreen;