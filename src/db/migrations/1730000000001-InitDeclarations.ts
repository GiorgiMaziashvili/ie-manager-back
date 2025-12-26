import { MigrationInterface, QueryRunner } from "typeorm";

export class InitDeclarations1730000000001 implements MigrationInterface {
  name = "InitDeclarations1730000000001";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "declaration" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "userId" character varying NOT NULL,
        "title" text NOT NULL,
        "date" date NOT NULL,
        "data" jsonb NOT NULL,
        "notionPageId" text,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_declaration_id" PRIMARY KEY ("id")
      );
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_declaration_userId" ON "declaration" ("userId");
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_declaration_userId";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "declaration";`);
  }
}
