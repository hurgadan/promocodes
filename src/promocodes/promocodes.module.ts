import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { PromocodesController } from "./controllers/promocodes.controller";
import { PromocodeEntity } from "./dao/promocode.entity";
import { PromocodesRepository } from "./repositories/promocodes.repository";
import { PromocodesService } from "./services/promocodes.service";

@Module({
  imports: [TypeOrmModule.forFeature([PromocodeEntity])],
  controllers: [PromocodesController],
  providers: [PromocodesService, PromocodesRepository],
  exports: [PromocodesService],
})
export class PromocodesModule {}
