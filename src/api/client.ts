import axios from 'axios';
import { Account, SummarizedTransaction, TransactionRequest, UserInfo, AccountTransactionResponse } from '../types/api';

// IMPORTANTE: Usa la IP de tu computadora. Si usas emulador de Android es 10.0.2.2.
// Si usas un dispositivo físico, debe ser la IP de tu PC en la red WiFi.
const API_BASE_URL = 'http://192.168.1.21:5566'; // <-- ¡CAMBIA ESTA IP!

const apiClient = axios.create({
    baseURL: API_BASE_URL,
});

export const getUser = (userId: string) =>
    apiClient.get<UserInfo>(`/users/${userId}`);

export const getAccount = (accountId: string) =>
    apiClient.get<Account>(`/accounts/${accountId}`);

export const createTransaction = (data: TransactionRequest) =>
    apiClient.post<SummarizedTransaction>('/transactions', data);

export const getAccountTransactions = (accountId: string) =>
    apiClient.get<AccountTransactionResponse>(`/accounts/${accountId}/transactions`);

export default apiClient;