export interface CreatePromocode {
  code: string;
  discountPercent: number;
  activationLimit: number;
  expiresAt: string;
}
