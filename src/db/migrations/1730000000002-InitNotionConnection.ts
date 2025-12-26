import { MigrationInterface, QueryRunner } from "typeorm";

export class InitNotionConnection1730000000002 implements MigrationInterface {
  name = "InitNotionConnection1730000000002";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "notion_connection" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "userId" character varying NOT NULL,
        "accessToken" text NOT NULL,
        "workspaceId" text,
        "workspaceName" text,
        "botId" text,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_notion_connection" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_notion_connection_user" UNIQUE ("userId")
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "notion_connection";`);
  }
}
