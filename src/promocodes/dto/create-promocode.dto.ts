import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";

import { TransformToDate } from "../../_common/utils/decorators/transform-to-date.decorator";
import type { CreatePromocode } from "../../_contracts/promocodes";

export class CreatePromocodeDto implements CreatePromocode {
  @ApiProperty({ example: "SALE20" })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ example: 20, minimum: 1, maximum: 100 })
  @IsInt()
  @Min(1)
  @Max(100)
  discountPercent: number;

  @ApiProperty({ example: 100, minimum: 1 })
  @IsInt()
  @Min(1)
  activationLimit: number;

  @ApiProperty({ example: "2027-01-01T00:00:00.000Z" })
  @TransformToDate()
  @IsNotEmpty()
  expiresAt: string;
}
