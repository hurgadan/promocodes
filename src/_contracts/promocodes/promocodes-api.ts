import { ApiBase } from "../api-base";

import { CreatePromocode, Promocode } from "./index";

export abstract class PromocodesApi implements ApiBase {
  public readonly baseUrl = "/promocodes";

  public abstract createPromocode(data: CreatePromocode): Promise<Promocode>;

  public abstract getPromocode(id: string): Promise<Promocode>;

  public abstract getPromocodes(): Promise<Promocode[]>;
}
