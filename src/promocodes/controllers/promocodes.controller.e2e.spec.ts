import { Server } from "node:http";

import type { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import * as request from "supertest";

import { promocodeFactory } from "../../_common/utils/factories/promocodes.factory";
import { clearTables } from "../../_common/utils/tests/clear-tables";
import { createTestingAppAndHttpServer } from "../../_common/utils/tests/create-testing-app-and-http-server";
import { getTestingModuleImports } from "../../_common/utils/tests/get-testing-module-imports";
import { ActivationEntity } from "../../activations/dao/activation.entity";
import { PromocodeEntity } from "../dao/promocode.entity";
import { PromocodesModule } from "../promocodes.module";

describe("PromocodesController (e2e)", () => {
  let app: INestApplication;
  let httpServer: Server;
  let moduleFixture: TestingModule;

  beforeAll(async () => {
    const testingModule = await Test.createTestingModule({
      imports: [
        ...getTestingModuleImports([PromocodeEntity, ActivationEntity]),
        PromocodesModule,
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

  describe("POST /promocodes", () => {
    it("should create a promocode", async () => {
      const body = {
        code: "SALE20",
        discountPercent: 20,
        activationLimit: 100,
        expiresAt: "2027-01-01T00:00:00.000Z",
      };

      const res = await request(httpServer)
        .post("/promocodes")
        .send(body)
        .expect(201);

      expect(res.body).toMatchObject({
        code: "SALE20",
        discountPercent: 20,
        activationLimit: 100,
        activationCount: 0,
      });
      expect(res.body.id).toBeDefined();
    });

    it("should return 409 on duplicate code", async () => {
      await promocodeFactory(moduleFixture, { code: "DUP" });

      await request(httpServer)
        .post("/promocodes")
        .send({
          code: "DUP",
          discountPercent: 10,
          activationLimit: 5,
          expiresAt: "2027-01-01T00:00:00.000Z",
        })
        .expect(409);
    });

    it("should return 400 on invalid data", async () => {
      await request(httpServer)
        .post("/promocodes")
        .send({ code: "", discountPercent: 0 })
        .expect(400);
    });
  });

  describe("GET /promocodes/:id", () => {
    it("should return a promocode by id", async () => {
      const promo = await promocodeFactory(moduleFixture, { code: "GET1" });

      const res = await request(httpServer)
        .get(`/promocodes/${promo.id}`)
        .expect(200);

      expect(res.body.code).toBe("GET1");
    });

    it("should return 404 for non-existent id", async () => {
      await request(httpServer)
        .get("/promocodes/00000000-0000-0000-0000-000000000000")
        .expect(404);
    });
  });

  describe("GET /promocodes", () => {
    it("should return paginated list with defaults", async () => {
      await promocodeFactory(moduleFixture, { code: "LIST1" });
      await promocodeFactory(moduleFixture, { code: "LIST2" });

      const res = await request(httpServer).get("/promocodes").expect(200);

      expect(res.body.items).toHaveLength(2);
      expect(res.body.total).toBe(2);
      expect(res.body.page).toBe(1);
      expect(res.body.limit).toBe(20);
    });

    it("should respect page and limit params", async () => {
      for (let i = 0; i < 5; i++) {
        await promocodeFactory(moduleFixture, { code: `PAGE${i}` });
      }

      const res = await request(httpServer)
        .get("/promocodes?page=2&limit=2")
        .expect(200);

      expect(res.body.items).toHaveLength(2);
      expect(res.body.total).toBe(5);
      expect(res.body.page).toBe(2);
      expect(res.body.limit).toBe(2);
    });

    it("should return empty items when page exceeds total", async () => {
      await promocodeFactory(moduleFixture, { code: "ONLY1" });

      const res = await request(httpServer)
        .get("/promocodes?page=10&limit=20")
        .expect(200);

      expect(res.body.items).toHaveLength(0);
      expect(res.body.total).toBe(1);
    });
  });
});
