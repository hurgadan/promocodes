import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { PromocodesModule } from "../promocodes/promocodes.module";
import { ActivationsController } from "./controllers/activations.controller";
import { ActivationEntity } from "./dao/activation.entity";
import { ActivationsService } from "./services/activations.service";

@Module({
  imports: [TypeOrmModule.forFeature([ActivationEntity]), PromocodesModule],
  controllers: [ActivationsController],
  providers: [ActivationsService],
})
export class ActivationsModule {}
