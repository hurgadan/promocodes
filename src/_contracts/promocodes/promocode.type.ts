export interface Promocode {
  id: string;
  code: string;
  discountPercent: number;
  activationLimit: number;
  activationCount: number;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}
