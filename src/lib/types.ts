export type Transaction = {
  id: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description: string;
  proof?: string; // URL to payment proof
};

export type UMKMProfile = {
  name: string;
  businessType: string;
  address: string;
  phone: string;
};
