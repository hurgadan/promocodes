import { Injectable, NotFoundException } from "@nestjs/common";

import { PromocodeEntity } from "../dao/promocode.entity";
import { CreatePromocodeDto } from "../dto/create-promocode.dto";
import { PromocodesRepository } from "../repositories/promocodes.repository";

@Injectable()
export class PromocodesService {
  constructor(private readonly promocodesRepository: PromocodesRepository) {}

  async create(dto: CreatePromocodeDto): Promise<PromocodeEntity> {
    return this.promocodesRepository.create({
      ...dto,
      expiresAt: new Date(dto.expiresAt),
    });
  }

  async findById(id: string): Promise<PromocodeEntity> {
    const promocode = await this.promocodesRepository.findById(id);
    if (!promocode) {
      throw new NotFoundException("Promocode not found");
    }
    return promocode;
  }

  async findAll(
    page: number,
    limit: number,
  ): Promise<[PromocodeEntity[], number]> {
    return this.promocodesRepository.findAll(page, limit);
  }
}
