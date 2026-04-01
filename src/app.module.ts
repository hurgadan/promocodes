import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import typeOrm from "./_common/app/app-modules/type-orm";
import { ActivationsModule } from "./activations/activations.module";
import config from "./config";
import { PromocodesModule } from "./promocodes/promocodes.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
    }),
    typeOrm,
    PromocodesModule,
    ActivationsModule,
  ],
})
export class AppModule {}
