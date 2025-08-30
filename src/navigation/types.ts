import { StackScreenProps } from '@react-navigation/stack';
import { SummarizedTransaction } from '../types/api';

export type RootStackParamList = {
  Home: undefined;
  Transfer: undefined;
  Confirmation: {
    destination: string;
    amount: number;
  };
  Success: {
    transactionDetails: SummarizedTransaction;
  };
};

export type HomeScreenProps = StackScreenProps<RootStackParamList, 'Home'>;
export type TransferScreenProps = StackScreenProps<RootStackParamList, 'Transfer'>;
export type ConfirmationScreenProps = StackScreenProps<RootStackParamList, 'Confirmation'>;
export type SuccessScreenProps = StackScreenProps<RootStackParamList, 'Success'>;