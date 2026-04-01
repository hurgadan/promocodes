import { Expose } from "class-transformer";

import { TransformToDateString } from "../../_common/utils/decorators/transform-to-date-string.decorator";
import type { Activation } from "../../_contracts/activations";

export class ActivationResponseDto implements Activation {
  @Expose()
  id: string;

  @Expose()
  email: string;

  @Expose()
  promocodeId: string;

  @Expose()
  @TransformToDateString()
  createdAt: string;
}
