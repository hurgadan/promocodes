import { BadRequestException, NotFoundException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { DataSource, EntityManager } from "typeorm";

import { ActivationsService } from "./activations.service";
import { PromocodesService } from "../../promocodes/services/promocodes.service";
import { ActivationEntity } from "../dao/activation.entity";
import { CreateActivationDto } from "../dto/create-activation.dto";

describe("ActivationsService", () => {
  let service: ActivationsService;
  let promocodesService: jest.Mocked<PromocodesService>;
  let mockManager: jest.Mocked<EntityManager>;

  const futureDate = new Date("2027-01-01");
  const pastDate = new Date("2020-01-01");

  beforeEach(async () => {
    mockManager = {
      create: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
    } as unknown as jest.Mocked<EntityManager>;

    const mockDataSource = {
      transaction: jest.fn((cb: (manager: EntityManager) => Promise<unknown>) =>
        cb(mockManager),
      ),
    };

    const module = await Test.createTestingModule({
      providers: [
        ActivationsService,
        {
          provide: PromocodesService,
          useValue: { findById: jest.fn() },
        },
        {
          provide: DataSource,
          useValue: mockDataSource,
        },
      ],
    }).compile();

    service = module.get(ActivationsService);
    promocodesService = module.get(PromocodesService);
  });

  const dto: CreateActivationDto = {
    email: "test@example.com",
    promocodeId: "promo-uuid",
  };

  describe("activate", () => {
    it("should activate a promocode in a transaction", async () => {
      promocodesService.findById.mockResolvedValue({
        id: "promo-uuid",
        activationCount: 0,
        activationLimit: 10,
        expiresAt: futureDate,
      } as never);

      const activation = {
        id: "act-uuid",
        email: dto.email,
        promocodeId: dto.promocodeId,
        createdAt: new Date(),
      } as ActivationEntity;

      (mockManager.create as jest.Mock).mockReturnValue(activation);
      mockManager.save.mockResolvedValue(activation);

      const result = await service.activate(dto);

      expect(result).toEqual(activation);
      expect(mockManager.save).toHaveBeenCalled();
      expect(mockManager.update).toHaveBeenCalled();
    });

    it("should throw if promocode not found", async () => {
      promocodesService.findById.mockRejectedValue(new NotFoundException());

      await expect(service.activate(dto)).rejects.toThrow(NotFoundException);
    });

    it("should throw if activation limit reached", async () => {
      promocodesService.findById.mockResolvedValue({
        id: "promo-uuid",
        activationCount: 10,
        activationLimit: 10,
        expiresAt: futureDate,
      } as never);

      await expect(service.activate(dto)).rejects.toThrow(BadRequestException);
    });

    it("should throw if promocode expired", async () => {
      promocodesService.findById.mockResolvedValue({
        id: "promo-uuid",
        activationCount: 0,
        activationLimit: 10,
        expiresAt: pastDate,
      } as never);

      await expect(service.activate(dto)).rejects.toThrow(BadRequestException);
    });
  });
});
