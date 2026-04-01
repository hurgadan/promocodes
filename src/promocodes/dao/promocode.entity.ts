import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { ActivationEntity } from "../../activations/dao/activation.entity";

@Entity("promocodes")
export class PromocodeEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", unique: true })
  code: string;

  @Column({ type: "int", name: "discount_percent" })
  discountPercent: number;

  @Column({ type: "int", name: "activation_limit" })
  activationLimit: number;

  @Column({ type: "int", name: "activation_count", default: 0 })
  activationCount: number;

  @Column({ type: "timestamptz", name: "expires_at" })
  expiresAt: Date;

  @CreateDateColumn({ type: "timestamptz", name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz", name: "updated_at" })
  updatedAt: Date;

  @OneToMany(() => ActivationEntity, (activation) => activation.promocode)
  activations: ActivationEntity[];
}
