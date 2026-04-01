import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePromocodes1711900000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "promocodes" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "code" varchar NOT NULL,
        "discount_percent" int NOT NULL,
        "activation_limit" int NOT NULL,
        "activation_count" int NOT NULL DEFAULT 0,
        "expires_at" timestamptz NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_promocodes" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_promocodes_code" UNIQUE ("code")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "promocodes"`);
  }
}
