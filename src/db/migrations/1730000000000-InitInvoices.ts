import { MigrationInterface, QueryRunner } from "typeorm";

export class InitInvoices1730000000000 implements MigrationInterface {
  name = "InitInvoices1730000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "invoice" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "userId" character varying NOT NULL,
        "invoiceNumber" text NOT NULL,
        "issueDate" date NOT NULL,
        "customerName" text NOT NULL,
        "customerEmail" text,
        "currency" text NOT NULL DEFAULT 'USD',
        "total" numeric(12,2) NOT NULL,
        "notionPageId" text,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_invoice_id" PRIMARY KEY ("id")
      );
    `);

    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_invoice_userId" ON "invoice" ("userId");`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "invoice_line_item" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "description" text NOT NULL,
        "unitPrice" numeric(12,2) NOT NULL,
        "quantity" integer NOT NULL,
        "lineTotal" numeric(12,2) NOT NULL,
        "invoiceId" uuid,
        CONSTRAINT "PK_invoice_line_item_id" PRIMARY KEY ("id")
      );
    `);

    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_invoice_line_item_invoiceId" ON "invoice_line_item" ("invoiceId");`);

    await queryRunner.query(`
      ALTER TABLE "invoice_line_item"
      ADD CONSTRAINT "FK_invoice_line_item_invoice"
      FOREIGN KEY ("invoiceId") REFERENCES "invoice"("id")
      ON DELETE CASCADE;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "invoice_line_item" DROP CONSTRAINT IF EXISTS "FK_invoice_line_item_invoice";`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_invoice_line_item_invoiceId";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "invoice_line_item";`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_invoice_userId";`);
    await queryRunner.query(`DROP TABLE IF EXISTS "invoice";`);
  }
}
