/* eslint-disable import/order */
import config from "../config";

import { DataSource } from "typeorm";

import { PromocodeEntity } from "../promocodes/dao/promocode.entity";
import { ActivationEntity } from "../activations/dao/activation.entity";

const appConfig = config();

export default new DataSource({
  ...appConfig.databaseConnectionOptions,
  entities: [PromocodeEntity, ActivationEntity],
  migrations: [
    "dist/promocodes/dao/migrations/*.js",
    "dist/activations/dao/migrations/*.js",
  ],
});
