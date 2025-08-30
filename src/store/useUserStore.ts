import { create } from 'zustand';
import { getAccount, getAccountTransactions, getUser } from '../api/client';
import { Account, SummarizedTransaction, UserInfo } from '../types/api';

interface UserState {
    user: UserInfo | null;
    account: Account | null;
    transactions: SummarizedTransaction[];
    isLoading: boolean;
    error: string | null;
    fetchInitialData: (userId: string) => Promise<void>;
    updateBalance: (amountToSubtract: number) => void;
    addTransaction: (newTransaction: SummarizedTransaction) => void;

}

export const useUserStore = create<UserState>((set, get) => ({
    user: null,
    account: null,
    transactions: [],
    isLoading: true,
    error: null,

    fetchInitialData: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
            const userResponse = await getUser(userId);
            set({ user: userResponse.data });

            if (userResponse.data.products?.length > 0) {
                const accountId = userResponse.data.products[0].id;

                // Se obtiene la cuenta y las transacciones en paralelo
                const [accountResponse, transactionsResponse] = await Promise.all([
                    getAccount(accountId),
                    getAccountTransactions(accountId)
                ]);

                set({
                    account: accountResponse.data,
                    transactions: transactionsResponse.data.items,
                });
            }
        } catch (err) {
            set({ error: 'Error al cargar los datos. Intenta de nuevo.' });
            console.error(err);
        } finally {
            set({ isLoading: false });
        }
    },

    updateBalance: (amountToSubtract: number) => {
        const currentAccount = get().account;
        if (currentAccount) {
            set({
                account: {
                    ...currentAccount,
                    balance: currentAccount.balance - amountToSubtract,
                },
            });
        }
    },

    addTransaction: (newTransaction: SummarizedTransaction) => {
        set(state => ({
            // Agrega la nueva transacción al inicio del arreglo existente
            transactions: [newTransaction, ...state.transactions]
        }));
    }
}));