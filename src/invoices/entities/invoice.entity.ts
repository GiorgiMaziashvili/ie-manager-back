import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { InvoiceLineItem } from './invoice-line-item.entity';

@Entity()
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column()
  userId!: string;

  @Column({ type: 'text' })
  invoiceNumber!: string;

  @Column({ type: 'date' })
  issueDate!: string; // YYYY-MM-DD

  @Column({ type: 'text' })
  customerName!: string;

  @Column({ type: 'text', nullable: true })
  customerEmail!: string | null;

  @Column({ type: 'text', default: 'USD' })
  currency!: string;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  total!: string;

  @OneToMany(() => InvoiceLineItem, (li: InvoiceLineItem) => li.invoice, { cascade: true, eager: true })
  lineItems!: InvoiceLineItem[];

  @Column({ type: 'text', nullable: true })
  notionPageId!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
