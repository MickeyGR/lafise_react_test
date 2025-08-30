export interface UserInfo {
  full_name: string;
  profile_photo?: string;
  products: {
    type: 'Account';
    id: string;
  }[];
}

export interface Account {
  alias: string;
  account_number: number;
  balance: number;
  currency: string;
}

export interface TransactionRequest {
  origin: string;
  destination: string;
  amount: {
    currency: string;
    value: number;
  };
}

export interface AccountTransactionResponse {
  page: number;
  size: number;
  next: number;
  total_count: number;
  items: SummarizedTransaction[];
}

export interface SummarizedTransaction {
    transaction_number: string;
    description: string;
    transaction_type: 'Credit' | 'Debit';
    amount: {
        currency: string;
        value: number;
    };
    origin: string;
    destination: string;
    transaction_date: string;
}