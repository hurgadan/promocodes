import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { PromocodeEntity } from "../dao/promocode.entity";

@Injectable()
export class PromocodesRepository {
  constructor(
    @InjectRepository(PromocodeEntity)
    private readonly repository: Repository<PromocodeEntity>,
  ) {}

  async create(data: Partial<PromocodeEntity>): Promise<PromocodeEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async findById(id: string): Promise<PromocodeEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findAll(
    page: number,
    limit: number,
  ): Promise<[PromocodeEntity[], number]> {
    return this.repository.findAndCount({
      order: { createdAt: "DESC" },
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async incrementActivationCount(id: string): Promise<void> {
    await this.repository.update(id, {
      activationCount: () => "activation_count + 1",
    });
  }
}
