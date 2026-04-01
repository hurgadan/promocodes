import { Expose } from "class-transformer";

import { TransformToDateString } from "../../_common/utils/decorators/transform-to-date-string.decorator";
import type { Promocode } from "../../_contracts/promocodes";

export class PromocodeResponseDto implements Promocode {
  @Expose()
  id: string;

  @Expose()
  code: string;

  @Expose()
  discountPercent: number;

  @Expose()
  activationLimit: number;

  @Expose()
  activationCount: number;

  @Expose()
  @TransformToDateString()
  expiresAt: string;

  @Expose()
  @TransformToDateString()
  createdAt: string;

  @Expose()
  @TransformToDateString()
  updatedAt: string;
}
