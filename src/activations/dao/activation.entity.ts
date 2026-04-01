import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";

import { PromocodeEntity } from "../../promocodes/dao/promocode.entity";

@Entity("activations")
@Unique(["email", "promocodeId"])
export class ActivationEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar" })
  email: string;

  @Column({ type: "uuid", name: "promocode_id" })
  promocodeId: string;

  @CreateDateColumn({ type: "timestamptz", name: "created_at" })
  createdAt: Date;

  @ManyToOne(() => PromocodeEntity, (promocode) => promocode.activations)
  @JoinColumn({ name: "promocode_id" })
  promocode: PromocodeEntity;
}
