import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Invoice } from '../invoices/entities/invoice.entity';
import { InvoiceLineItem } from '../invoices/entities/invoice-line-item.entity';

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  entities: [Invoice, InvoiceLineItem],
  migrations: ['src/db/migrations/*.ts'],
});
