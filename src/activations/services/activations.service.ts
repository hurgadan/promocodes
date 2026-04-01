import { BadRequestException, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { PromocodeEntity } from "../../promocodes/dao/promocode.entity";
import { PromocodesService } from "../../promocodes/services/promocodes.service";
import { ActivationEntity } from "../dao/activation.entity";
import { CreateActivationDto } from "../dto/create-activation.dto";

@Injectable()
export class ActivationsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly promocodesService: PromocodesService,
  ) {}

  async activate(dto: CreateActivationDto): Promise<ActivationEntity> {
    const promocode = await this.promocodesService.findById(dto.promocodeId);

    if (promocode.activationCount >= promocode.activationLimit) {
      throw new BadRequestException("Activation limit reached");
    }

    if (new Date() > promocode.expiresAt) {
      throw new BadRequestException("Promocode has expired");
    }

    return this.dataSource.transaction(async (manager) => {
      const activation = manager.create(ActivationEntity, {
        email: dto.email,
        promocodeId: dto.promocodeId,
      });

      const saved = await manager.save(activation);

      await manager.update(PromocodeEntity, promocode.id, {
        activationCount: () => "activation_count + 1",
      });

      return saved;
    });
  }
}
