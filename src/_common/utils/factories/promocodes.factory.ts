import { faker } from "@faker-js/faker";
import type { TestingModule } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import type { Repository } from "typeorm";

import { PromocodeEntity } from "../../../promocodes/dao/promocode.entity";

type RequiredPromocodeParams = Omit<
  PromocodeEntity,
  "id" | "createdAt" | "updatedAt" | "activations"
>;

const getDefaultParam = (): RequiredPromocodeParams => {
  return {
    code: faker.string.alphanumeric(8).toUpperCase(),
    discountPercent: faker.number.int({ min: 1, max: 100 }),
    activationLimit: faker.number.int({ min: 1, max: 1000 }),
    activationCount: 0,
    expiresAt: faker.date.future(),
  };
};

export async function promocodeFactory(
  moduleFixture: TestingModule,
  param: Partial<PromocodeEntity> = {},
): Promise<PromocodeEntity> {
  const promocodeParam: Partial<PromocodeEntity> & RequiredPromocodeParams = {
    ...getDefaultParam(),
    ...param,
  };

  const repository = moduleFixture.get<Repository<PromocodeEntity>>(
    getRepositoryToken(PromocodeEntity),
  );

  return repository.save(promocodeParam);
}
