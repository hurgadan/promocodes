import { NotFoundException } from "@nestjs/common";
import { Test } from "@nestjs/testing";

import { PromocodesService } from "./promocodes.service";
import { PromocodeEntity } from "../dao/promocode.entity";
import { CreatePromocodeDto } from "../dto/create-promocode.dto";
import { PromocodesRepository } from "../repositories/promocodes.repository";

describe("PromocodesService", () => {
  let service: PromocodesService;
  let repository: jest.Mocked<PromocodesRepository>;

  beforeEach(async () => {
    const mockRepository: Partial<jest.Mocked<PromocodesRepository>> = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
    };

    const module = await Test.createTestingModule({
      providers: [
        PromocodesService,
        { provide: PromocodesRepository, useValue: mockRepository },
      ],
    }).compile();

    service = module.get(PromocodesService);
    repository = module.get(PromocodesRepository);
  });

  describe("create", () => {
    it("should create a promocode", async () => {
      const dto: CreatePromocodeDto = {
        code: "SALE20",
        discountPercent: 20,
        activationLimit: 100,
        expiresAt: "2027-01-01T00:00:00.000Z",
      };

      const expected = {
        id: "uuid",
        ...dto,
        expiresAt: new Date(dto.expiresAt),
        activationCount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as PromocodeEntity;

      repository.create.mockResolvedValue(expected);

      const result = await service.create(dto);

      expect(repository.create).toHaveBeenCalledWith({
        ...dto,
        expiresAt: new Date(dto.expiresAt),
      });
      expect(result).toEqual(expected);
    });
  });

  describe("findById", () => {
    it("should return a promocode by id", async () => {
      const expected = { id: "uuid", code: "SALE20" } as PromocodeEntity;
      repository.findById.mockResolvedValue(expected);

      const result = await service.findById("uuid");

      expect(result).toEqual(expected);
    });

    it("should throw NotFoundException if not found", async () => {
      repository.findById.mockResolvedValue(null);

      await expect(service.findById("uuid")).rejects.toThrow(NotFoundException);
    });
  });

  describe("findAll", () => {
    it("should return paginated promocodes", async () => {
      const items = [{ id: "uuid" }] as PromocodeEntity[];
      repository.findAll.mockResolvedValue([items, 1]);

      const result = await service.findAll(1, 20);

      expect(repository.findAll).toHaveBeenCalledWith(1, 20);
      expect(result).toEqual([items, 1]);
    });
  });
});
