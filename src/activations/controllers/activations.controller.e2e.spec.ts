import { Server } from "node:http";

import type { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import * as request from "supertest";

import { promocodeFactory } from "../../_common/utils/factories/promocodes.factory";
import { clearTables } from "../../_common/utils/tests/clear-tables";
import { createTestingAppAndHttpServer } from "../../_common/utils/tests/create-testing-app-and-http-server";
import { getTestingModuleImports } from "../../_common/utils/tests/get-testing-module-imports";
import { PromocodeEntity } from "../../promocodes/dao/promocode.entity";
import { PromocodesModule } from "../../promocodes/promocodes.module";
import { ActivationsModule } from "../activations.module";
import { ActivationEntity } from "../dao/activation.entity";

describe("ActivationsController (e2e)", () => {
  let app: INestApplication;
  let httpServer: Server;
  let moduleFixture: TestingModule;

  beforeAll(async () => {
    const testingModule = await Test.createTestingModule({
      imports: [
        ...getTestingModuleImports([PromocodeEntity, ActivationEntity]),
        PromocodesModule,
        ActivationsModule,
      ],
    }).compile();

    moduleFixture = testingModule;
    ({ app, httpServer } = await createTestingAppAndHttpServer(testingModule));
  });

  beforeEach(async () => {
    await clearTables(moduleFixture);
  });

  afterAll(async () => {
    await app.close();
  });

  describe("POST /activations", () => {
    it("should activate a promocode", async () => {
      const promo = await promocodeFactory(moduleFixture, {
        code: "ACT1",
        activationLimit: 10,
      });

      const res = await request(httpServer)
        .post("/activations")
        .send({ email: "user@test.com", promocodeId: promo.id })
        .expect(201);

      expect(res.body).toMatchObject({
        email: "user@test.com",
        promocodeId: promo.id,
      });
      expect(res.body.id).toBeDefined();
    });

    it("should return 409 when same email activates same promocode twice", async () => {
      const promo = await promocodeFactory(moduleFixture, {
        code: "DUP1",
        activationLimit: 10,
      });

      await request(httpServer)
        .post("/activations")
        .send({ email: "dup@test.com", promocodeId: promo.id })
        .expect(201);

      await request(httpServer)
        .post("/activations")
        .send({ email: "dup@test.com", promocodeId: promo.id })
        .expect(409);
    });

    it("should return 400 when activation limit reached", async () => {
      const promo = await promocodeFactory(moduleFixture, {
        code: "LIM1",
        activationLimit: 1,
        activationCount: 1,
      });

      await request(httpServer)
        .post("/activations")
        .send({ email: "limit@test.com", promocodeId: promo.id })
        .expect(400);
    });

    it("should return 400 when promocode expired", async () => {
      const promo = await promocodeFactory(moduleFixture, {
        code: "EXP1",
        activationLimit: 10,
        expiresAt: new Date("2020-01-01"),
      });

      await request(httpServer)
        .post("/activations")
        .send({ email: "expired@test.com", promocodeId: promo.id })
        .expect(400);
    });

    it("should return 404 when promocode not found", async () => {
      await request(httpServer)
        .post("/activations")
        .send({
          email: "notfound@test.com",
          promocodeId: "00000000-0000-0000-0000-000000000000",
        })
        .expect(404);
    });

    it("should allow different emails to activate same promocode", async () => {
      const promo = await promocodeFactory(moduleFixture, {
        code: "MULTI1",
        activationLimit: 10,
      });

      await request(httpServer)
        .post("/activations")
        .send({ email: "user1@test.com", promocodeId: promo.id })
        .expect(201);

      await request(httpServer)
        .post("/activations")
        .send({ email: "user2@test.com", promocodeId: promo.id })
        .expect(201);
    });
  });
});
