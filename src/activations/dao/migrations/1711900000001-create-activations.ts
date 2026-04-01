import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateActivations1711900000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "activations" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "email" varchar NOT NULL,
        "promocode_id" uuid NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_activations" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_activations_email_promocode" UNIQUE ("email", "promocode_id"),
        CONSTRAINT "FK_activations_promocode" FOREIGN KEY ("promocode_id")
          REFERENCES "promocodes" ("id") ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "activations"`);
  }
}
