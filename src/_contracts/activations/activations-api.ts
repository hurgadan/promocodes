import { ApiBase } from "../api-base";

import { Activation, CreateActivation } from "./index";

export abstract class ActivationsApi implements ApiBase {
  public readonly baseUrl = "/activations";

  public abstract activatePromocode(
    data: CreateActivation,
  ): Promise<Activation>;
}
