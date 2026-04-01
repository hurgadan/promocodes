import { Expose, Type } from "class-transformer";

import { PromocodeResponseDto } from "./promocode-response.dto";

export class PromocodesListResponseDto {
  @Expose()
  @Type(() => PromocodeResponseDto)
  items: PromocodeResponseDto[];

  @Expose()
  total: number;

  @Expose()
  page: number;

  @Expose()
  limit: number;
}
